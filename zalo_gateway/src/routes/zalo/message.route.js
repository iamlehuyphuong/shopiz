import express from 'express';
import {
    sendMessage,
    sendFile,
    undoMessage,
    sendImage,
    sendImages,
    forwardMessage,
    deleteMessage,
    addReaction,
    sendSticker,
    sendVoice,
    sendVideo,
    sendCard,
    sendBankCard,
    sendLink,
    sendSeenEvent,
    sendTypingEvent,
    sendDeliveredEvent
} from '../../api/zalo/controllers/messageController.js';

const router = express.Router();

router.post('/sendMessage', sendMessage);
router.post('/sendmessage', sendMessage); // backward compatibility
router.post('/sendFile', sendFile);
router.post('/undoMessage', undoMessage);
router.post('/sendImage', sendImage);
router.post('/sendImages', sendImages);

router.post('/forwardMessage', forwardMessage);
router.post('/deleteMessage', deleteMessage);
router.post('/addReaction', addReaction);
router.post('/sendSticker', sendSticker);
router.post('/sendVoice', sendVoice);
router.post('/sendVideo', sendVideo);
router.post('/sendCard', sendCard);
router.post('/sendBankCard', sendBankCard);
router.post('/sendLink', sendLink);
router.post('/sendSeenEvent', sendSeenEvent);
router.post('/sendTypingEvent', sendTypingEvent);
router.post('/sendDeliveredEvent', sendDeliveredEvent);

export default router;
