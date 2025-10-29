const Constellation = require('../models/Constellation');
const { AppError, NotFoundError, ValidationError } = require('../middleware/errorMiddleware');

/**
 * 获取所有星座列表
 */
exports.getAllConstellations = async (req, res, next) => {
  try {
    const { element, modality } = req.query;
    
    // 构建查询条件
    const query = {};
    
    if (element) {
      query.element = element;
    }
    
    if (modality) {
      query.modality = modality;
    }
    
    // 查询星座列表
    const constellations = await Constellation.find(query)
      .select('-__v -createdAt -updatedAt');
    
    res.status(200).json({
      success: true,
      count: constellations.length,
      data: constellations
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 获取单个星座详情
 */
exports.getConstellationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // 查询星座详情
    const constellation = await Constellation.findById(id)
      .select('-__v -createdAt -updatedAt');
    
    if (!constellation) {
      throw new NotFoundError('星座不存在');
    }
    
    // 增加查看次数
    await constellation.incrementViewCount();
    
    res.status(200).json({
      success: true,
      data: constellation
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 根据名称获取星座详情
 */
exports.getConstellationByName = async (req, res, next) => {
  try {
    const { name } = req.params;
    
    // 查询星座详情
    const constellation = await Constellation.findOne({ name })
      .select('-__v -createdAt -updatedAt');
    
    if (!constellation) {
      throw new NotFoundError('星座不存在');
    }
    
    // 增加查看次数
    await constellation.incrementViewCount();
    
    res.status(200).json({
      success: true,
      data: constellation
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 根据出生日期获取星座
 */
exports.getConstellationByDate = async (req, res, next) => {
  try {
    const { month, day } = req.query;
    
    if (!month || !day) {
      throw new ValidationError('请提供有效的月份和日期');
    }
    
    // 验证日期有效性
    const monthNum = parseInt(month);
    const dayNum = parseInt(day);
    
    if (monthNum < 1 || monthNum > 12 || dayNum < 1 || dayNum > 31) {
      throw new ValidationError('无效的月份或日期');
    }
    
    // 构建日期对象
    const date = new Date();
    date.setMonth(monthNum - 1); // JavaScript月份从0开始
    date.setDate(dayNum);
    
    // 根据日期查询星座
    const constellation = await Constellation.findConstellationByDate(date);
    
    if (!constellation) {
      throw new NotFoundError('未找到对应的星座');
    }
    
    res.status(200).json({
      success: true,
      data: constellation
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 根据元素获取星座
 */
exports.getConstellationsByElement = async (req, res, next) => {
  try {
    const { element } = req.params;
    
    // 验证元素值
    const validElements = ['fire', 'earth', 'air', 'water'];
    if (!validElements.includes(element)) {
      throw new ValidationError('无效的元素类型');
    }
    
    // 查询星座列表
    const constellations = await Constellation.find({ element })
      .select('-__v -createdAt -updatedAt');
    
    res.status(200).json({
      success: true,
      count: constellations.length,
      data: constellations
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 根据模式获取星座（本位、固定、变动）
 */
exports.getConstellationsByModality = async (req, res, next) => {
  try {
    const { modality } = req.params;
    
    // 验证模式值
    const validModalities = ['cardinal', 'fixed', 'mutable'];
    if (!validModalities.includes(modality)) {
      throw new ValidationError('无效的模式类型');
    }
    
    // 查询星座列表
    const constellations = await Constellation.find({ modality })
      .select('-__v -createdAt -updatedAt');
    
    res.status(200).json({
      success: true,
      count: constellations.length,
      data: constellations
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 获取星座的最佳配对
 */
exports.getBestMatches = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // 查询星座详情
    const constellation = await Constellation.findById(id);
    
    if (!constellation) {
      throw new NotFoundError('星座不存在');
    }
    
    // 获取最佳配对
    const bestMatches = await constellation.getBestMatches();
    
    res.status(200).json({
      success: true,
      data: bestMatches
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 获取星座的最差配对
 */
exports.getWorstMatches = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // 查询星座详情
    const constellation = await Constellation.findById(id);
    
    if (!constellation) {
      throw new NotFoundError('星座不存在');
    }
    
    // 获取最差配对
    const worstMatches = await constellation.getWorstMatches();
    
    res.status(200).json({
      success: true,
      data: worstMatches
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 获取星座统计信息
 */
exports.getConstellationStats = async (req, res, next) => {
  try {
    // 获取元素分布统计
    const elementStats = await Constellation.aggregate([
      { $group: { _id: '$element', count: { $sum: 1 } } }
    ]);
    
    // 获取模式分布统计
    const modalityStats = await Constellation.aggregate([
      { $group: { _id: '$modality', count: { $sum: 1 } } }
    ]);
    
    // 获取最受欢迎的星座（按查看次数）
    const popularConstellations = await Constellation.find()
      .sort({ viewCount: -1 })
      .limit(5)
      .select('name viewCount');
    
    res.status(200).json({
      success: true,
      data: {
        elementDistribution: elementStats,
        modalityDistribution: modalityStats,
        popularConstellations
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 获取星座简短信息列表
 */
exports.getConstellationSummaries = async (req, res, next) => {
  try {
    // 查询星座简短信息
    const summaries = await Constellation.find()
      .select('name symbol element modality rulingPlanet shortDescription')
      .sort({ viewCount: -1 });
    
    res.status(200).json({
      success: true,
      count: summaries.length,
      data: summaries
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 获取相邻星座
 */
exports.getAdjacentConstellations = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // 查询星座详情
    const constellation = await Constellation.findById(id);
    
    if (!constellation) {
      throw new NotFoundError('星座不存在');
    }
    
    // 获取所有星座，按日期排序
    const allConstellations = await Constellation.find()
      .sort({ startMonth: 1, startDay: 1 });
    
    // 找到当前星座的索引
    const index = allConstellations.findIndex(c => c._id.toString() === id);
    
    // 获取前一个和后一个星座
    const prevIndex = index === 0 ? allConstellations.length - 1 : index - 1;
    const nextIndex = index === allConstellations.length - 1 ? 0 : index + 1;
    
    const adjacentConstellations = {
      previous: allConstellations[prevIndex],
      next: allConstellations[nextIndex]
    };
    
    res.status(200).json({
      success: true,
      data: adjacentConstellations
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 搜索星座
 */
exports.searchConstellations = async (req, res, next) => {
  try {
    const { keyword } = req.query;
    
    if (!keyword) {
      throw new ValidationError('搜索关键词不能为空');
    }
    
    // 构建搜索查询
    const query = {
      $or: [
        { name: { $regex: keyword, $options: 'i' } },
        { keywords: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } }
      ]
    };
    
    // 执行搜索
    const results = await Constellation.find(query)
      .select('-__v -createdAt -updatedAt');
    
    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    next(error);
  }
};