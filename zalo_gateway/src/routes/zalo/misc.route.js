import express from 'express';
import {
    createPoll,
    addPollOptions,
    lockPoll,
    votePoll,
    getPollDetail,
    createNote,
    editNote,
    createReminder,
    editReminder,
    removeReminder,
    getReminder,
    getListReminder,
    deleteChat,
    setPinnedConversations,
    setHiddenConversations,
    getMute,
    setMute,
    addUnreadMark,
    removeUnreadMark,
    getSettings,
    updateSettings,
    getStickers,
    getStickersDetail,
    getLabels,
    updateLabels
} from '../../api/zalo/controllers/miscController.js';

const router = express.Router();

// Khảo sát (Poll)
router.post('/createPoll', createPoll);
router.post('/addPollOptions', addPollOptions);
router.post('/lockPoll', lockPoll);
router.post('/votePoll', votePoll);
router.post('/getPollDetail', getPollDetail);

// Ghi chú & Nhắc hẹn (Note & Reminder)
router.post('/createNote', createNote);
router.post('/editNote', editNote);
router.post('/createReminder', createReminder);
router.post('/editReminder', editReminder);
router.post('/removeReminder', removeReminder);
router.post('/getReminder', getReminder);
router.post('/getListReminder', getListReminder);

// Hội thoại (Chat)
router.post('/deleteChat', deleteChat);
router.post('/setPinnedConversations', setPinnedConversations);
router.post('/setHiddenConversations', setHiddenConversations);

// Cài đặt & Tiện ích khác
router.post('/getMute', getMute);
router.post('/setMute', setMute);
router.post('/addUnreadMark', addUnreadMark);
router.post('/removeUnreadMark', removeUnreadMark);
router.post('/getSettings', getSettings);
router.post('/updateSettings', updateSettings);
router.post('/getStickers', getStickers);
router.post('/getStickersDetail', getStickersDetail);

// Quản lý nhãn (Labels)
router.post('/getLabels', getLabels);
router.post('/updateLabels', updateLabels);

export default router;
