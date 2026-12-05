// app.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// .env cạnh package.json (dev); trong container biến môi trường đến từ compose. Nạp trước khi
// import các module đọc process.env lúc khởi tạo.
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const { default: databaseService } = await import('./services/databaseService.js');
const { default: apiRoutes } = await import('./routes/api.js');
const { zaloAccounts, loginZaloAccount } = await import('./api/zalo/zalo.js');

const app = express();
app.use(express.json({ limit: '2mb' }));

app.get('/healthz', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime(), accounts: zaloAccounts.length });
});

app.use('/api', apiRoutes);

// Đăng nhập lại các phiên đã lưu, tối đa RELOGIN_CONCURRENCY tài khoản cùng lúc (mỗi lượt có thể
// chờ tới 30s khi proxy chết).
const RELOGIN_CONCURRENCY = 3;

async function reloginSavedSessions() {
    const queue = databaseService.getAllSessions();
    if (queue.length === 0) {
        console.log('Không có phiên đăng nhập Zalo nào được lưu.');
        return;
    }
    console.log(`Tìm thấy ${queue.length} phiên đăng nhập. Đang kết nối lại...`);
    const worker = async () => {
        while (queue.length > 0) {
            const sessionData = queue.shift();
            try {
                await loginZaloAccount(sessionData.proxy, sessionData);
                console.log(`Đã đăng nhập lại tài khoản ${sessionData.ownId}.`);
            } catch (error) {
                console.error(`Lỗi khi đăng nhập lại tài khoản ${sessionData.ownId}:`, error.message);
            }
        }
    };
    await Promise.all(Array.from({ length: RELOGIN_CONCURRENCY }, worker));
}

reloginSavedSessions().catch((error) => console.error('Lỗi khi đăng nhập lại các phiên đã lưu:', error));

export default app;
