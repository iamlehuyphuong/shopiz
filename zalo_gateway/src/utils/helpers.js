// helpers.js
import axios from 'axios';
import crypto from 'crypto';
import dns from 'dns';
import fs from 'fs';
import net from 'net';
import os from "os";
import path from 'path';
import { getWebhookUrl as getConfigWebhookUrl } from '../services/webhookService.js';
import databaseService from '../services/databaseService.js';

export function getWebhookUrl(key, ownId) {
    return getConfigWebhookUrl(key, ownId);
}

// ---------------------------
// Webhook
// ---------------------------

const WEBHOOK_TIMEOUT_MS = 10000;
// Lần gửi lại thứ n chờ RETRY_DELAYS_MS[n-1] (tổng khoảng 21 giờ), sau đó bỏ.
const RETRY_DELAYS_MS = [60e3, 5 * 60e3, 30 * 60e3, 2 * 3600e3, 6 * 3600e3, 12 * 3600e3];
// Hệ thống nhận chê payload: gửi lại cũng vậy.
const DROP_STATUSES = new Set([400, 413, 422]);

// X-ZEvent-Signature: sha256=<hex HMAC-SHA256(WEBHOOK_SECRET, body)>, khi có WEBHOOK_SECRET.
function signatureHeaders(body) {
    const secret = process.env.WEBHOOK_SECRET?.trim();
    if (!secret) return {};
    return { 'X-ZEvent-Signature': 'sha256=' + crypto.createHmac('sha256', secret).update(body).digest('hex') };
}

// postWebhook gửi một lần; trả null khi thành công, ngược lại { error, retry }.
async function postWebhook(url, body) {
    try {
        const res = await axios.post(url, body, {
            headers: { 'Content-Type': 'application/json', ...signatureHeaders(body) },
            // Gửi đúng chuỗi đã ký, không để axios serialize lại.
            transformRequest: [(data) => data],
            timeout: WEBHOOK_TIMEOUT_MS,
            validateStatus: () => true
        });
        if (res.status >= 200 && res.status < 300) return null;
        return { error: `HTTP ${res.status}`, retry: !DROP_STATUSES.has(res.status) };
    } catch (err) {
        return { error: err.code || err.message, retry: true };
    }
}

export async function triggerN8nWebhook(msg, webhookUrl) {
    if (!webhookUrl) {
        console.warn("Webhook URL is empty, skipping webhook trigger");
        return false;
    }

    // Tách các URL bằng dấu phẩy và loại bỏ khoảng trắng dư thừa
    const urls = webhookUrl.split(',').map(url => url.trim()).filter(url => url.length > 0);

    if (urls.length === 0) {
        return false;
    }

    let body;
    try {
        body = JSON.stringify(msg);
    } catch (error) {
        console.error("Webhook payload is not serializable:", error.message);
        return false;
    }
    const ownId = msg?._accountId;

    console.log(`[Webhook] 📤 Gửi ${msg?._eventType || 'event'} của ${ownId || '?'} tới ${urls.length} URL`);
    await Promise.all(urls.map(async (url) => {
        const failed = await postWebhook(url, body);
        if (!failed) return;
        if (!failed.retry) {
            console.error(`[Webhook] ${url} từ chối (${failed.error}), bỏ sự kiện`);
            return;
        }
        console.error(`[Webhook] ${url} lỗi (${failed.error}), sẽ gửi lại`);
        try {
            databaseService.enqueueWebhook(ownId, url, body, 1, Date.now() + RETRY_DELAYS_MS[0], failed.error);
        } catch (error) {
            console.error('[Webhook] Không ghi được hàng đợi gửi lại:', error.message);
        }
    }));
    return true;
}

let retrying = false;

// retryQueuedWebhooks gửi lại các webhook đến hạn, lần lượt theo thứ tự.
export async function retryQueuedWebhooks() {
    if (retrying) return;
    retrying = true;
    try {
        for (const row of databaseService.dueWebhooks(Date.now())) {
            const failed = await postWebhook(row.url, row.body);
            if (!failed) {
                databaseService.deleteQueuedWebhook(row.id);
                continue;
            }
            if (!failed.retry || row.attempts >= RETRY_DELAYS_MS.length) {
                console.error(`[Webhook] Bỏ sự kiện tới ${row.url} sau ${row.attempts} lần gửi lại (${failed.error})`);
                databaseService.deleteQueuedWebhook(row.id);
                continue;
            }
            databaseService.rescheduleWebhook(row.id, row.attempts + 1, Date.now() + RETRY_DELAYS_MS[row.attempts], failed.error);
        }
    } catch (error) {
        console.error('[Webhook] Lỗi khi gửi lại:', error.message);
    } finally {
        retrying = false;
    }
}

export function startWebhookRetryWorker(intervalMs = 30000) {
    const timer = setInterval(retryQueuedWebhooks, intervalMs);
    timer.unref();
    return timer;
}

// ---------------------------
// Tải file để gửi
// ---------------------------

const MAX_DOWNLOAD_BYTES = 200 * 1024 * 1024;

// Địa chỉ nội bộ: không tải từ đó (URL do bên gọi API đưa vào). ALLOW_PRIVATE_DOWNLOADS=true để
// tắt khi file nằm trong mạng nội bộ của chính server.
const privateRanges = new net.BlockList();
for (const [addr, prefix] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
    ['172.16.0.0', 12], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 4], ['240.0.0.0', 4]]) {
    privateRanges.addSubnet(addr, prefix, 'ipv4');
}
for (const [addr, prefix] of [['::', 128], ['::1', 128], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8]]) {
    privateRanges.addSubnet(addr, prefix, 'ipv6');
}

export function isPrivateAddress(address) {
    const mapped = address.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
    if (mapped) address = mapped[1];
    const family = net.isIP(address);
    if (!family) return false;
    return privateRanges.check(address, family === 6 ? 'ipv6' : 'ipv4');
}

function allowPrivate() {
    return process.env.ALLOW_PRIVATE_DOWNLOADS === 'true';
}

function assertPublicHost(hostname) {
    const host = (hostname || '').replace(/^\[|\]$/g, '');
    if (!allowPrivate() && isPrivateAddress(host)) {
        throw new Error(`Không tải từ địa chỉ nội bộ: ${host}`);
    }
}

// publicLookup phân giải tên miền và từ chối nếu ra địa chỉ nội bộ (cả sau redirect).
async function publicLookup(hostname) {
    const addresses = await dns.promises.lookup(hostname, { all: true });
    if (!allowPrivate()) {
        const blocked = addresses.find(a => isPrivateAddress(a.address));
        if (blocked) throw new Error(`Không tải từ địa chỉ nội bộ: ${hostname} → ${blocked.address}`);
    }
    return addresses.map(a => ({ address: a.address, family: a.family }));
}

// checkPublicUrl từ chối URL không phải http(s) hoặc trỏ vào địa chỉ nội bộ (cho các API mà
// Zalo tự tải URL, như tin nhắn thoại).
export async function checkPublicUrl(url) {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error(`URL không hợp lệ: ${url}`);
    }
    assertPublicHost(parsed.hostname);
    if (!net.isIP(parsed.hostname.replace(/^\[|\]$/g, ''))) await publicLookup(parsed.hostname);
    return parsed.toString();
}

async function download(url) {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error(`URL không hợp lệ: ${url}`);
    }
    assertPublicHost(parsed.hostname);
    const { data } = await axios.get(url, {
        responseType: 'arraybuffer',
        maxRedirects: 5,
        maxContentLength: MAX_DOWNLOAD_BYTES,
        timeout: 60000,
        lookup: publicLookup,
        // Tên miền đi qua publicLookup; IP viết thẳng trong redirect thì kiểm ở đây.
        beforeRedirect: (options) => assertPublicHost(options.hostname)
    });
    return Buffer.from(data);
}

// Tên file an toàn cho hệ thống file; Zalo hiện tên này cho người nhận.
export function safeFileName(name) {
    let n = (name || '').replace(/[\\/:*?"<>|\x00-\x1f]/g, '_').trim();
    if (n.length > 120) {
        const ext = path.extname(n).slice(0, 16);
        n = n.slice(0, 120 - ext.length) + ext;
    }
    return n;
}

function nameFromUrl(url) {
    try {
        return decodeURIComponent(path.basename(new URL(url).pathname));
    } catch {
        return '';
    }
}

export async function saveImage(url) {
    try {
        const uniqueId = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
        const imgPath = path.join(os.tmpdir(), `zalo-img-${uniqueId}.png`);

        fs.writeFileSync(imgPath, await download(url));

        return imgPath;
    } catch (error) {
        console.error('Error saving image:', error.message);
        return null;
    }
}

// saveFile tải url vào một thư mục tạm riêng, giữ tên fileName (hoặc tên trong đường dẫn URL,
// không gồm query của signed URL).
export async function saveFile(url, fileName) {
  try {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'zalo-dl-'));
    const tmpPath = path.join(dir, safeFileName(fileName) || safeFileName(nameFromUrl(url)) || 'file');
    try {
      fs.writeFileSync(tmpPath, await download(url));
    } catch (error) {
      fs.rmSync(dir, { recursive: true, force: true });
      throw error;
    }
    return tmpPath;
  } catch (error) {
    console.error('Error saving file:', error.message);
    return null;
  }
}

// removeImage xoá file tạm (ảnh hoặc file), cùng thư mục riêng của saveFile.
export function removeImage(imgPath) {
    try {
        fs.unlinkSync(imgPath);
        const dir = path.dirname(imgPath);
        if (path.basename(dir).startsWith('zalo-dl-')) fs.rmdirSync(dir);
    } catch (error) {
        console.error(error);
    }
}
