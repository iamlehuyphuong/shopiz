import express from 'express';
import {
    sendFriendRequest,
    getAllFriends,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
    undoFriendRequest,
    getFriendRequestStatus,
    getSentFriendRequest,
    getFriendOnlines,
    changeFriendAlias,
    removeFriendAlias,
    getFriendRecommendations
} from '../../api/zalo/controllers/friendController.js';

const router = express.Router();

router.post('/sendFriendRequest', sendFriendRequest);
router.post('/getAllFriends', getAllFriends);
router.post('/getallfriends', getAllFriends); // backward compatibility

router.post('/acceptFriendRequest', acceptFriendRequest);
router.post('/rejectFriendRequest', rejectFriendRequest);
router.post('/removeFriend', removeFriend);
router.post('/undoFriendRequest', undoFriendRequest);
router.post('/getFriendRequestStatus', getFriendRequestStatus);
router.post('/getSentFriendRequest', getSentFriendRequest);
router.post('/getFriendOnlines', getFriendOnlines);
router.post('/changeFriendAlias', changeFriendAlias);
router.post('/removeFriendAlias', removeFriendAlias);
router.post('/getFriendRecommendations', getFriendRecommendations);

export default router;
