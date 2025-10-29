// 认证中间件
const authMiddleware = require('./authMiddleware');

// 错误处理中间件
const errorMiddleware = require('./errorMiddleware');

// 请求验证中间件
const validationMiddleware = require('./validationMiddleware');

// 日志中间件
const loggerMiddleware = require('./loggerMiddleware');

// CORS中间件配置
const corsMiddleware = require('./corsMiddleware');

module.exports = {
  auth: authMiddleware,
  error: errorMiddleware,
  validation: validationMiddleware,
  logger: loggerMiddleware,
  cors: corsMiddleware
};