// rateLimiter.js - In-memory rate limiting middleware (không cần dependency)
import crypto from 'crypto';

/**
 * Tạo rate limiting middleware với sliding window
 * @param {number} maxRequests - Số request tối đa trong windowMs
 * @param {number} windowMs - Cửa sổ thời gian (milliseconds)
 * @returns {Function} Express middleware
 */
export function rateLimiter(maxRequests, windowMs, keyOf = (req) => req.ip || req.connection.remoteAddress || 'unknown') {
    const requests = new Map();

    // Dọn dẹp entries cũ mỗi 5 phút để tránh memory leak
    setInterval(() => {
        const now = Date.now();
        for (const [key, timestamps] of requests.entries()) {
            const validTimestamps = timestamps.filter(t => now - t < windowMs);
            if (validTimestamps.length === 0) {
                requests.delete(key);
            } else {
                requests.set(key, validTimestamps);
            }
        }
    }, 5 * 60 * 1000);

    return (req, res, next) => {
        const key = keyOf(req);
        const now = Date.now();

        // Lấy timestamps hiện tại của IP này
        let timestamps = requests.get(key) || [];

        // Lọc chỉ giữ timestamps trong cửa sổ thời gian
        timestamps = timestamps.filter(t => now - t < windowMs);

        if (timestamps.length >= maxRequests) {
            const oldestValid = timestamps[0];
            const retryAfter = Math.ceil((oldestValid + windowMs - now) / 1000);
            
            res.set('Retry-After', String(retryAfter));
            return res.status(429).json({
                success: false,
                error: 'Too Many Requests',
                message: `Quá nhiều request. Vui lòng thử lại sau ${retryAfter} giây.`,
                retryAfter
            });
        }

        // Thêm timestamp mới
        timestamps.push(now);
        requests.set(key, timestamps);

        next();
    };
}

// Pre-configured limiters
// Zalo API: theo API key (một hệ thống tích hợp gọi từ một IP cho mọi khách của nó), không có
// key thì theo IP. API_RATE_LIMIT req/phút, mặc định 600.
const apiKeyOf = (req) => {
    const key = req.headers['x-api-key'];
    if (key) return 'key:' + crypto.createHash('sha256').update(String(key)).digest('hex');
    return req.ip || req.connection.remoteAddress || 'unknown';
};
export const apiLimiter = rateLimiter(Number(process.env.API_RATE_LIMIT) || 600, 60 * 1000, apiKeyOf);

export default { rateLimiter, apiLimiter };
