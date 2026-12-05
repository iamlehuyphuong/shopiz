import databaseService from '../../../services/databaseService.js';
import { zaloAccounts } from '../accountState.js';

// Lịch sử từ bộ đệm (history_messages): tin offline Zalo trả khi listener nối và tin nhận trực
// tiếp, giữ HISTORY_RETENTION_DAYS ngày. Zalo Web không có lịch sử 1-1 lâu hơn hàng đợi offline,
// nên đây là tất cả những gì server biết. Tin trả về đúng payload webhook "message".

const MAX_LIMIT = 200;

function limitOf(v, def) {
    const n = parseInt(v, 10);
    if (!Number.isFinite(n) || n <= 0) return def;
    return Math.min(n, MAX_LIMIT);
}

function beforeOf(v) {
    if (v === undefined || v === null || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : null;
}

// Đoạn xem trước của tin cuối: chữ, hoặc tiêu đề của tin có tệp.
function previewOf(body) {
    try {
        const m = JSON.parse(body);
        const c = m?.data?.content;
        if (typeof c === 'string') return c.slice(0, 200);
        if (c && typeof c === 'object') return String(c.title || c.description || '').slice(0, 200);
    } catch { /* bỏ qua */ }
    return '';
}

function senderOf(body) {
    try {
        const m = JSON.parse(body);
        return { uidFrom: String(m?.data?.uidFrom || ''), dName: String(m?.data?.dName || '') };
    } catch {
        return { uidFrom: '', dName: '' };
    }
}

// POST /api/history/conversations { ownId, before?, limit? }
export function historyConversations(req, res) {
    try {
        const { ownId } = req.body;
        if (!ownId) return res.status(400).json({ success: false, error: 'ownId là bắt buộc' });
        const limit = limitOf(req.body.limit, 50);
        const rows = databaseService.historyConversations(String(ownId), beforeOf(req.body.before), limit);
        const conversations = rows.map(r => {
            const s = senderOf(r.body);
            return {
                threadId: r.threadId, type: r.type, lastTs: r.lastTs, lastMsgId: r.lastMsgId,
                lastFromSelf: !!r.lastFromSelf, lastSenderId: s.uidFrom, lastSenderName: s.dName, preview: previewOf(r.body)
            };
        });
        const next = rows.length === limit ? String(rows[rows.length - 1].lastTs) : '';
        res.json({ success: true, data: { conversations, next } });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

// POST /api/history/messages { ownId, threadId, before?, limit? }
export function historyMessages(req, res) {
    try {
        const { ownId, threadId } = req.body;
        if (!ownId || !threadId) return res.status(400).json({ success: false, error: 'ownId và threadId là bắt buộc' });
        const limit = limitOf(req.body.limit, 50);
        const rows = databaseService.historyMessages(String(ownId), String(threadId), beforeOf(req.body.before), limit);
        const messages = [];
        for (const r of rows) {
            try { messages.push(JSON.parse(r.body)); } catch { /* bỏ dòng hỏng */ }
        }
        const next = rows.length === limit ? String(rows[rows.length - 1].ts) : '';
        res.json({ success: true, data: { messages, next } });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

// GET /api/accounts: các tài khoản đang đăng nhập trên server và listener của chúng.
export function listAccounts(req, res) {
    const data = zaloAccounts.map(a => ({
        ownId: a.ownId, displayName: a.displayName || '', phoneNumber: a.phoneNumber || '',
        proxy: a.proxy ? String(a.proxy).replace(/\/\/[^@/]*@/, '//***@') : null,
        listening: !!a.api?.listener?.ws
    }));
    res.json({ success: true, data });
}

// startHistoryPurge xoá tin quá hạn mỗi giờ.
export function startHistoryPurge() {
    const days = Number(process.env.HISTORY_RETENTION_DAYS) || 14;
    const purge = () => {
        try {
            const n = databaseService.purgeHistory(Date.now() - days * 86400e3);
            if (n > 0) console.log(`[History] Đã xoá ${n} tin quá ${days} ngày`);
        } catch (error) {
            console.error('[History] Lỗi khi xoá tin quá hạn:', error.message);
        }
    };
    purge();
    const timer = setInterval(purge, 3600e3);
    timer.unref();
    return timer;
}
