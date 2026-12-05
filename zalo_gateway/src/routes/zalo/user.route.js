import express from 'express';
import {
    findUser,
    getUserInfo,
    blockUser,
    unblockUser,
    updateProfile,
    updateProfileBio,
    changeAccountAvatar,
    getMultiUsersByPhones,
    findUserByUsername,
    fetchAccountInfo
} from '../../api/zalo/controllers/userController.js';

const router = express.Router();

router.post('/findUser', findUser);
router.post('/getUserInfo', getUserInfo);

router.post('/blockUser', blockUser);
router.post('/unblockUser', unblockUser);
router.post('/updateProfile', updateProfile);
router.post('/updateProfileBio', updateProfileBio);
router.post('/changeAccountAvatar', changeAccountAvatar);
router.post('/getMultiUsersByPhones', getMultiUsersByPhones);
router.post('/findUserByUsername', findUserByUsername);
router.post('/fetchAccountInfo', fetchAccountInfo);

export default router;
