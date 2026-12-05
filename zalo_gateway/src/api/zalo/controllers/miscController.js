import { getAccount, accountNotConnected } from '../accountState.js';

// --- KHẢO SÁT (POLL) ---
export async function createPoll(req, res) {
    try {
        const { options, groupId, ownId } = req.body;
        if (!options || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.createPoll(options, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function addPollOptions(req, res) {
    try {
        const { options, pollId, votedOptionIds, ownId } = req.body;
        if (!options || !pollId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const payload = { pollId, options, votedOptionIds: votedOptionIds || [] };
        const result = await account.api.addPollOptions(payload);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function lockPoll(req, res) {
    try {
        const { pollId, ownId } = req.body;
        if (!pollId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.lockPoll(pollId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function votePoll(req, res) {
    try {
        const { pollId, optionId, ownId } = req.body;
        if (!pollId || !optionId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.votePoll(pollId, optionId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getPollDetail(req, res) {
    try {
        const { pollId, ownId } = req.body;
        if (!pollId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getPollDetail(pollId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

// --- GHI CHÚ (NOTE) ---
export async function createNote(req, res) {
    try {
        const { payload, groupId, ownId } = req.body;
        if (!payload || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.createNote(payload, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function editNote(req, res) {
    try {
        const { payload, groupId, ownId } = req.body;
        if (!payload || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.editNote(payload, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

// --- NHẮC HẸN (REMINDER) ---
export async function createReminder(req, res) {
    try {
        const { payload, threadId, type, ownId } = req.body;
        if (!payload || !threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const mappedPayload = {
            title: payload.content || payload.title,
            startTime: payload.reminderTime || payload.startTime,
            emoji: payload.emoji,
            repeat: payload.repeat
        };
        const result = await account.api.createReminder(mappedPayload, threadId, type);
        res.json({ success: true, data: result });
    } catch (error) { 
        const errMsg = error.message === "null" ? "Lỗi từ server Zalo (Sai định dạng payload hoặc tính năng bị chặn)" : error.message;
        res.status(500).json({ success: false, error: errMsg }); 
    }
}

export async function editReminder(req, res) {
    try {
        const { payload, threadId, type, ownId } = req.body;
        if (!payload || !threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);

        const topicId = payload.reminderId || payload.topicId;
        const title = payload.content || payload.title;
        const startTime = payload.reminderTime || payload.startTime;

        if (!topicId) {
            return res.status(400).json({ success: false, error: 'Vui lòng cung cấp reminderId để chỉnh sửa' });
        }
        if (title === undefined) {
            return res.status(400).json({ success: false, error: 'Vui lòng cung cấp nội dung (content) để chỉnh sửa' });
        }
        if (startTime === undefined) {
            return res.status(400).json({ success: false, error: 'Vui lòng cung cấp thời gian (reminderTime) để chỉnh sửa' });
        }

        const mappedPayload = {
            topicId,
            title,
            startTime,
            emoji: payload.emoji,
            repeat: payload.repeat
        };
        const result = await account.api.editReminder(mappedPayload, threadId, type);
        res.json({ success: true, data: result });
    } catch (error) { 
        const errMsg = error.message === "null" ? "Lỗi từ server Zalo (Sai định dạng payload hoặc tính năng bị chặn)" : error.message;
        res.status(500).json({ success: false, error: errMsg }); 
    }
}

export async function removeReminder(req, res) {
    try {
        const { reminderId, threadId, type, ownId, payload } = req.body;
        const finalReminderId = reminderId || (payload && payload.reminderId);
        
        if (!finalReminderId || !threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ (thiếu reminderId, threadId hoặc ownId)' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.removeReminder(finalReminderId, threadId, type);
        res.json({ success: true, data: result });
    } catch (error) { 
        const errMsg = error.message === "null" ? "Lỗi từ server Zalo (Sai định dạng payload hoặc tính năng bị chặn)" : error.message;
        res.status(500).json({ success: false, error: errMsg }); 
    }
}

export async function getReminder(req, res) {
    try {
        const { reminderId, ownId } = req.body;
        if (!reminderId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getReminder(reminderId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getListReminder(req, res) {
    try {
        const { options, threadId, type, ownId } = req.body;
        if (!threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getListReminder(options || {}, threadId, type);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

// --- HỘI THOẠI (CHAT) ---
export async function deleteChat(req, res) {
    try {
        const { lastMessage, threadId, type, ownId } = req.body;
        if (!lastMessage || !threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.deleteChat(lastMessage, threadId, type);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function setPinnedConversations(req, res) {
    try {
        const { threadIds, ownId } = req.body;
        if (!threadIds || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.setPinnedConversations(threadIds);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function setHiddenConversations(req, res) {
    try {
        const { threadIds, ownId } = req.body;
        if (!threadIds || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.setHiddenConversations(threadIds);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

// --- THÔNG BÁO & TIỆN ÍCH ---
export async function getMute(req, res) {
    try {
        const { threadId, ownId } = req.body;
        if (!threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getMute(threadId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function setMute(req, res) {
    try {
        const { params, threadId, type, ownId } = req.body;
        if (!threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.setMute(params, threadId, type);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function addUnreadMark(req, res) {
    try {
        const { threadId, ownId } = req.body;
        if (!threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.addUnreadMark(threadId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function removeUnreadMark(req, res) {
    try {
        const { threadId, ownId } = req.body;
        if (!threadId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.removeUnreadMark(threadId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getSettings(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getSettings();
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function updateSettings(req, res) {
    try {
        const { payload, ownId } = req.body;
        if (!payload || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.updateSettings(payload);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getStickers(req, res) {
    try {
        const keyword = req.query?.keyword || req.body?.keyword;
        const ownId = req.query?.ownId || req.body?.ownId;
        if (!keyword || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ (cần keyword, ownId)' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getStickers(keyword);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getStickersDetail(req, res) {
    try {
        const { stickerIds, ownId } = req.body;
        if (!stickerIds || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ (cần stickerIds, ownId)' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getStickersDetail(stickerIds);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

// --- QUẢN LÝ NHÃN (LABELS) ---
export async function getLabels(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getLabels();
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function updateLabels(req, res) {
    try {
        const { labelData, version, ownId } = req.body;
        if (!labelData || version === undefined || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.updateLabels({ labelData, version });
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

