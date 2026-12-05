import { ThreadType } from "zca-js";
import { getWebhookUrl, triggerN8nWebhook } from './utils/helpers.js';
import databaseService from './services/databaseService.js';
import { loginZaloAccount, zaloAccounts } from './api/zalo/zalo.js';
import { isCurrent, removeAccount } from './api/zalo/accountState.js';
import { markLoginSuccess } from './api/zalo/loginSessions.js';
import { releaseProxySlot } from './services/proxyService.js';

// Biến để theo dõi thời gian relogin cho từng tài khoản
export const reloginAttempts = new Map();
// Thời gian tối thiểu giữa các lần thử relogin (5 phút)
const RELOGIN_COOLDOWN = 5 * 60 * 1000;

// forward gửi một sự kiện lên webhook của tài khoản: object zca-js kèm _accountId, _eventType.
function forward(ownId, eventType, data) {
    const webhookUrl = getWebhookUrl("webhookUrl", ownId);
    if (!webhookUrl) return;
    triggerN8nWebhook({ ...data, _accountId: ownId, _eventType: eventType }, webhookUrl);
}

// historyItem: một tin zca-js (UserMessage/GroupMessage) thành dòng của bộ đệm lịch sử; body là
// đúng payload webhook "message" của tin, để hệ thống tích hợp đọc lại như webhook.
export function historyItem(msg) {
    const data = msg?.data;
    if (!data?.msgId || !msg.threadId) return null;
    return {
        msgId: data.msgId, threadId: msg.threadId, type: msg.type, ts: Number(data.ts) || Date.now(),
        isSelf: !!msg.isSelf, body: JSON.stringify({ ...msg, _eventType: 'message' })
    };
}

function remember(ownId, msgs) {
    try {
        databaseService.saveHistoryMessages(ownId, msgs.map(historyItem).filter(Boolean));
    } catch (error) {
        console.error(`[History] Không lưu được tin vào bộ đệm của ${ownId}:`, error.message);
    }
}

export function setupEventListeners(api, loginResolve, sessionId = null) {
    const ownId = api.getOwnId();

    // Tin nhắn: lên webhook và vào bộ đệm lịch sử.
    api.listener.on("message", async (msg) => {
        forward(ownId, 'message', msg);
        remember(ownId, [msg]);
    });

    api.listener.on("group_event", (data) => forward(ownId, 'group_event', data));
    api.listener.on("reaction", (reaction) => forward(ownId, 'reaction', reaction));
    api.listener.on("undo", (undo) => forward(ownId, 'undo', undo));

    // Đã nhận / đã xem / đang soạn / bạn bè: mỗi phần tử một sự kiện.
    api.listener.on("delivered_messages", (items) => {
        for (const it of items || []) forward(ownId, 'delivered', it);
    });
    api.listener.on("seen_messages", (items) => {
        for (const it of items || []) forward(ownId, 'seen', it);
    });
    api.listener.on("typing", (typing) => forward(ownId, 'typing', typing));
    api.listener.on("friend_event", (data) => forward(ownId, 'friend_event', data));

    // Tin offline Zalo giữ (xin khi listener nối): chỉ vào bộ đệm lịch sử, không lên webhook,
    // vì phần lớn là tin cũ hệ thống tích hợp đã có hoặc không cần xử lý như tin mới.
    api.listener.on("old_messages", (msgs) => remember(ownId, msgs || []));
    api.listener.on("connected", () => {
        try {
            api.listener.requestOldMessages(ThreadType.User);
            api.listener.requestOldMessages(ThreadType.Group);
        } catch (error) {
            console.error(`[History] Không xin được tin offline của ${ownId}:`, error.message);
        }
    });

    api.listener.onConnected(() => {
        console.log(`Connected account ${ownId}`);
        loginResolve('login_success');
        if (sessionId) markLoginSuccess(sessionId, ownId);
    });

    api.listener.onClosed(() => {
        console.log(`Closed - API listener đã ngắt kết nối cho tài khoản ${ownId}`);

        // Phiên đã bị thay (quét QR lại) hoặc tài khoản đã bị xoá: không đăng nhập lại.
        if (!isCurrent(ownId, api)) {
            console.log(`Listener cũ của tài khoản ${ownId} đã dừng, không đăng nhập lại`);
            return;
        }

        // Giải phóng proxy slot
        const accountInfo = zaloAccounts.find(acc => acc.ownId === ownId);
        if (accountInfo?.proxy) {
            releaseProxySlot(accountInfo.proxy);
        }

        // Xử lý đăng nhập lại khi API listener bị đóng
        handleRelogin(api);
    });

    api.listener.onError((error) => {
        console.error(`Error on account ${ownId}:`, error);
    });
}

// Hàm xử lý đăng nhập lại
async function handleRelogin(api) {
    try {
        console.log("Đang thử đăng nhập lại...");

        // Lấy ownId của tài khoản bị ngắt kết nối
        const ownId = api.getOwnId();

        if (!ownId) {
            console.error("Không thể xác định ownId, không thể đăng nhập lại");
            return;
        }

        // Kiểm tra thời gian relogin gần nhất
        const lastReloginTime = reloginAttempts.get(ownId);
        const now = Date.now();

        if (lastReloginTime && now - lastReloginTime < RELOGIN_COOLDOWN) {
            console.log(`Bỏ qua việc đăng nhập lại tài khoản ${ownId}, đã thử cách đây ${Math.floor((now - lastReloginTime) / 1000)} giây`);
            return;
        }

        // Cập nhật thời gian relogin
        reloginAttempts.set(ownId, now);

        // Tìm thông tin proxy từ mảng zaloAccounts
        const accountInfo = zaloAccounts.find(acc => acc.ownId === ownId);
        if (accountInfo) {
            accountInfo.proxy = null; // Xoá proxy cũ khỏi account
        }

        // Lấy session từ SQLite database thay vì file JSON
        const session = databaseService.getSession(ownId);

        if (!session) {
            console.error(`Không tìm thấy session trong cơ sở dữ liệu cho tài khoản ${ownId}`);
            return;
        }

        // Xoá proxy đã chết khỏi dữ liệu cookie truyền vào để ngăn loginZaloAccount phục hồi proxy lỗi
        if (session.proxy) {
            delete session.proxy;
        }

        // Đăng nhập lại với cookie
        console.log(`Đang đăng nhập lại tài khoản ${ownId} (không sử dụng proxy cũ)...`);

        // Thực hiện đăng nhập lại (truyền null để hệ thống tự cấp proxy mới nếu có)
        try {
            await loginZaloAccount(null, session);
            console.log(`Đã đăng nhập lại thành công tài khoản ${ownId}`);
        } catch (error) {
            // Cookie hết hạn hoặc bị Zalo đá: gỡ phiên chết khỏi bộ nhớ để API trả
            // ACCOUNT_NOT_CONNECTED (hệ thống tích hợp yêu cầu quét QR lại). Session trong SQLite
            // giữ lại: lần khởi động sau thử lại nếu lỗi chỉ là mạng hoặc proxy.
            console.error(`Đăng nhập lại tài khoản ${ownId} thất bại, gỡ khỏi danh sách:`, error);
            if (isCurrent(ownId, api)) removeAccount(ownId);
        }
    } catch (error) {
        console.error("Lỗi khi thử đăng nhập lại:", error);
    }
}
