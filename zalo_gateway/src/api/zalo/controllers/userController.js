import { getAccount, accountNotConnected } from '../accountState.js';
import { saveImage, removeImage } from '../../../utils/helpers.js';

export async function findUser(req, res) {
    try {
        const { phoneNumber, ownId } = req.body;
        if (!phoneNumber || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.findUser(phoneNumber);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getUserInfo(req, res) {
    try {
        const { userId, ownId } = req.body;
        if (!userId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.getUserInfo(userId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function blockUser(req, res) {
    try {
        const { userId, ownId } = req.body;
        if (!userId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.blockUser(userId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function unblockUser(req, res) {
    try {
        const { userId, ownId } = req.body;
        if (!userId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.unblockUser(userId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function updateProfile(req, res) {
    try {
        const { payload, ownId } = req.body;
        if (!payload || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.updateProfile(payload);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function updateProfileBio(req, res) {
    try {
        const { bio, ownId } = req.body;
        if (bio === undefined || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.updateProfileBio(bio);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function changeAccountAvatar(req, res) {
    let filePath = null;
    try {
        const { avatarUrl, ownId } = req.body;
        if (!avatarUrl || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        filePath = await saveImage(avatarUrl);
        if (!filePath) return res.status(500).json({ success: false, error: 'Failed to save avatar' });

        const result = await account.api.changeAccountAvatar(filePath);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); } finally {
        if (filePath) removeImage(filePath);
    }
}

export async function getMultiUsersByPhones(req, res) {
    try {
        const { phones, ownId } = req.body;
        if (!phones || !ownId || !Array.isArray(phones)) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.getMultiUsersByPhones(phones);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function findUserByUsername(req, res) {
    try {
        const { username, ownId } = req.body;
        if (!username || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.findUserByUsername(username);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function fetchAccountInfo(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.fetchAccountInfo();
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}
