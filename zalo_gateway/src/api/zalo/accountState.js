export const zaloAccounts = [];

export function getAccount(ownId) {
    if (!ownId) return null;
    return zaloAccounts.find(acc => acc.ownId === ownId);
}

// Trả lỗi khi tài khoản không đăng nhập trên server (chưa quét QR, đã xoá, hoặc phiên hết hạn).
// `code` cho hệ thống tích hợp (Flowify đặt kênh về trạng thái lỗi và yêu cầu quét lại QR);
// `error` giữ nguyên câu cũ cho các client đang đọc nó.
export function accountNotConnected(res) {
    return res.status(400).json({
        success: false,
        code: 'ACCOUNT_NOT_CONNECTED',
        error: 'Không tìm thấy tài khoản Zalo với OwnId này'
    });
}

// isCurrent cho biết api có còn là phiên đang dùng của tài khoản không (phiên cũ bị thay khi
// quét QR lại, hoặc tài khoản đã bị xoá): listener của phiên cũ đóng thì không đăng nhập lại.
export function isCurrent(ownId, api) {
    const account = getAccount(ownId);
    return !!account && account.api === api;
}

export function removeAccount(ownId) {
    if (!ownId) return;
    const index = zaloAccounts.findIndex(acc => acc.ownId === ownId);
    if (index !== -1) {
        // Gỡ khỏi danh sách trước khi stop: onClosed của listener thấy tài khoản không còn
        // và không tự đăng nhập lại.
        const [account] = zaloAccounts.splice(index, 1);
        stopListener(account.api);
    }
}

export function stopListener(api) {
    if (api && api.listener && typeof api.listener.stop === 'function') {
        try {
            api.listener.stop();
        } catch (e) {
            console.error('Error stopping listener:', e);
        }
    }
}
