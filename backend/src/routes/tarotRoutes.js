const express = require('express');
const router = express.Router();
const tarotController = require('../controllers/tarotController');
const authMiddleware = require('../middleware/authMiddleware');

// 塔罗牌卡片相关路由
router.get('/cards', tarotController.getAllTarotCards);
router.get('/cards/:id', tarotController.getTarotCardById);

// 抽牌相关路由
router.post('/draw/single', tarotController.drawSingleCard);
router.post('/draw/three', tarotController.drawThreeCards);

// 抽牌记录相关路由
router.get('/readings/:id', tarotController.getReadingById);
router.post('/readings/save', authMiddleware, tarotController.saveReading);
router.get('/readings/user', authMiddleware, tarotController.getUserSavedReadings);

module.exports = router;