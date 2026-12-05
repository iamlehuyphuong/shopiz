import { getAccount, accountNotConnected } from '../accountState.js';

export async function sendFriendRequest(req, res) {
    try {
        const { userId, message, ownId } = req.body;
        if (!userId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ: userId và ownId là bắt buộc' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const reqMessage = message || "Xin chào, tôi muốn kết bạn với bạn.";
        // zca-js: sendFriendRequest(msg, userId).
        const result = await account.api.sendFriendRequest(reqMessage, userId);
        res.json({ success: true, data: result });
    } catch (error) { friendError(res, error); }
}

// Mã lỗi Zalo khi kết bạn, trả dưới dạng `code` để hệ thống tích hợp hiện đúng câu:
// 225 đã là bạn, 222 người kia đã gửi lời mời (lời mời của mình thành chấp nhận), 215 bị chặn.
const FRIEND_CODES = { 225: 'ALREADY_FRIENDS', 222: 'REQUEST_ACCEPTED', 215: 'BLOCKED' };

function friendError(res, error) {
    const code = FRIEND_CODES[error?.code];
    if (code) return res.status(400).json({ success: false, code, error: error.message, zaloCode: error.code });
    res.status(500).json({ success: false, error: error.message, zaloCode: error?.code ?? undefined });
}

export async function getAllFriends(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ: ownId là bắt buộc' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.getAllFriends();
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function acceptFriendRequest(req, res) {
    try {
        const { friendId, ownId } = req.body;
        if (!friendId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.acceptFriendRequest(friendId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function rejectFriendRequest(req, res) {
    try {
        const { friendId, ownId } = req.body;
        if (!friendId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.rejectFriendRequest(friendId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function removeFriend(req, res) {
    try {
        const { friendId, ownId } = req.body;
        if (!friendId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.removeFriend(friendId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function undoFriendRequest(req, res) {
    try {
        const { friendId, ownId } = req.body;
        if (!friendId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.undoFriendRequest(friendId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getFriendRequestStatus(req, res) {
    try {
        const { friendId, ownId } = req.body;
        if (!friendId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.getFriendRequestStatus(friendId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getSentFriendRequest(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.getSentFriendRequest();
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getFriendOnlines(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.getFriendOnlines();
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function changeFriendAlias(req, res) {
    try {
        const { alias, friendId, ownId } = req.body;
        if (!alias || !friendId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.changeFriendAlias(alias, friendId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function removeFriendAlias(req, res) {
    try {
        const { friendId, ownId } = req.body;
        if (!friendId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.removeFriendAlias(friendId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getFriendRecommendations(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.getFriendRecommendations();
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}
