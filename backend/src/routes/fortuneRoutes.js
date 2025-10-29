const express = require('express');
const router = express.Router();
const fortuneController = require('../controllers/fortuneController');
const { protect, authorize } = require('../middlewares/auth');
const { validateCreateFortune, validateUpdateFortune } = require('../middlewares/validators/fortuneValidator');

/**
 * 公开路由
 */

// 获取指定星座的最新每日运势
router.get('/constellation/:constellationId/daily', fortuneController.getDailyFortune);

// 获取指定星座的最新每周运势
router.get('/constellation/:constellationId/weekly', fortuneController.getWeeklyFortune);

// 获取指定星座的最新每月运势
router.get('/constellation/:constellationId/monthly', fortuneController.getMonthlyFortune);

// 获取指定星座的所有类型运势
router.get('/constellation/:constellationId', fortuneController.getConstellationFortunes);

// 获取所有星座的当日运势排行
router.get('/today', fortuneController.getTodaysFortunes);

// 根据日期获取指定星座的每日运势历史
router.get('/constellation/:constellationId/history', fortuneController.getDailyFortuneHistory);

// 获取运势统计数据
router.get('/stats', fortuneController.getFortuneStats);

/**
 * 需要认证的路由
 */
router.use(protect);

// 批量获取多个星座的最新运势
router.post('/batch', fortuneController.batchGetFortunes);

/**
 * 管理员路由
 */
router.use(authorize('admin'));

// 创建新的运势数据
router.post('/constellation/:constellationId', validateCreateFortune, fortuneController.createFortune);

// 更新运势数据
router.put('/:fortuneId', validateUpdateFortune, fortuneController.updateFortune);

// 删除运势数据
router.delete('/:fortuneId', fortuneController.deleteFortune);

module.exports = router;