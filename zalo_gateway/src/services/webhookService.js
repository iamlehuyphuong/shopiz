// webhookConfig.js
import databaseService from './databaseService.js';

// Map webhook key → env var name
const envKeyMap = {
    'webhookUrl': 'WEBHOOK_URL'
};

// Hàm lấy webhook URL theo ownId và loại
export function getWebhookUrl(key, ownId) {
    try {
        // 1. Nếu có ownId và có cấu hình riêng cho ownId đó trong DB → dùng luôn
        if (ownId) {
            const dbUrl = databaseService.getWebhookConfig(ownId, key);
            if (dbUrl && dbUrl.trim() !== '') {
                return dbUrl;
            }
        }
        
        // 2. Fallback: đọc từ process.env (nguồn duy nhất cho default)
        const envKey = envKeyMap[key];
        return (envKey && process.env[envKey]?.trim()) || "";
    } catch (error) {
        console.error("Lỗi khi lấy webhook URL từ DB:", error);
        return "";
    }
}

// Hàm thiết lập webhook URL cho một số điện thoại cụ thể
export function setWebhookUrl(ownId, key, url) {
    try {
        return databaseService.setWebhookConfig(ownId, key, url);
    } catch (error) {
        console.error("Lỗi khi thiết lập webhook URL vào DB:", error);
        return false;
    }
}

// Hàm xóa cấu hình webhook cho một số điện thoại
export function removeWebhookConfig(ownId) {
    try {
        return databaseService.removeWebhookConfig(ownId);
    } catch (error) {
        console.error("Lỗi khi xóa cấu hình webhook khỏi DB:", error);
        return false;
    }
}

// Chuẩn hoá webhookUrl truyền vào khi đăng nhập QR
// - undefined      → { valid: true, value: undefined } : không đụng tới cấu hình hiện có
// - null / ""      → { valid: true, value: null }      : dùng webhook mặc định (WEBHOOK_URL)
// - "url1,url2"    → { valid: true, value: "url1,url2" } nếu mọi URL đều là http(s)
export function normalizeWebhookUrl(input) {
    if (input === undefined) return { valid: true, value: undefined };
    if (input === null) return { valid: true, value: null };
    if (typeof input !== 'string') return { valid: false, error: 'webhookUrl phải là chuỗi hoặc null' };

    const urls = input.split(',').map(url => url.trim()).filter(url => url.length > 0);
    if (urls.length === 0) return { valid: true, value: null };

    for (const url of urls) {
        try {
            const { protocol } = new URL(url);
            if (protocol !== 'http:' && protocol !== 'https:') throw new Error();
        } catch {
            return { valid: false, error: `webhookUrl không hợp lệ: ${url}` };
        }
    }
    return { valid: true, value: urls.join(',') };
}

// Áp dụng webhookUrl đã chuẩn hoá cho một tài khoản sau khi biết ownId
export function applyLoginWebhook(ownId, webhookUrl) {
    if (webhookUrl === undefined) return;
    if (webhookUrl === null) {
        removeWebhookConfig(ownId);
        console.log(`[Webhook] Tài khoản ${ownId} dùng webhook mặc định`);
    } else {
        setWebhookUrl(ownId, 'webhookUrl', webhookUrl);
        console.log(`[Webhook] Đã lưu webhook riêng cho tài khoản ${ownId}: ${webhookUrl}`);
    }
}

// Hàm lấy toàn bộ cấu hình webhook
export function getAllWebhookConfigs() {
    return {
        default: {
            webhookUrl: process.env.WEBHOOK_URL || ""
        },
        accounts: databaseService.getAllAccountWebhooks() || {}
    };
}

export default {
    getWebhookUrl,
    setWebhookUrl,
    removeWebhookConfig,
    getAllWebhookConfigs,
    normalizeWebhookUrl,
    applyLoginWebhook
};