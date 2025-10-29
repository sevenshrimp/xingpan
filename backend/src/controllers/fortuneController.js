const { Fortune, FortuneType, FortuneScore } = require('../models/FortuneModel');
const { Constellation } = require('../models/ConstellationModel');
const asyncHandler = require('../middlewares/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');

/**
 * 获取指定星座的最新每日运势
 */
exports.getDailyFortune = asyncHandler(async (req, res, next) => {
  const { constellationId } = req.params;
  
  // 验证星座是否存在
  const constellation = await Constellation.findById(constellationId);
  if (!constellation) {
    return next(new ErrorResponse('星座不存在', 404));
  }
  
  // 获取最新的每日运势
  const fortune = await Fortune.getLatestDailyFortune(constellationId);
  
  if (!fortune) {
    return next(new ErrorResponse('该星座暂无每日运势数据', 404));
  }
  
  // 增加浏览次数
  await fortune.incrementViews();
  
  res.status(200).json({
    success: true,
    data: fortune
  });
});

/**
 * 获取指定星座的最新每周运势
 */
exports.getWeeklyFortune = asyncHandler(async (req, res, next) => {
  const { constellationId } = req.params;
  
  // 验证星座是否存在
  const constellation = await Constellation.findById(constellationId);
  if (!constellation) {
    return next(new ErrorResponse('星座不存在', 404));
  }
  
  // 获取最新的每周运势
  const fortune = await Fortune.getLatestWeeklyFortune(constellationId);
  
  if (!fortune) {
    return next(new ErrorResponse('该星座暂无每周运势数据', 404));
  }
  
  // 增加浏览次数
  await fortune.incrementViews();
  
  res.status(200).json({
    success: true,
    data: fortune
  });
});

/**
 * 获取指定星座的最新每月运势
 */
exports.getMonthlyFortune = asyncHandler(async (req, res, next) => {
  const { constellationId } = req.params;
  
  // 验证星座是否存在
  const constellation = await Constellation.findById(constellationId);
  if (!constellation) {
    return next(new ErrorResponse('星座不存在', 404));
  }
  
  // 获取最新的每月运势
  const fortune = await Fortune.getLatestMonthlyFortune(constellationId);
  
  if (!fortune) {
    return next(new ErrorResponse('该星座暂无每月运势数据', 404));
  }
  
  // 增加浏览次数
  await fortune.incrementViews();
  
  res.status(200).json({
    success: true,
    data: fortune
  });
});

/**
 * 获取指定星座的所有类型运势
 */
exports.getConstellationFortunes = asyncHandler(async (req, res, next) => {
  const { constellationId } = req.params;
  
  // 验证星座是否存在
  const constellation = await Constellation.findById(constellationId);
  if (!constellation) {
    return next(new ErrorResponse('星座不存在', 404));
  }
  
  // 并行获取三种运势
  const [dailyFortune, weeklyFortune, monthlyFortune] = await Promise.all([
    Fortune.getLatestDailyFortune(constellationId),
    Fortune.getLatestWeeklyFortune(constellationId),
    Fortune.getLatestMonthlyFortune(constellationId)
  ]);
  
  res.status(200).json({
    success: true,
    data: {
      daily: dailyFortune,
      weekly: weeklyFortune,
      monthly: monthlyFortune
    }
  });
});

/**
 * 获取所有星座的当日运势排行
 */
exports.getTodaysFortunes = asyncHandler(async (req, res, next) => {
  const fortunes = await Fortune.getTodaysFortunes();
  
  res.status(200).json({
    success: true,
    count: fortunes.length,
    data: fortunes
  });
});

/**
 * 根据日期获取指定星座的每日运势历史
 */
exports.getDailyFortuneHistory = asyncHandler(async (req, res, next) => {
  const { constellationId } = req.params;
  const { startDate, endDate, limit = 30 } = req.query;
  
  // 验证星座是否存在
  const constellation = await Constellation.findById(constellationId);
  if (!constellation) {
    return next(new ErrorResponse('星座不存在', 404));
  }
  
  // 构建查询条件
  const query = {
    constellation: constellationId,
    type: FortuneType.DAILY
  };
  
  // 添加日期范围过滤
  if (startDate) query.date = { ...query.date, $gte: new Date(startDate) };
  if (endDate) query.date = { ...query.date, $lte: new Date(endDate) };
  
  // 执行查询
  const fortunes = await Fortune.find(query)
    .sort({ date: -1 })
    .limit(parseInt(limit))
    .exec();
  
  res.status(200).json({
    success: true,
    count: fortunes.length,
    data: fortunes
  });
});

/**
 * 创建新的运势数据（管理员功能）
 */
exports.createFortune = asyncHandler(async (req, res, next) => {
  const { constellationId } = req.params;
  const fortuneData = req.body;
  
  // 验证星座是否存在
  const constellation = await Constellation.findById(constellationId);
  if (!constellation) {
    return next(new ErrorResponse('星座不存在', 404));
  }
  
  // 验证运势类型
  if (!Object.values(FortuneType).includes(fortuneData.type)) {
    return next(new ErrorResponse('无效的运势类型', 400));
  }
  
  // 检查是否已存在相同日期/周期的运势
  const existingQuery = {
    constellation: constellationId,
    type: fortuneData.type
  };
  
  if (fortuneData.type === FortuneType.DAILY) {
    existingQuery.date = fortuneData.date;
  } else if (fortuneData.type === FortuneType.WEEKLY) {
    existingQuery.week = fortuneData.week;
  } else if (fortuneData.type === FortuneType.MONTHLY) {
    existingQuery.month = fortuneData.month;
  }
  
  const existingFortune = await Fortune.findOne(existingQuery);
  if (existingFortune) {
    return next(new ErrorResponse('该星座在此日期/周期已存在运势数据', 400));
  }
  
  // 创建新运势
  const newFortune = await Fortune.create({
    ...fortuneData,
    constellation: constellationId,
    constellationName: constellation.name
  });
  
  res.status(201).json({
    success: true,
    data: newFortune
  });
});

/**
 * 更新运势数据（管理员功能）
 */
exports.updateFortune = asyncHandler(async (req, res, next) => {
  const { fortuneId } = req.params;
  const updateData = req.body;
  
  // 查找运势
  let fortune = await Fortune.findById(fortuneId);
  if (!fortune) {
    return next(new ErrorResponse('运势数据不存在', 404));
  }
  
  // 更新数据
  fortune = await Fortune.findByIdAndUpdate(
    fortuneId,
    { ...updateData, updatedAt: Date.now() },
    { new: true, runValidators: true }
  );
  
  res.status(200).json({
    success: true,
    data: fortune
  });
});

/**
 * 删除运势数据（管理员功能）
 */
exports.deleteFortune = asyncHandler(async (req, res, next) => {
  const { fortuneId } = req.params;
  
  // 查找并删除运势
  const fortune = await Fortune.findByIdAndDelete(fortuneId);
  if (!fortune) {
    return next(new ErrorResponse('运势数据不存在', 404));
  }
  
  res.status(200).json({
    success: true,
    message: '运势数据已删除'
  });
});

/**
 * 批量获取多个星座的最新运势
 */
exports.batchGetFortunes = asyncHandler(async (req, res, next) => {
  const { constellationIds, fortuneType = FortuneType.DAILY } = req.body;
  
  if (!Array.isArray(constellationIds) || constellationIds.length === 0) {
    return next(new ErrorResponse('请提供有效的星座ID数组', 400));
  }
  
  if (!Object.values(FortuneType).includes(fortuneType)) {
    return next(new ErrorResponse('无效的运势类型', 400));
  }
  
  // 构建查询
  const query = {
    constellation: { $in: constellationIds },
    type: fortuneType
  };
  
  // 根据运势类型排序
  const sortField = fortuneType === FortuneType.DAILY ? 'date' : 
                    fortuneType === FortuneType.WEEKLY ? 'week' : 'month';
  
  // 使用聚合查询获取每个星座的最新运势
  const pipeline = [
    { $match: query },
    { $sort: { [sortField]: -1 } },
    { 
      $group: {
        _id: '$constellation',
        fortune: { $first: '$$ROOT' }
      }
    },
    { $replaceRoot: { newRoot: '$fortune' } },
    { $populate: { path: 'constellation', select: 'name symbol element' } }
  ];
  
  const fortunes = await Fortune.aggregate(pipeline);
  
  res.status(200).json({
    success: true,
    count: fortunes.length,
    data: fortunes
  });
});

/**
 * 获取运势统计数据
 */
exports.getFortuneStats = asyncHandler(async (req, res, next) => {
  const { type } = req.query;
  
  const matchQuery = {};
  if (type && Object.values(FortuneType).includes(type)) {
    matchQuery.type = type;
  }
  
  // 计算平均评分
  const stats = await Fortune.aggregate([
    { $match: matchQuery },
    { $group: {
      _id: '$constellationName',
      avgScore: { $avg: '$details.overall.score' },
      totalViews: { $sum: '$views' },
      count: { $sum: 1 }
    }},
    { $sort: { totalViews: -1 } }
  ]);
  
  res.status(200).json({
    success: true,
    data: stats
  });
});