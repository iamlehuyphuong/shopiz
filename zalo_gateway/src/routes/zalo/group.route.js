import express from 'express';
import {
    createGroup,
    getAllGroups,
    getGroupInfo,
    addUserToGroup,
    removeUserFromGroup,
    getGroupChatHistory,
    changeGroupName,
    changeGroupAvatar,
    changeGroupOwner,
    addGroupDeputy,
    removeGroupDeputy,
    leaveGroup,
    disperseGroup,
    updateGroupSettings,
    upgradeGroupToCommunity,
    addGroupBlockedMember,
    removeGroupBlockedMember,
    getGroupBlockedMember,
    getGroupMembersInfo,
    getPendingGroupMembers,
    reviewPendingMemberRequest,
    getGroupInviteBoxList,
    getGroupInviteBoxInfo,
    deleteGroupInviteBox,
    joinGroupInviteBox,
    enableGroupLink,
    disableGroupLink,
    getGroupLinkInfo,
    getGroupLinkDetail,
    joinGroupLink
} from '../../api/zalo/controllers/groupController.js';

const router = express.Router();

router.post('/createGroup', createGroup);
router.post('/getAllGroups', getAllGroups);
router.post('/getGroupInfo', getGroupInfo);
router.post('/addUserToGroup', addUserToGroup);
router.post('/removeUserFromGroup', removeUserFromGroup);
router.post('/getGroupChatHistory', getGroupChatHistory);

router.post('/changeGroupName', changeGroupName);
router.post('/changeGroupAvatar', changeGroupAvatar);
router.post('/changeGroupOwner', changeGroupOwner);
router.post('/addGroupDeputy', addGroupDeputy);
router.post('/removeGroupDeputy', removeGroupDeputy);
router.post('/leaveGroup', leaveGroup);
router.post('/disperseGroup', disperseGroup);
router.post('/updateGroupSettings', updateGroupSettings);
router.post('/upgradeGroupToCommunity', upgradeGroupToCommunity);
router.post('/addGroupBlockedMember', addGroupBlockedMember);
router.post('/removeGroupBlockedMember', removeGroupBlockedMember);
router.post('/getGroupBlockedMember', getGroupBlockedMember);
router.post('/getGroupMembersInfo', getGroupMembersInfo);
router.post('/getPendingGroupMembers', getPendingGroupMembers);
router.post('/reviewPendingMemberRequest', reviewPendingMemberRequest);
router.post('/getGroupInviteBoxList', getGroupInviteBoxList);
router.post('/getGroupInviteBoxInfo', getGroupInviteBoxInfo);
router.post('/deleteGroupInviteBox', deleteGroupInviteBox);
router.post('/joinGroupInviteBox', joinGroupInviteBox);
router.post('/enableGroupLink', enableGroupLink);
router.post('/disableGroupLink', disableGroupLink);
router.post('/getGroupLinkInfo', getGroupLinkInfo);
router.post('/getGroupLinkDetail', getGroupLinkDetail);
router.post('/joinGroupLink', joinGroupLink);

export default router;
