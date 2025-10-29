import apiClient from './apiClient';

/**
 * 获取所有星座列表
 * @param {Object} filters - 筛选条件，包含element和modality
 * @returns {Promise<Array>} 星座列表
 */
export const fetchAllConstellations = async (filters = {}) => {
  try {
    const response = await apiClient.get('/constellations', { params: filters });
    return response.data.data;
  } catch (error) {
    console.error('获取星座列表失败:', error);
    throw error;
  }
};

/**
 * 获取单个星座详情
 * @param {string} id - 星座ID
 * @returns {Promise<Object>} 星座详情
 */
export const fetchConstellationById = async (id) => {
  try {
    const response = await apiClient.get(`/constellations/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('获取星座详情失败:', error);
    throw error;
  }
};

/**
 * 根据名称获取星座详情
 * @param {string} name - 星座名称
 * @returns {Promise<Object>} 星座详情
 */
export const fetchConstellationByName = async (name) => {
  try {
    const response = await apiClient.get(`/constellations/name/${name}`);
    return response.data.data;
  } catch (error) {
    console.error('根据名称获取星座详情失败:', error);
    throw error;
  }
};

/**
 * 根据出生日期获取星座
 * @param {number} month - 月份（1-12）
 * @param {number} day - 日期（1-31）
 * @returns {Promise<Object>} 星座信息
 */
export const fetchConstellationByDate = async (month, day) => {
  try {
    const response = await apiClient.get('/constellations/date', {
      params: { month, day }
    });
    return response.data.data;
  } catch (error) {
    console.error('根据日期获取星座失败:', error);
    throw error;
  }
};

/**
 * 根据元素获取星座列表
 * @param {string} element - 元素类型（fire/earth/air/water）
 * @returns {Promise<Array>} 星座列表
 */
export const fetchConstellationsByElement = async (element) => {
  try {
    const response = await apiClient.get(`/constellations/element/${element}`);
    return response.data.data;
  } catch (error) {
    console.error('根据元素获取星座失败:', error);
    throw error;
  }
};

/**
 * 根据模式获取星座列表
 * @param {string} modality - 模式类型（cardinal/fixed/mutable）
 * @returns {Promise<Array>} 星座列表
 */
export const fetchConstellationsByModality = async (modality) => {
  try {
    const response = await apiClient.get(`/constellations/modality/${modality}`);
    return response.data.data;
  } catch (error) {
    console.error('根据模式获取星座失败:', error);
    throw error;
  }
};

/**
 * 获取星座的最佳配对
 * @param {string} id - 星座ID
 * @returns {Promise<Array>} 最佳配对星座列表
 */
export const fetchBestMatches = async (id) => {
  try {
    const response = await apiClient.get(`/constellations/${id}/best-matches`);
    return response.data.data;
  } catch (error) {
    console.error('获取最佳配对失败:', error);
    throw error;
  }
};

/**
 * 获取星座的最差配对
 * @param {string} id - 星座ID
 * @returns {Promise<Array>} 最差配对星座列表
 */
export const fetchWorstMatches = async (id) => {
  try {
    const response = await apiClient.get(`/constellations/${id}/worst-matches`);
    return response.data.data;
  } catch (error) {
    console.error('获取最差配对失败:', error);
    throw error;
  }
};

/**
 * 获取星座统计信息
 * @returns {Promise<Object>} 统计信息
 */
export const fetchConstellationStats = async () => {
  try {
    const response = await apiClient.get('/constellations/stats');
    return response.data.data;
  } catch (error) {
    console.error('获取星座统计信息失败:', error);
    throw error;
  }
};

/**
 * 获取星座简短信息列表
 * @returns {Promise<Array>} 星座简短信息列表
 */
export const fetchConstellationSummaries = async () => {
  try {
    const response = await apiClient.get('/constellations/summaries');
    return response.data.data;
  } catch (error) {
    console.error('获取星座简短信息失败:', error);
    throw error;
  }
};

/**
 * 获取相邻星座
 * @param {string} id - 星座ID
 * @returns {Promise<Object>} 包含前一个和后一个星座的对象
 */
export const fetchAdjacentConstellations = async (id) => {
  try {
    const response = await apiClient.get(`/constellations/${id}/adjacent`);
    return response.data.data;
  } catch (error) {
    console.error('获取相邻星座失败:', error);
    throw error;
  }
};

/**
 * 搜索星座
 * @param {string} keyword - 搜索关键词
 * @returns {Promise<Array>} 搜索结果
 */
export const searchConstellations = async (keyword) => {
  try {
    const response = await apiClient.get('/constellations/search', {
      params: { keyword }
    });
    return response.data.data;
  } catch (error) {
    console.error('搜索星座失败:', error);
    throw error;
  }
};

/**
 * 导出默认对象
 */
export default {
  fetchAllConstellations,
  fetchConstellationById,
  fetchConstellationByName,
  fetchConstellationByDate,
  fetchConstellationsByElement,
  fetchConstellationsByModality,
  fetchBestMatches,
  fetchWorstMatches,
  fetchConstellationStats,
  fetchConstellationSummaries,
  fetchAdjacentConstellations,
  searchConstellations
};