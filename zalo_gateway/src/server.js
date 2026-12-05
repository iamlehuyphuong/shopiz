// server.js
import app from './app.js';
import { startWebhookRetryWorker } from './utils/helpers.js';
import { startHistoryPurge } from './api/zalo/controllers/historyController.js';

const PORT = process.env.PORT || 3001;

// Gửi lại các webhook lỗi (hàng đợi trong SQLite)
startWebhookRetryWorker();
startHistoryPurge();

const server = app.listen(PORT, () => {
    console.log(`Zalo gateway đang chạy tại http://localhost:${PORT}`);
});

const shutdown = (signal) => {
    console.log(`${signal} received. Shutting down gracefully...`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10000).unref();
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
