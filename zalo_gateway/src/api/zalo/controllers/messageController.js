import { ThreadType } from 'zca-js';
import { getAccount, accountNotConnected } from '../accountState.js';
import { saveImage, removeImage, saveFile, checkPublicUrl } from '../../../utils/helpers.js';

export async function sendMessage(req, res) {
    try {
        const { message, threadId, type, ownId, quoteMessage, mentions } = req.body;
        if (!message || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const msgType = type || ThreadType.User;
        const content = { msg: message, quote: quoteMessage || null };
        // @nhắc tên trong nhóm: [{ uid, pos, len }], vị trí tính theo ký tự của message.
        if (Array.isArray(mentions) && mentions.length > 0 && Number(msgType) === ThreadType.Group) {
            content.mentions = mentions
                .filter(m => m && m.uid && Number.isInteger(Number(m.pos)) && Number(m.len) > 0)
                .map(m => ({ uid: String(m.uid), pos: Number(m.pos), len: Number(m.len) }));
        }
        const result = await account.api.sendMessage(content, threadId, msgType);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function sendFile(req, res) {
    let filePath = null;
    try {
        // fileName: tên người nhận thấy (mặc định là tên trong đường dẫn URL).
        const { threadId, type, ownId, filePath: fileUrl, fileName } = req.body;
        if ( !fileUrl || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const msgType = type || ThreadType.User;

        filePath = await saveFile(fileUrl, fileName);
        if (!filePath) return res.status(500).json({ success: false, error: 'Failed to save file' });

        const result = await account.api.sendMessage(
            {
                msg: "",
                attachments: [filePath]
            },
            threadId,
            msgType
        );

        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    } finally {
        if (filePath) removeImage(filePath); // removeImage also deletes files
    }
}

export async function undoMessage(req, res) {
    try {
        const { msgId, cliMsgId, threadId, type, ownId } = req.body;
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        const result = await account.api.undo({msgId: msgId, cliMsgIdUndo: cliMsgId}, threadId, type);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

// Hàm gửi một hình ảnh
export async function sendImage(req, res) {
    let imagePath = null;
    try {
        const { imagePath: imageUrl, threadId, type, ownId } = req.body;
        if (!imageUrl || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ: imagePath, threadId và ownId là bắt buộc' });
        }

        imagePath = await saveImage(imageUrl);
        if (!imagePath) return res.status(500).json({ success: false, error: 'Failed to save image' });

        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);

        const msgType = type !== undefined ? type : ThreadType.User;

        const result = await account.api.sendMessage(
            {
                msg: "",
                attachments: [imagePath]
            },
            threadId,
            msgType
        ).catch(console.error);

        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    } finally {
        if (imagePath) removeImage(imagePath);
    }
}

// Hàm gửi nhiều hình ảnh
export async function sendImages(req, res) {
    const imagePaths = [];
    try {
        const { imagePaths: imageUrls, threadId, type, ownId } = req.body;
        if (!imageUrls || !threadId || !ownId || !Array.isArray(imageUrls) || imageUrls.length === 0) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ: imagePaths phải là mảng không rỗng, threadId và ownId là bắt buộc' });
        }

        for (const imageUrl of imageUrls) {
            const imagePath = await saveImage(imageUrl);
            if (!imagePath) {
                return res.status(500).json({ success: false, error: 'Failed to save one or more images' });
            }
            imagePaths.push(imagePath);
        }

        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);

        const msgType = type !== undefined ? type : ThreadType.User;

        const result = await account.api.sendMessage(
            {
                msg: "",
                attachments: imagePaths
            },
            threadId,
            msgType
        ).catch(console.error);

        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    } finally {
        for (const p of imagePaths) {
            removeImage(p);
        }
    }
}

export async function forwardMessage(req, res) {
    try {
        const { message, threadIds, type, ownId, ttl, reference } = req.body;
        if (!message || !threadIds || !ownId || !Array.isArray(threadIds)) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ: message, threadIds (array), ownId là bắt buộc' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const msgType = type || ThreadType.User;
        const payload = { message, ttl, reference };
        const result = await account.api.forwardMessage(payload, threadIds, msgType);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function deleteMessage(req, res) {
    try {
        const { cliMsgId, msgId, uidFrom, threadId, type, ownId, onlyMe } = req.body;
        if (!cliMsgId || !msgId || !uidFrom || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const dest = {
            data: { cliMsgId, msgId, uidFrom },
            threadId,
            type: type || ThreadType.User
        };
        const result = await account.api.deleteMessage(dest, onlyMe);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function addReaction(req, res) {
    try {
        // icon "" gỡ reaction đã thả (zca-js gửi rType -1).
        const { icon, msgId, cliMsgId, threadId, type, ownId } = req.body;
        if (typeof icon !== 'string' || !msgId || !cliMsgId || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const dest = {
            data: { msgId, cliMsgId },
            threadId,
            type: type || ThreadType.User
        };
        const result = await account.api.addReaction(icon, dest);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function sendSticker(req, res) {
    try {
        const { stickerId, cateId, stickerType, threadId, type, ownId } = req.body;
        if (!stickerId || !threadId || !ownId) {
            return res.status(400).json({ error: 'Thiếu dữ liệu bắt buộc (cần stickerId, threadId, ownId)' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        let sId = Number(stickerId);
        let finalCateId = cateId !== undefined ? Number(cateId) : undefined;
        let finalType = stickerType !== undefined ? Number(stickerType) : undefined;

        if (finalCateId === undefined || finalType === undefined || isNaN(finalCateId) || isNaN(finalType)) {
            const detail = await account.api.getStickersDetail(sId);
            if (detail && detail.length > 0) {
                finalCateId = Number(detail[0].cateId);
                finalType = Number(detail[0].type);
            } else {
                return res.status(400).json({ error: 'Không thể tự động tra cứu Sticker này.' });
            }
        }

        const payload = { id: sId, cateId: finalCateId, type: finalType };
        const result = await account.api.sendSticker(payload, threadId, type || ThreadType.User);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

// sendVoice: Zalo tự tải tin thoại từ voiceUrl (zca-js gửi URL, chỉ HEAD để lấy kích thước), nên
// URL phải công khai; không tải về máy chủ này.
export async function sendVoice(req, res) {
    try {
        const { voiceUrl, ttl, threadId, type, ownId } = req.body;
        if (!voiceUrl || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        let url;
        try {
            url = await checkPublicUrl(voiceUrl);
        } catch (error) {
            return res.status(400).json({ success: false, error: error.message });
        }
        const result = await account.api.sendVoice({ voiceUrl: url, ttl }, threadId, type || ThreadType.User);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function sendVideo(req, res) {
    let filePath = null;
    let thumbPath = null;
    try {
        const { videoUrl, thumbnailUrl, duration, width, height, msg, ttl, threadId, type, ownId } = req.body;
        if (!videoUrl || !thumbnailUrl || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        filePath = await saveFile(videoUrl);
        thumbPath = await saveFile(thumbnailUrl);
        if (!filePath || !thumbPath) return res.status(500).json({ success: false, error: 'Failed to save video/thumbnail' });

        const options = { videoUrl: filePath, thumbnailUrl: thumbPath, duration, width, height, msg, ttl };
        const result = await account.api.sendVideo(options, threadId, type || ThreadType.User);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    } finally {
        if (filePath) removeImage(filePath);
        if (thumbPath) removeImage(thumbPath);
    }
}

export async function sendCard(req, res) {
    try {
        const { userId, phoneNumber, ttl, threadId, type, ownId } = req.body;
        if (!userId || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const options = { userId, phoneNumber, ttl };
        const result = await account.api.sendCard(options, threadId, type || ThreadType.User);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function sendBankCard(req, res) {
    try {
        const { binBank, numAccBank, nameAccBank, threadId, type, ownId } = req.body;
        if (!binBank || !numAccBank || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const payload = { binBank, numAccBank, nameAccBank };
        const result = await account.api.sendBankCard(payload, threadId, type || ThreadType.User);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function sendLink(req, res) {
    try {
        const { link, msg, ttl, threadId, type, ownId } = req.body;
        if (!link || !threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const options = { link, msg, ttl };
        const result = await account.api.sendLink(options, threadId, type || ThreadType.User);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function sendSeenEvent(req, res) {
    try {
        const { messages, type, ownId } = req.body;
        if (!messages || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.sendSeenEvent(messages, type || ThreadType.User);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function sendTypingEvent(req, res) {
    try {
        const { threadId, type, destType, ownId } = req.body;
        if (!threadId || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.sendTypingEvent(threadId, type || ThreadType.User, destType);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}

export async function sendDeliveredEvent(req, res) {
    try {
        const { isSeen, messages, type, ownId } = req.body;
        if (!messages || !ownId) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        const account = getAccount(ownId);
        if (!account) return accountNotConnected(res);
        
        const result = await account.api.sendDeliveredEvent(isSeen || false, messages, type || ThreadType.User);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}
