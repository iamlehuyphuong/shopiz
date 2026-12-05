import { getAccount, accountNotConnected } from '../accountState.js';
import { saveImage, removeImage } from '../../../utils/helpers.js';

export async function createGroup(req, res) {
    try {
        const { members, name, avatarPath, ownId } = req.body;
        if (!members || !Array.isArray(members) || members.length === 0 || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.createGroup({ members, name, avatarPath });
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}
export async function getAllGroups(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getAllGroups();
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getGroupInfo(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId || (Array.isArray(groupId) && groupId.length === 0)) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getGroupInfo(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function addUserToGroup(req, res) {
    try {
        const { groupId, memberId, ownId } = req.body;
        if (!groupId || !memberId || (Array.isArray(memberId) && memberId.length === 0)) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.addUserToGroup(memberId, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function removeUserFromGroup(req, res) {
    try {
        const { memberId, groupId, ownId } = req.body;
        if (!groupId || !memberId || (Array.isArray(memberId) && memberId.length === 0)) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.removeUserFromGroup(memberId, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getGroupChatHistory(req, res) {
    try {
        const { groupId, ownId, count, lastActionId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ: groupId và ownId là bắt buộc' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const limit = count ? parseInt(count, 10) : 500;
        const result = await account.api.getGroupChatHistory(groupId, limit, lastActionId);
        res.json({ success: true, data: result });
    } catch (error) { 
        console.error("Zalo API Error:", error.message);
        if (error.config) console.error("URL:", error.config.url);
        res.status(500).json({ 
            success: false, 
            error: error.message,
            url: error.config ? error.config.url : undefined
        }); 
    }
}

export async function changeGroupName(req, res) {
    try {
        const { name, groupId, ownId } = req.body;
        if (!name || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.changeGroupName(name, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function changeGroupAvatar(req, res) {
    let filePath = null;
    try {
        const { avatarUrl, groupId, ownId } = req.body;
        if (!avatarUrl || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        filePath = await saveImage(avatarUrl);
        if (!filePath) return res.status(500).json({ success: false, error: 'Failed to save avatar' });
        const result = await account.api.changeGroupAvatar(filePath, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); } finally {
        if (filePath) removeImage(filePath);
    }
}

export async function changeGroupOwner(req, res) {
    try {
        const { memberId, groupId, ownId } = req.body;
        if (!memberId || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.changeGroupOwner(memberId, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function addGroupDeputy(req, res) {
    try {
        const { memberId, groupId, ownId } = req.body;
        if (!memberId || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.addGroupDeputy(memberId, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function removeGroupDeputy(req, res) {
    try {
        const { memberId, groupId, ownId } = req.body;
        if (!memberId || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.removeGroupDeputy(memberId, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function leaveGroup(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.leaveGroup(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function disperseGroup(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.disperseGroup(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function updateGroupSettings(req, res) {
    try {
        const { options, groupId, ownId } = req.body;
        if (!options || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.updateGroupSettings(options, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function upgradeGroupToCommunity(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.upgradeGroupToCommunity(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function addGroupBlockedMember(req, res) {
    try {
        const { memberId, groupId, ownId } = req.body;
        if (!memberId || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.addGroupBlockedMember(memberId, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function removeGroupBlockedMember(req, res) {
    try {
        const { memberId, groupId, ownId } = req.body;
        if (!memberId || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.removeGroupBlockedMember(memberId, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getGroupBlockedMember(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getGroupBlockedMember(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getGroupMembersInfo(req, res) {
    try {
        const { memberId, ownId } = req.body;
        if (!memberId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getGroupMembersInfo(memberId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getPendingGroupMembers(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getPendingGroupMembers(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function reviewPendingMemberRequest(req, res) {
    try {
        const { payload, groupId, ownId } = req.body;
        if (!payload || !groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.reviewPendingMemberRequest(payload, groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getGroupInviteBoxList(req, res) {
    try {
        const { payload, ownId } = req.body;
        if (!ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getGroupInviteBoxList(payload);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getGroupInviteBoxInfo(req, res) {
    try {
        const { boxId, ownId } = req.body;
        if (!boxId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getGroupInviteBoxInfo(boxId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function deleteGroupInviteBox(req, res) {
    try {
        const { boxId, ownId } = req.body;
        if (!boxId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.deleteGroupInviteBox(boxId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function joinGroupInviteBox(req, res) {
    try {
        const { boxId, ownId } = req.body;
        if (!boxId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.joinGroupInviteBox(boxId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function enableGroupLink(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.enableGroupLink(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function disableGroupLink(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.disableGroupLink(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getGroupLinkInfo(req, res) {
    try {
        const { payload, ownId } = req.body;
        if (!payload || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getGroupLinkInfo(payload);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function getGroupLinkDetail(req, res) {
    try {
        const { groupId, ownId } = req.body;
        if (!groupId || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.getGroupLinkDetail(groupId);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}

export async function joinGroupLink(req, res) {
    try {
        const { link, ownId } = req.body;
        if (!link || !ownId) return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.joinGroupLink(link);
        res.json({ success: true, data: result });
    } catch (error) { res.status(500).json({ success: false, error: error.message }); }
}
