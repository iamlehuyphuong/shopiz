import express from 'express';
import { loginZaloAccount } from '../api/zalo/zalo.js';
import { startLoginSession, getLoginSession, markLoginFailed } from '../api/zalo/loginSessions.js';
import messageRoutes from './zalo/message.route.js';
import groupRoutes from './zalo/group.route.js';
import friendRoutes from './zalo/friend.route.js';
import userRoutes from './zalo/user.route.js';
import miscRoutes from './zalo/misc.route.js';
import historyRoutes from './zalo/history.route.js';
import { apiKeyAuth } from '../services/apiKeyAuth.js';
import { apiLimiter } from '../services/rateLimiter.js';
import {
    getWebhookUrl,
    setWebhookUrl,
    removeWebhookConfig,
    getAllWebhookConfigs,
    normalizeWebhookUrl
} from '../services/webhookService.js';
import { proxyService } from '../services/proxyService.js';
import { removeAccount as removeDbAccount } from '../services/databaseService.js';
import { removeAccount as removeZaloAccount } from '../api/zalo/accountState.js';

const router = express.Router();

// Mọi API đều yêu cầu API key (X-API-Key)
router.use(apiKeyAuth);
router.use(apiLimiter);

function isValidUrl(str) {
    if (!str || str.trim() === '') return true; // Cho phép rỗng (để xóa webhook)
    try {
        const url = new URL(str);
        return ['http:', 'https:'].includes(url.protocol);
    } catch {
        return false;
    }
}

// Xóa tài khoản Zalo hoàn toàn: dừng listener, xóa phiên, webhook, bộ đệm lịch sử
router.delete('/account/:ownId', (req, res) => {
    try {
        const { ownId } = req.params;
        removeZaloAccount(ownId);
        if (removeDbAccount(ownId)) {
            res.json({ success: true, message: 'Đã xóa tài khoản Zalo thành công' });
        } else {
            res.status(500).json({ success: false, error: 'Lỗi khi xóa tài khoản Zalo khỏi DB' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.use('/', messageRoutes);
router.use('/', groupRoutes);
router.use('/', friendRoutes);
router.use('/', userRoutes);
router.use('/', miscRoutes);
router.use('/', historyRoutes);

// Tạo mã QR đăng nhập. Trả qrCodeImage và sessionId; trạng thái sau đó hỏi qua
// GET /api/zalo-login/:sessionId.
router.post('/zalo-login', async (req, res) => {
    const { proxy } = req.body;
    const webhook = normalizeWebhookUrl(req.body.webhookUrl);
    if (!webhook.valid) {
        return res.status(400).json({ success: false, error: webhook.error });
    }

    const sessionId = Date.now().toString() + Math.random().toString(36).substring(2, 10);
    startLoginSession(sessionId);
    try {
        console.log('Đang tạo mã QR với proxy:', proxy || 'không có proxy');
        const loginResult = await loginZaloAccount(proxy, null, sessionId, webhook.value);
        if (loginResult?.qrCodeImage) {
            return res.json({
                success: true,
                qrCodeImage: loginResult.qrCodeImage,
                proxyUsed: loginResult.proxy || null,
                sessionId
            });
        }
        markLoginFailed(sessionId, 'Không nhận được dữ liệu hợp lệ từ Zalo');
        return res.status(500).json({ success: false, error: 'Không nhận được dữ liệu hợp lệ từ Zalo' });
    } catch (error) {
        console.error('Lỗi khi tạo mã QR:', error);
        markLoginFailed(sessionId, error.message);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Trạng thái lượt đăng nhập QR: pending | scanned | success (ownId) | error (error)
router.get('/zalo-login/:sessionId', (req, res) => {
    const state = getLoginSession(req.params.sessionId);
    if (!state) {
        return res.status(404).json({ success: false, code: 'NOT_FOUND', error: 'Lượt đăng nhập không tồn tại hoặc đã hết hạn' });
    }
    res.json({ success: true, data: state });
});

// Webhook theo tài khoản

router.get('/account-webhooks', (req, res) => {
    try {
        res.json({ success: true, data: getAllWebhookConfigs() });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.get('/account-webhook/:ownId', (req, res) => {
    try {
        const { ownId } = req.params;
        res.json({ success: true, data: { ownId, webhookUrl: getWebhookUrl('webhookUrl', ownId) } });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/account-webhook', (req, res) => {
    try {
        const { ownId, webhookUrl } = req.body;
        if (!ownId) {
            return res.status(400).json({ success: false, error: 'ownId là bắt buộc' });
        }
        if (webhookUrl !== undefined && !isValidUrl(webhookUrl)) {
            return res.status(400).json({ success: false, error: 'webhookUrl không hợp lệ. Phải là HTTP/HTTPS URL.' });
        }
        if (webhookUrl !== undefined && !setWebhookUrl(ownId, 'webhookUrl', webhookUrl)) {
            return res.status(500).json({ success: false, error: 'Lỗi khi cập nhật webhook URL' });
        }
        res.json({ success: true, message: 'Đã cập nhật webhook URL cho tài khoản' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.delete('/account-webhook/:ownId', (req, res) => {
    try {
        if (removeWebhookConfig(req.params.ownId)) {
            res.json({ success: true, message: 'Đã xóa cấu hình webhook cho tài khoản' });
        } else {
            res.status(500).json({ success: false, error: 'Lỗi khi xóa cấu hình webhook' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Proxy

router.get('/proxy', (req, res) => {
    res.json({ success: true, data: proxyService.getPROXIES() });
});

// Thêm một (proxyUrl) hoặc nhiều (proxyUrls) proxy
router.post('/proxy', (req, res) => {
    const { proxyUrl, proxyUrls, location } = req.body;
    try {
        const urls = Array.isArray(proxyUrls) ? proxyUrls : [proxyUrl];
        const added = urls.filter((url) => url && url.trim()).map((url) => proxyService.addProxy(url.trim(), location));
        if (added.length === 0) {
            return res.status(400).json({ success: false, error: 'Dữ liệu proxyUrl(s) không hợp lệ' });
        }
        res.json({ success: true, count: added.length, proxies: added });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.delete('/proxy/:url', (req, res) => {
    try {
        proxyService.removeProxy(req.params.url);
        res.json({ success: true, message: 'Xóa proxy thành công' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
