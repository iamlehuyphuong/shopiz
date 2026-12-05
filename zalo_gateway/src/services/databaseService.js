import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Thư mục dữ liệu: DATA_DIR, mặc định zalo_gateway/data (container: /app/data)
export const DATA_DIR = process.env.DATA_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'database.sqlite');
const db = new Database(DB_PATH);

// Create tables if they don't exist
db.pragma('journal_mode = WAL'); // Enable Write-Ahead Logging for better concurrency

db.exec(`
    CREATE TABLE IF NOT EXISTS accounts (
        ownId TEXT PRIMARY KEY,
        phoneNumber TEXT,
        displayName TEXT,
        avatar TEXT,
        proxy TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
        ownId TEXT PRIMARY KEY,
        imei TEXT,
        cookie TEXT,
        userAgent TEXT,
        proxy TEXT,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (ownId) REFERENCES accounts (ownId)
    );

    CREATE TABLE IF NOT EXISTS webhooks (
        ownId TEXT PRIMARY KEY,
        webhookUrl TEXT,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (ownId) REFERENCES accounts (ownId)
    );

    -- Webhook gửi hỏng (hệ thống nhận đang tắt, lỗi mạng) chờ gửi lại; thời gian tính bằng ms.
    CREATE TABLE IF NOT EXISTS webhook_queue (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ownId TEXT,
        url TEXT NOT NULL,
        body TEXT NOT NULL,
        attempts INTEGER NOT NULL DEFAULT 1,
        nextAt INTEGER NOT NULL,
        lastError TEXT,
        createdAt INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS webhook_queue_next ON webhook_queue (nextAt);

    -- Tin nhắn đệm cho hệ thống tích hợp đọc lại lịch sử: tin offline Zalo trả khi listener nối
    -- (old_messages) và tin nhận trực tiếp. body là đúng payload webhook của tin (không có
    -- _accountId). Giữ HISTORY_RETENTION_DAYS ngày (mặc định 14).
    CREATE TABLE IF NOT EXISTS history_messages (
        ownId TEXT NOT NULL,
        msgId TEXT NOT NULL,
        threadId TEXT NOT NULL,
        type INTEGER NOT NULL,
        ts INTEGER NOT NULL,
        isSelf INTEGER NOT NULL DEFAULT 0,
        body TEXT NOT NULL,
        createdAt INTEGER NOT NULL,
        PRIMARY KEY (ownId, msgId)
    );
    CREATE INDEX IF NOT EXISTS history_messages_thread ON history_messages (ownId, threadId, ts);
    CREATE INDEX IF NOT EXISTS history_messages_created ON history_messages (createdAt);
`);

// Try to add webhookUrl if it doesn't exist
try {
    db.prepare('ALTER TABLE webhooks ADD COLUMN webhookUrl TEXT').run();
} catch (e) {
    // Column probably already exists
}

// Try to drop old columns if they exist
try {
    db.prepare('ALTER TABLE webhooks DROP COLUMN messageWebhookUrl').run();
} catch (e) {}

try {
    db.prepare('ALTER TABLE webhooks DROP COLUMN groupEventWebhookUrl').run();
} catch (e) {}

try {
    db.prepare('ALTER TABLE webhooks DROP COLUMN reactionWebhookUrl').run();
} catch (e) {}

// ---------------------------
// Account and Session Methods
// ---------------------------

export function saveSession(ownId, sessionData, accountData = {}) {
    const insertAccountStmt = db.prepare(`
        INSERT INTO accounts (ownId, phoneNumber, displayName, avatar, proxy)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(ownId) DO UPDATE SET
            phoneNumber = excluded.phoneNumber,
            displayName = excluded.displayName,
            avatar = excluded.avatar,
            proxy = excluded.proxy
    `);

    const insertSessionStmt = db.prepare(`
        INSERT INTO sessions (ownId, imei, cookie, userAgent, proxy, updatedAt)
        VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
        ON CONFLICT(ownId) DO UPDATE SET
            imei = excluded.imei,
            cookie = excluded.cookie,
            userAgent = excluded.userAgent,
            proxy = excluded.proxy,
            updatedAt = CURRENT_TIMESTAMP
    `);

    db.transaction(() => {
        // Only update account fields if they are provided
        if (Object.keys(accountData).length > 0 || sessionData.proxy) {
            // Read existing to merge if necessary, or just rely on UPSERT
            insertAccountStmt.run(
                ownId,
                accountData.phoneNumber || null,
                accountData.displayName || null,
                accountData.avatar || null,
                sessionData.proxy || null
            );
        } else {
            // Ensure account exists
            db.prepare(`INSERT OR IGNORE INTO accounts (ownId) VALUES (?)`).run(ownId);
        }

        insertSessionStmt.run(
            ownId,
            sessionData.imei || "",
            typeof sessionData.cookie === 'string' ? sessionData.cookie : JSON.stringify(sessionData.cookie),
            sessionData.userAgent || "",
            sessionData.proxy || ""
        );
    })();
}

export function getAllSessions() {
    const stmt = db.prepare(`SELECT * FROM sessions`);
    return stmt.all().map(row => {
        // parse cookie string back to whatever format Zalo SDK expects
        let parsedCookie;
        try {
            parsedCookie = JSON.parse(row.cookie);
        } catch (e) {
            parsedCookie = row.cookie;
        }
        return {
            ownId: row.ownId,
            imei: row.imei,
            cookie: parsedCookie,
            userAgent: row.userAgent,
            proxy: row.proxy
        };
    });
}

export function getSession(ownId) {
    const stmt = db.prepare(`SELECT * FROM sessions WHERE ownId = ?`);
    const row = stmt.get(ownId);
    if (!row) return null;

    let parsedCookie;
    try {
        parsedCookie = JSON.parse(row.cookie);
    } catch (e) {
        parsedCookie = row.cookie;
    }
    return {
        ownId: row.ownId,
        imei: row.imei,
        cookie: parsedCookie,
        userAgent: row.userAgent,
        proxy: row.proxy
    };
}

export function getAllAccounts() {
    const stmt = db.prepare(`SELECT * FROM accounts`);
    return stmt.all();
}

export function removeSession(ownId) {
    db.prepare(`DELETE FROM sessions WHERE ownId = ?`).run(ownId);
}

// ---------------------------
// Webhook Methods
// ---------------------------

export function getWebhookConfig(ownId, key) {
    const stmt = db.prepare(`SELECT * FROM webhooks WHERE ownId = ?`);
    const row = stmt.get(ownId);
    return row ? (row[key] || "") : null;
}

export function getAllAccountWebhooks() {
    const stmt = db.prepare(`SELECT * FROM webhooks`);
    const rows = stmt.all();
    const result = {};
    for (const row of rows) {
        result[row.ownId] = {
            webhookUrl: row.webhookUrl || ""
        };
    }
    return result;
}

export function setWebhookConfig(ownId, key, url) {
    db.transaction(() => {
        // Ensure account exists
        db.prepare(`INSERT OR IGNORE INTO accounts (ownId) VALUES (?)`).run(ownId);

        // Check if webhook row exists
        const exists = db.prepare(`SELECT 1 FROM webhooks WHERE ownId = ?`).get(ownId);
        
        if (exists) {
            // Dynamic column update
            const validKeys = ['webhookUrl'];
            if (validKeys.includes(key)) {
                db.prepare(`UPDATE webhooks SET ${key} = ?, updatedAt = CURRENT_TIMESTAMP WHERE ownId = ?`).run(url, ownId);
            }
        } else {
            const insertStmt = db.prepare(`
                INSERT INTO webhooks (ownId, webhookUrl)
                VALUES (?, ?)
            `);
            const webUrl = key === 'webhookUrl' ? url : "";
            insertStmt.run(ownId, webUrl);
        }
    })();
    return true;
}

export function removeWebhookConfig(ownId) {
    db.prepare(`DELETE FROM webhooks WHERE ownId = ?`).run(ownId);
    return true;
}

// ---------------------------
// Webhook retry queue
// ---------------------------

export function enqueueWebhook(ownId, url, body, attempts, nextAt, lastError) {
    db.prepare(`INSERT INTO webhook_queue (ownId, url, body, attempts, nextAt, lastError, createdAt)
        VALUES (?, ?, ?, ?, ?, ?, ?)`).run(ownId || null, url, body, attempts, nextAt, lastError || null, Date.now());
}

export function dueWebhooks(now, limit = 50) {
    return db.prepare(`SELECT * FROM webhook_queue WHERE nextAt <= ? ORDER BY nextAt, id LIMIT ?`).all(now, limit);
}

export function rescheduleWebhook(id, attempts, nextAt, lastError) {
    db.prepare(`UPDATE webhook_queue SET attempts = ?, nextAt = ?, lastError = ? WHERE id = ?`).run(attempts, nextAt, lastError || null, id);
}

export function deleteQueuedWebhook(id) {
    db.prepare(`DELETE FROM webhook_queue WHERE id = ?`).run(id);
}

// ---------------------------
// History buffer
// ---------------------------

// saveHistoryMessages lưu các tin (payload webhook) vào bộ đệm; tin đã có thì bỏ qua.
export function saveHistoryMessages(ownId, items) {
    if (!ownId || !Array.isArray(items) || items.length === 0) return 0;
    const stmt = db.prepare(`INSERT OR IGNORE INTO history_messages (ownId, msgId, threadId, type, ts, isSelf, body, createdAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
    let saved = 0;
    const now = Date.now();
    db.transaction(() => {
        for (const it of items) {
            if (!it || !it.msgId || !it.threadId) continue;
            saved += stmt.run(ownId, String(it.msgId), String(it.threadId), it.type ? 1 : 0, Number(it.ts) || now,
                it.isSelf ? 1 : 0, it.body, now).changes;
        }
    })();
    return saved;
}

// historyConversations: các hội thoại có tin trong bộ đệm, mới nhất trước; before (ms) phân trang.
export function historyConversations(ownId, before, limit) {
    return db.prepare(`SELECT h.threadId, h.type, h.ts AS lastTs, h.msgId AS lastMsgId, h.isSelf AS lastFromSelf, h.body
        FROM history_messages h
        JOIN (SELECT threadId, MAX(ts) AS ts FROM history_messages WHERE ownId = ? GROUP BY threadId) m
            ON m.threadId = h.threadId AND m.ts = h.ts
        WHERE h.ownId = ? AND (? IS NULL OR h.ts < ?)
        GROUP BY h.threadId
        ORDER BY h.ts DESC LIMIT ?`).all(ownId, ownId, before ?? null, before ?? null, limit);
}

// historyMessages: tin của một hội thoại, mới nhất trước; before (ms) phân trang.
export function historyMessages(ownId, threadId, before, limit) {
    return db.prepare(`SELECT msgId, ts, body FROM history_messages
        WHERE ownId = ? AND threadId = ? AND (? IS NULL OR ts < ?)
        ORDER BY ts DESC, msgId DESC LIMIT ?`).all(ownId, String(threadId), before ?? null, before ?? null, limit);
}

export function purgeHistory(olderThanMs) {
    return db.prepare(`DELETE FROM history_messages WHERE createdAt < ?`).run(olderThanMs).changes;
}

// Remove an entire account and its related data
export function removeAccount(ownId) {
    db.transaction(() => {
        db.prepare(`DELETE FROM history_messages WHERE ownId = ?`).run(ownId);
        db.prepare(`DELETE FROM webhook_queue WHERE ownId = ?`).run(ownId);
        db.prepare(`DELETE FROM webhooks WHERE ownId = ?`).run(ownId);
        db.prepare(`DELETE FROM sessions WHERE ownId = ?`).run(ownId);
        db.prepare(`DELETE FROM accounts WHERE ownId = ?`).run(ownId);
    })();
    return true;
}

export default {
    saveSession,
    getSession,
    getAllSessions,
    getAllAccounts,
    removeSession,
    getWebhookConfig,
    getAllAccountWebhooks,
    setWebhookConfig,
    removeWebhookConfig,
    enqueueWebhook,
    dueWebhooks,
    rescheduleWebhook,
    deleteQueuedWebhook,
    saveHistoryMessages,
    historyConversations,
    historyMessages,
    purgeHistory
};
