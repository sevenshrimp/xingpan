const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const { 
  getUserProfile, 
  updateUserProfile, 
  changePassword, 
  updateAvatar,
  getUserFavoriteConstellations,
  addConstellationToFavorites,
  removeConstellationFromFavorites
} = require('../controllers/userController');
const { validateUserUpdate, validatePasswordChange, validateAvatarUpdate } = require('../middleware/validationMiddleware');

/**
 * 用户相关路由
 * 所有路由都需要认证
 */

// 获取用户个人信息
router.get('/profile', authMiddleware, getUserProfile);

// 更新用户个人信息
router.put('/profile', authMiddleware, validateUserUpdate, updateUserProfile);

// 修改密码
router.put('/change-password', authMiddleware, validatePasswordChange, changePassword);

// 更新头像
router.put('/avatar', authMiddleware, validateAvatarUpdate, updateAvatar);

// 获取用户收藏的星座列表
router.get('/favorites', authMiddleware, getUserFavoriteConstellations);

// 添加星座到收藏
router.post('/favorites', authMiddleware, addConstellationToFavorites);

// 从收藏中移除星座
router.delete('/favorites/:constellationId', authMiddleware, removeConstellationFromFavorites);

module.exports = router;