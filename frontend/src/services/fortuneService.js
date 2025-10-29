// 导入模拟数据
import { 
  getConstellationFortune, 
  getAllFortunes, 
  getFortuneRanking,
  getBatchFortunes as getMockBatchFortunes
} from '../mock/fortuneData';

/**
 * 获取指定星座的最新每日运势
 * @param {string} constellationId - 星座ID
 * @returns {Promise<Object>} 每日运势数据
 */
export const getDailyFortune = async (constellationId) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  return getConstellationFortune(constellationId, 'daily');
};

/**
 * 获取指定星座的最新每周运势
 * @param {string} constellationId - 星座ID
 * @returns {Promise<Object>} 每周运势数据
 */
export const getWeeklyFortune = async (constellationId) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  return getConstellationFortune(constellationId, 'weekly');
};

/**
 * 获取指定星座的最新每月运势
 * @param {string} constellationId - 星座ID
 * @returns {Promise<Object>} 每月运势数据
 */
export const getMonthlyFortune = async (constellationId) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  return getConstellationFortune(constellationId, 'monthly');
};

/**
 * 获取指定星座的所有类型运势
 * @param {string} constellationId - 星座ID
 * @returns {Promise<Object>} 包含三种运势的对象
 */
export const getConstellationFortunes = async (constellationId) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const daily = getConstellationFortune(constellationId, 'daily');
  const weekly = getConstellationFortune(constellationId, 'weekly');
  const monthly = getConstellationFortune(constellationId, 'monthly');
  
  return { daily, weekly, monthly };
};

/**
 * 获取所有星座的当日运势排行
 * @returns {Promise<Array>} 当日运势排行列表
 */
export const getTodaysFortunes = async () => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  return getFortuneRanking('daily');
};

/**
 * 获取指定星座的每日运势历史
 * @param {string} constellationId - 星座ID
 * @param {Object} params - 查询参数
 * @param {string} params.startDate - 开始日期
 * @param {string} params.endDate - 结束日期
 * @param {number} params.limit - 返回数量限制
 * @returns {Promise<Array>} 运势历史记录
 */
export const getDailyFortuneHistory = async (constellationId, params = {}) => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const limit = params.limit || 7;
  // 生成模拟的历史数据
  const today = new Date();
  const history = [];
  
  for (let i = 1; i <= limit; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const fortune = {
      ...getConstellationFortune(constellationId, 'daily'),
      id: `${constellationId}-${date.toISOString().split('T')[0]}`,
      date: date.toISOString().split('T')[0],
      detailed: {
        ...getConstellationFortune(constellationId, 'daily').detailed,
        overall: {
          score: Math.min(5, Math.max(1, getConstellationFortune(constellationId, 'daily').detailed.overall.score + (Math.random() - 0.5))),
          description: '历史运势回顾'
        }
      }
    };
    
    history.push(fortune);
  }
  
  return history;
};

/**
 * 批量获取多个星座的最新运势
 * @param {Array} constellationIds - 星座ID数组
 * @param {string} fortuneType - 运势类型 (daily/weekly/monthly)
 * @returns {Promise<Array>} 运势列表
 */
export const batchGetFortunes = async (constellationIds, fortuneType = 'daily') => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  return getMockBatchFortunes(constellationIds, fortuneType);
};

/**
 * 获取运势统计数据
 * @param {string} type - 可选的运势类型过滤
 * @returns {Promise<Object>} 统计数据
 */
export const getFortuneStats = async (type = '') => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // 模拟统计数据
  const dailyFortunes = getAllFortunes(type || 'daily');
  const totalViews = dailyFortunes.reduce((sum, fortune) => sum + fortune.views, 0);
  const avgScore = dailyFortunes.reduce((sum, fortune) => sum + fortune.detailed.overall.score, 0) / dailyFortunes.length;
  
  return {
    totalFortunes: dailyFortunes.length,
    totalViews,
    averageScore: avgScore.toFixed(2),
    mostViewed: dailyFortunes.sort((a, b) => b.views - a.views)[0].constellationName,
    highestScore: dailyFortunes.sort((a, b) => b.detailed.overall.score - a.detailed.overall.score)[0].constellationName,
    elementStats: {
      fire: dailyFortunes.filter(f => f.constellationName === '白羊座' || f.constellationName === '狮子座' || f.constellationName === '射手座').length,
      earth: dailyFortunes.filter(f => f.constellationName === '金牛座' || f.constellationName === '处女座' || f.constellationName === '摩羯座').length,
      air: dailyFortunes.filter(f => f.constellationName === '双子座' || f.constellationName === '天秤座' || f.constellationName === '水瓶座').length,
      water: dailyFortunes.filter(f => f.constellationName === '巨蟹座' || f.constellationName === '天蝎座' || f.constellationName === '双鱼座').length
    }
  };
};

/**
 * 导出默认对象
 */
export default {
  getDailyFortune,
  getWeeklyFortune,
  getMonthlyFortune,
  getConstellationFortunes,
  getTodaysFortunes,
  getDailyFortuneHistory,
  batchGetFortunes,
  getFortuneStats
};