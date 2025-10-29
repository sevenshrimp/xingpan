const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// 加载环境变量
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// 默认CORS选项
const defaultCorsOptions = {
  origin: true, // 允许所有源，在生产环境中应该限制
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With',
    'Content-Type',
    'Accept',
    'Authorization',
    'X-Forwarded-For'
  ],
  exposedHeaders: [
    'Content-Length',
    'Content-Type',
    'Authorization',
    'X-Total-Count'
  ],
  credentials: true, // 允许发送cookies
  maxAge: 86400 // 预检请求结果缓存时间（秒）- 24小时
};

/**
 * 开发环境CORS配置
 */
const devCorsOptions = {
  ...defaultCorsOptions,
  origin: true, // 开发环境允许所有源
  optionsSuccessStatus: 200 // 某些旧浏览器（IE11, 各种SmartTV）对204状态码的处理问题
};

/**
 * 生产环境CORS配置
 */
const prodCorsOptions = {
  ...defaultCorsOptions,
  origin: (origin, callback) => {
    // 从环境变量中获取允许的源列表
    const allowedOrigins = process.env.ALLOWED_ORIGINS 
      ? process.env.ALLOWED_ORIGINS.split(',') 
      : [];
    
    // 检查请求源是否在允许列表中
    if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error('不允许的跨域请求'));
    }
  }
};

/**
 * 获取CORS中间件 - 根据环境选择合适的配置
 * @returns {Function} - CORS中间件函数
 */
const getCorsMiddleware = () => {
  // 根据环境选择合适的CORS配置
  const corsOptions = process.env.NODE_ENV === 'production' 
    ? prodCorsOptions 
    : devCorsOptions;
  
  return cors(corsOptions);
};

/**
 * 自定义CORS配置中间件 - 允许特定路由使用自定义CORS设置
 * @param {Object} customOptions - 自定义CORS选项
 * @returns {Function} - 自定义CORS中间件
 */
const createCustomCors = (customOptions = {}) => {
  // 合并默认选项和自定义选项
  const options = {
    ...defaultCorsOptions,
    ...customOptions
  };
  
  return cors(options);
};

/**
 * 预检请求处理中间件
 * @param {Object} req - Express请求对象
 * @param {Object} res - Express响应对象
 * @param {Function} next - Express下一个中间件函数
 */
const preflightMiddleware = (req, res, next) => {
  if (req.method === 'OPTIONS') {
    // 对于预检请求，直接返回200状态码
    res.status(200).end();
    return;
  }
  next();
};

/**
 * API文档专用CORS中间件 - 允许所有源访问API文档
 */
const apiDocsCors = cors({
  origin: true,
  methods: ['GET', 'OPTIONS'],
  credentials: true
});

/**
 * 静态资源专用CORS中间件
 */
const staticResourcesCors = cors({
  origin: true,
  methods: ['GET', 'OPTIONS'],
  credentials: true,
  maxAge: 31536000 // 缓存1年
});

module.exports = {
  getCorsMiddleware,
  createCustomCors,
  preflightMiddleware,
  apiDocsCors,
  staticResourcesCors,
  devCorsOptions,
  prodCorsOptions
};