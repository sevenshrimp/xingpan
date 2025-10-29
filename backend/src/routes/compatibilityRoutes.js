const express = require('express');
const router = express.Router();
const compatibilityController = require('../controllers/compatibilityController');
const authMiddleware = require('../middleware/authMiddleware');

// 星座配对相关路由
router.get('/constellations/:constellation1Id/:constellation2Id', compatibilityController.getConstellationCompatibility);
router.get('/overview/:constellationId', compatibilityController.getCompatibilityOverview);

// 基于出生日期的配对
router.post('/birthdates', compatibilityController.getCompatibilityByBirthdates);

// 配对历史和保存相关路由（需要登录）
router.get('/history', authMiddleware, compatibilityController.getCompatibilityHistory);
router.post('/save', authMiddleware, compatibilityController.saveCompatibilityAnalysis);

module.exports = router;