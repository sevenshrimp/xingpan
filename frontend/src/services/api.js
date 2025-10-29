import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// 创建axios实例
const api = axios.create({
  baseURL: 'http://localhost:3000/api', // 后端API基础URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器 - 添加认证token
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await SecureStore.getItemAsync('userToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('获取token失败:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 处理常见错误
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // 如果是401错误且未重试过，尝试刷新token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // 这里可以实现token刷新逻辑
        const refreshToken = await SecureStore.getItemAsync('refreshToken');
        if (refreshToken) {
          const response = await axios.post('http://localhost:3000/api/auth/refresh', {
            refreshToken,
          });
          
          const { token } = response.data;
          await SecureStore.setItemAsync('userToken', token);
          
          // 更新原请求的Authorization头并重试
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // 刷新token失败，清除本地token并跳转到登录页
        await SecureStore.deleteItemAsync('userToken');
        await SecureStore.deleteItemAsync('refreshToken');
        // 这里可以添加跳转到登录页的逻辑
        console.error('认证失败，请重新登录');
      }
    }
    
    // 处理其他错误
    const errorMessage = error.response?.data?.message || error.message || '请求失败';
    console.error('API错误:', errorMessage);
    
    return Promise.reject(error);
  }
);

// 导出API实例
export { api };

// 导出一些常用的API方法作为便捷函数
export const apiMethods = {
  // 用户相关
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getUserProfile: () => api.get('/user/profile'),
  updateUserProfile: (userData) => api.put('/user/profile', userData),
  
  // 星座相关
  getAllConstellations: () => api.get('/constellations'),
  getConstellationById: (id) => api.get(`/constellations/${id}`),
  getConstellationByDate: (date) => api.get(`/constellations/by-date?date=${date}`),
  getConstellationMatch: (constellation1, constellation2) => 
    api.get(`/constellations/match?constellation1=${constellation1}&constellation2=${constellation2}`),
  
  // 运势相关
  getDailyFortune: (constellationId) => api.get(`/fortunes/daily/${constellationId}`),
  getWeeklyFortune: (constellationId) => api.get(`/fortunes/weekly/${constellationId}`),
  getMonthlyFortune: (constellationId) => api.get(`/fortunes/monthly/${constellationId}`),
  getYearlyFortune: (constellationId) => api.get(`/fortunes/yearly/${constellationId}`),
  getCustomFortune: (constellationId, date) => 
    api.get(`/fortunes/custom/${constellationId}?date=${date}`),
  
  // 占卜相关
  getTarotCards: () => api.get('/divination/tarot/cards'),
  performTarotReading: (data) => api.post('/divination/tarot/reading', data),
  performConstellationMatch: (data) => api.post('/divination/constellation/match', data),
  getPsychologyTests: () => api.get('/divination/psychology/tests'),
  submitPsychologyTest: (testId, answers) => 
    api.post(`/divination/psychology/test/${testId}`, { answers }),
  analyzeDream: (content) => api.post('/divination/dream/analyze', { content }),
  
  // 社交分享相关
  shareReading: (readingId, platform) => 
    api.post('/social/share', { readingId, platform }),
  
  // 用户反馈相关
  submitFeedback: (feedback) => api.post('/feedback', feedback),
  getFeedbackStatus: (feedbackId) => api.get(`/feedback/${feedbackId}`),
};