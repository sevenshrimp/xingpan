const express = require('express');
const router = express.Router();
const { 
  getAllConstellations,
  getConstellationById,
  getConstellationByName,
  getConstellationByDate,
  getConstellationsByElement,
  getConstellationsByModality,
  getBestMatches,
  getWorstMatches,
  getConstellationStats,
  getConstellationSummaries,
  getAdjacentConstellations,
  searchConstellations
} = require('../controllers/constellationController');
const { protect } = require('../middleware/authMiddleware');

/**
 * 星座相关路由
 */

// 获取所有星座列表
router.get('/', getAllConstellations);

// 搜索星座
router.get('/search', searchConstellations);

// 根据出生日期获取星座
router.get('/date', getConstellationByDate);

// 获取星座统计信息
router.get('/stats', getConstellationStats);

// 获取星座简短信息列表
router.get('/summaries', getConstellationSummaries);

// 根据元素获取星座
router.get('/element/:element', getConstellationsByElement);

// 根据模式获取星座
router.get('/modality/:modality', getConstellationsByModality);

// 根据ID获取星座详情
router.get('/:id', getConstellationById);

// 根据名称获取星座详情
router.get('/name/:name', getConstellationByName);

// 获取星座的最佳配对
router.get('/:id/best-matches', getBestMatches);

// 获取星座的最差配对
router.get('/:id/worst-matches', getWorstMatches);

// 获取相邻星座
router.get('/:id/adjacent', getAdjacentConstellations);

module.exports = router;