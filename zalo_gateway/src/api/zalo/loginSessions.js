// Trạng thái các lượt đăng nhập QR. Shopiz tạo mã QR bằng POST /api/zalo-login rồi hỏi
// GET /api/zalo-login/:sessionId đến khi lượt đăng nhập kết thúc.
// status: pending (đã có mã QR) → scanned (đã quét) → success (có ownId) | error (có error).

const TTL_MS = 10 * 60 * 1000;
const sessions = new Map();

function purge() {
    const now = Date.now();
    for (const [id, s] of sessions) {
        if (now - s.createdAt > TTL_MS) sessions.delete(id);
    }
}

export function startLoginSession(sessionId) {
    purge();
    sessions.set(sessionId, { status: 'pending', createdAt: Date.now() });
}

export function getLoginSession(sessionId) {
    purge();
    const s = sessions.get(sessionId);
    if (!s) return null;
    return { status: s.status, ownId: s.ownId || null, displayName: s.displayName || null, error: s.error || null };
}

export function markLoginScanned(sessionId, displayName) {
    const s = sessions.get(sessionId);
    if (s?.status === 'pending') Object.assign(s, { status: 'scanned', displayName });
}

export function markLoginSuccess(sessionId, ownId) {
    const s = sessions.get(sessionId);
    if (s) Object.assign(s, { status: 'success', ownId, error: null });
}

// Chỉ lỗi đầu tiên được giữ: hết hạn/từ chối gọi abort(), làm loginQR reject thêm một lỗi chung
// ("Operation aborted"); lỗi đến sau khi đã thành công cũng không đổi kết quả.
export function markLoginFailed(sessionId, error) {
    const s = sessions.get(sessionId);
    if (s?.status === 'pending' || s?.status === 'scanned') Object.assign(s, { status: 'error', error });
}
