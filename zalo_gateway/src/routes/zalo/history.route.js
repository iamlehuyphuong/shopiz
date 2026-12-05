import express from 'express';
import { historyConversations, historyMessages, listAccounts } from '../../api/zalo/controllers/historyController.js';

const router = express.Router();

router.post('/history/conversations', historyConversations);
router.post('/history/messages', historyMessages);
router.get('/accounts', listAccounts);

export default router;
