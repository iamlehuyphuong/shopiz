// api/zalo/zalo.js
import { Zalo, LoginQRCallbackEventType } from 'zca-js';
import { getPROXIES, getAvailableProxyIndex } from '../../services/proxyService.js';
import { setupEventListeners } from '../../eventListeners.js';
import { markLoginScanned, markLoginFailed } from './loginSessions.js';
import { HttpsProxyAgent } from "https-proxy-agent";
import nodefetch from "node-fetch";
import databaseService from '../../services/databaseService.js';
import { applyLoginWebhook } from '../../services/webhookService.js';
import sharp from 'sharp';

// Re-export zaloAccounts from state to avoid breaking existing imports
export { zaloAccounts } from './accountState.js';
import { zaloAccounts, stopListener } from './accountState.js';

// Patch node-fetch để hỗ trợ getSetCookie()
function patchedFetch(url, options) {
    return nodefetch(url, options).then(response => {
        if (typeof response.headers.getSetCookie !== 'function') {
            response.headers.getSetCookie = () => {
                const raw = response.headers.raw()['set-cookie'] || [];
                return Array.isArray(raw) ? raw : [raw];
            };
        }
        return response;
    });
}

// Các sự kiện của lượt đăng nhập QR. Mã QR trả về cho người gọi; sau đó trạng thái ghi vào
// loginSessions (GET /api/zalo-login/:sessionId). Hết hạn hoặc bị từ chối phải abort(), nếu không
// zca-js chờ mãi và lượt đăng nhập treo trong bộ nhớ.
export async function processQrCallback(qrData, currentProxyStr, safeResolve, safeReject, sessionId = null) {
    const fail = (reason) => {
        markLoginFailed(sessionId, reason);
        safeReject(new Error(reason));
        qrData.actions?.abort();
    };
    switch (qrData?.type) {
        case LoginQRCallbackEventType.QRCodeScanned:
            markLoginScanned(sessionId, qrData.data?.display_name || '');
            return;
        case LoginQRCallbackEventType.QRCodeExpired:
            return fail('Mã QR đã hết hạn');
        case LoginQRCallbackEventType.QRCodeDeclined:
            return fail('Đăng nhập bị từ chối trên điện thoại');
        case LoginQRCallbackEventType.GotLoginInfo:
            return;
    }
    console.log('Đã nhận dữ liệu QR:', JSON.stringify(qrData));
    if (!qrData?.data?.image) {
        console.error('Không thể lấy mã QR từ Zalo SDK');
        return safeReject(new Error("Không thể lấy mã QR"));
    }
    
    let qrCodeImage;
    try {
        const imageBuffer = Buffer.from(qrData.data.image, 'base64');
        const modifiedImageBuffer = await sharp(imageBuffer)
            .modulate({ hue: 135, brightness: 1.3, saturation: 1.5 })
            .png()
            .toBuffer();
        qrCodeImage = `data:image/png;base64,${modifiedImageBuffer.toString('base64')}`;
        console.log('Đã tạo mã QR (đã đổi màu), độ dài:', qrCodeImage.length);
    } catch (e) {
        console.error('Lỗi khi đổi màu mã QR:', e);
        qrCodeImage = `data:image/png;base64,${qrData.data.image}`;
    }
    
    safeResolve({ qrCodeImage, proxy: currentProxyStr });
}

function formatProxyUrl(proxyStr) {
    if (!proxyStr) return proxyStr;
    const str = proxyStr.trim();
    
    const protocolMatch = str.match(/^(https?:\/\/|socks\d?:\/\/)(.*)$/);
    if (protocolMatch) {
        const protocol = protocolMatch[1];
        const rest = protocolMatch[2];
        const parts = rest.split(':');
        if (parts.length === 4) {
            return `${protocol}${parts[2]}:${parts[3]}@${parts[0]}:${parts[1]}`;
        }
        return str;
    }

    const parts = str.split(':');
    if (parts.length === 4) {
        return `http://${parts[2]}:${parts[3]}@${parts[0]}:${parts[1]}`;
    } else if (parts.length === 2) {
        return `http://${parts[0]}:${parts[1]}`;
    }
    return `http://${str}`; 
}

// webhookUrl: undefined = giữ cấu hình hiện có, null = dùng mặc định, string = webhook riêng (đã chuẩn hoá)
export async function loginZaloAccount(customProxy, cred, sessionId = null, webhookUrl = undefined) {
    return new Promise(async (resolve, reject) => {
        let resolved = false;
        
        let timeoutId;
        
        const safeResolve = (val) => { 
            if (!resolved) { 
                resolved = true; 
                clearTimeout(timeoutId);
                resolve(val); 
            } 
        };
        const safeReject = (err) => { 
            if (!resolved) { 
                resolved = true; 
                clearTimeout(timeoutId);
                reject(err); 
            } 
        };

        timeoutId = setTimeout(() => {
            safeReject(new Error('Kết nối bị timeout sau 30s. Proxy có thể đã chết, không cho phép kết nối, hoặc Zalo không phản hồi. Vui lòng kiểm tra lại proxy.'));
        }, 30000);

        try {
            console.log('Bắt đầu quá trình đăng nhập Zalo...');
            console.log('Custom proxy:', customProxy || 'không có');
            console.log('Đang nhập với cookie:', cred ? 'có' : 'không');

            if (!customProxy && cred && cred.proxy) {
                customProxy = cred.proxy;
                console.log('Phục hồi custom proxy từ file cookie:', customProxy);
            }

            let agent;
            let proxyUsed = null;
            let useCustomProxy = false;

            if (customProxy && customProxy.trim() !== "") {
                const formattedProxy = formatProxyUrl(customProxy);
                try {
                    new URL(formattedProxy);
                    customProxy = formattedProxy; 
                    useCustomProxy = true;
                    console.log('Proxy nhập vào hợp lệ:', customProxy);
                } catch (err) {
                    console.log(`Proxy nhập vào không hợp lệ: ${customProxy}. Sẽ sử dụng proxy mặc định.`);
                }
            }

            let currentProxyStr = null;
            if (useCustomProxy) {
                console.log('Sử dụng proxy tùy chỉnh:', customProxy);
                currentProxyStr = customProxy;
                agent = new HttpsProxyAgent(customProxy, { keepAlive: true, timeout: 300000 });
            } else {
                const proxyList = getPROXIES();
                if (proxyList.length > 0) {
                    const proxyIndex = getAvailableProxyIndex();
                    if (proxyIndex === -1) {
                        console.log('Tất cả proxy đều đã đủ tài khoản. Không thể đăng nhập thêm!');
                    } else {
                        proxyUsed = proxyList[proxyIndex];
                        const formattedUrl = formatProxyUrl(proxyUsed.url);
                        console.log('Sử dụng proxy tự động:', formattedUrl);
                        currentProxyStr = formattedUrl;
                        agent = new HttpsProxyAgent(formattedUrl, { keepAlive: true, timeout: 300000 });
                    }
                } else {
                    console.log('Không có proxy nào có sẵn, sẽ đăng nhập không qua proxy');
                    agent = null;
                }
            }
        const imageMetadataGetter = async (filePath) => {
            try {
                const metadata = await sharp(filePath).metadata();
                const fs = await import('fs/promises');
                const stats = await fs.stat(filePath);
                return {
                    width: metadata.width || 0,
                    height: metadata.height || 0,
                    size: stats.size
                };
            } catch (e) {
                console.error('Lỗi khi lấy metadata ảnh:', e);
                return null;
            }
        };

        let zalo;
        if (useCustomProxy || agent) {
            console.log('Khởi tạo Zalo SDK với proxy agent và patched fetch');
            zalo = new Zalo({
                agent: agent,
                polyfill: patchedFetch,
                selfListen: true,
                imageMetadataGetter
            });
        } else {
            console.log('Khởi tạo Zalo SDK không có proxy');
            zalo = new Zalo({
                selfListen: true,
                imageMetadataGetter
            });
        }

        let api;
        if (cred) {
                // Cookie hỏng thì báo lỗi cho người gọi (khởi động lại server, đăng nhập lại khi
                // mất kết nối): không mở mã QR vì không ai ở đó để quét.
                console.log('Đang đăng nhập bằng cookie cho tài khoản...');
                api = await zalo.login(cred);
                console.log('Đăng nhập bằng cookie thành công');
            } else {
                console.log('Đang tạo mã QR để đăng nhập...');
                api = await zalo.loginQR(null, (qrData) => processQrCallback(qrData, currentProxyStr, safeResolve, safeReject, sessionId));
            }

            // Lưu webhook trước khi start listener để sự kiện đầu tiên đã đi đúng webhook
            try {
                applyLoginWebhook(api.getOwnId(), webhookUrl);
            } catch (webhookError) {
                console.error('Lỗi khi lưu webhook cho tài khoản:', webhookError);
            }

            console.log('Thiết lập event listeners');
            setupEventListeners(api, safeResolve, sessionId);
            api.listener.start({ retryOnClose: true });

            if (!useCustomProxy && proxyUsed) {
                proxyUsed.usedCount++;
                proxyUsed.accounts.push(api.getOwnId());
                console.log(`Đã cập nhật proxy ${proxyUsed.url} với usedCount = ${proxyUsed.usedCount}`);
            }

            try {
                console.log('Đang lấy thông tin tài khoản...');
                const accountInfo = await api.fetchAccountInfo();
                if (!accountInfo?.profile) {
                    console.error('Không tìm thấy thông tin profile trong phản hồi');
                    throw new Error("Không tìm thấy thông tin profile");
                }
                const { profile } = accountInfo;
                const phoneNumber = profile.phoneNumber;
                const ownId = profile.userId;
                const displayName = profile.displayName;
                console.log(`Thông tin tài khoản: ID=${ownId}, Tên=${displayName}, SĐT=${phoneNumber}`);

                const existingAccountIndex = zaloAccounts.findIndex(acc => acc.ownId === api.getOwnId());
                if (existingAccountIndex !== -1) {
                    // Quét QR lại khi phiên cũ còn chạy: dừng listener cũ (sau khi thay, để
                    // onClosed của nó không đăng nhập lại), nếu không mỗi tin đi webhook hai lần.
                    const previous = zaloAccounts[existingAccountIndex].api;
                    zaloAccounts[existingAccountIndex] = { api: api, ownId: api.getOwnId(), proxy: useCustomProxy ? customProxy : (proxyUsed && proxyUsed.url), phoneNumber: phoneNumber, displayName: displayName, avatar: profile.avatar };
                    if (previous && previous !== api) stopListener(previous);
                    console.log('Đã cập nhật tài khoản hiện có trong danh sách zaloAccounts');
                } else {
                    zaloAccounts.push({ api: api, ownId: api.getOwnId(), proxy: useCustomProxy ? customProxy : (proxyUsed && proxyUsed.url), phoneNumber: phoneNumber, displayName: displayName, avatar: profile.avatar });
                    console.log('Đã thêm tài khoản mới vào danh sách zaloAccounts');
                }

                console.log('Đang lưu cookie...');
                const context = await api.getContext();
                const {imei, cookie, userAgent} = context;
                const sessionData = {
                    imei: imei,
                    cookie: cookie,
                    userAgent: userAgent,
                    proxy: currentProxyStr
                };
                const accountData = {
                    phoneNumber: phoneNumber,
                    displayName: displayName,
                    avatar: profile.avatar
                };
                
                try {
                    databaseService.saveSession(ownId, sessionData, accountData);
                    console.log(`Đã lưu cookie vào cơ sở dữ liệu SQLite cho tài khoản ${ownId}`);
                } catch (dbError) {
                    console.error('Lỗi khi lưu cookie vào cơ sở dữ liệu:', dbError);
                }

                console.log(`Đã đăng nhập vào tài khoản ${ownId} (${displayName}) với số điện thoại ${phoneNumber} qua proxy ${useCustomProxy ? customProxy : (proxyUsed?.url || 'không có proxy')}`);
            } catch (postLoginError) {
                console.error(`[Post-Login Error] Tài khoản đã kết nối nhưng xử lý sau login thất bại:`, postLoginError);
            }
        } catch (outerError) {
            console.error('Lỗi không mong đợi trong loginZaloAccount:', outerError);
            markLoginFailed(sessionId, outerError.message);
            safeReject(outerError);
        }
    });
}
