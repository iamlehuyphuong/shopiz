// apiKeyAuth.js - Xác thực bằng API key (header X-API-Key) cho Shopiz và hệ thống tích hợp khác
import crypto from 'crypto';

// API_KEYS: nhiều key cách nhau bằng dấu phẩy
function getApiKeys() {
    return (process.env.API_KEYS || '').split(',').map(k => k.trim()).filter(k => k.length > 0);
}

// isValidApiKey so khớp key với API_KEYS (timing-safe).
export function isValidApiKey(apiKey) {
    if (!apiKey || typeof apiKey !== 'string') return false;
    return getApiKeys().some(validKey => {
        if (apiKey.length !== validKey.length) return false;
        return crypto.timingSafeEqual(Buffer.from(apiKey, 'utf8'), Buffer.from(validKey, 'utf8'));
    });
}

export function apiKeyAuth(req, res, next) {
    if (getApiKeys().length === 0) {
        return res.status(500).json({ success: false, error: 'Server chưa cấu hình API_KEYS' });
    }
    if (!isValidApiKey(req.headers['x-api-key'])) {
        return res.status(401).json({ success: false, error: 'Unauthorized', message: 'API Key không hợp lệ hoặc bị thiếu.' });
    }
    next();
}
