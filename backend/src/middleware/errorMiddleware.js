const dotenv = require('dotenv');
const path = require('path');

// 加载环境变量
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

/**
 * 错误处理中间件 - 捕获并处理应用中的所有错误
 * @param {Error} err - 错误对象
 * @param {Object} req - Express请求对象
 * @param {Object} res - Express响应对象
 * @param {Function} next - Express下一个中间件函数
 */
const errorMiddleware = (err, req, res, next) => {
  // 记录错误信息
  console.error('错误处理中间件捕获到错误:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    params: req.params,
    query: req.query,
    body: req.body,
    timestamp: new Date().toISOString()
  });

  // 设置默认错误状态码和消息
  let statusCode = err.statusCode || 500;
  let message = err.message || '服务器内部错误';
  let code = err.code || 'INTERNAL_ERROR';

  // 根据错误类型设置特定的状态码和消息
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map(error => error.message)
      .join(', ');
    code = 'VALIDATION_ERROR';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = `无效的资源ID: ${err.value}`;
    code = 'INVALID_RESOURCE_ID';
  } else if (err.name === 'MongoError' && err.code === 11000) {
    statusCode = 400;
    message = '资源已存在';
    code = 'RESOURCE_ALREADY_EXISTS';
  } else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = '无效的认证令牌';
    code = 'INVALID_AUTH_TOKEN';
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = '认证令牌已过期';
    code = 'AUTH_TOKEN_EXPIRED';
  } else if (err.name === 'MongooseError') {
    statusCode = 400;
    message = '数据库操作错误';
    code = 'DATABASE_ERROR';
  }

  // 构建错误响应对象
  const errorResponse = {
    status: 'error',
    message,
    code,
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method
  };

  // 在开发环境中包含详细错误信息
  if (process.env.NODE_ENV === 'development') {
    errorResponse.error = {
      name: err.name,
      message: err.message,
      stack: err.stack
    };
  }

  // 发送错误响应
  res.status(statusCode).json(errorResponse);
};

/**
 * 自定义错误类 - 提供更灵活的错误创建方式
 */
class AppError extends Error {
  /**
   * 创建自定义应用错误
   * @param {string} message - 错误消息
   * @param {number} statusCode - HTTP状态码
   * @param {string} code - 错误代码
   * @param {Object} data - 附加错误数据
   */
  constructor(message, statusCode = 500, code = 'APP_ERROR', data = {}) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.data = data;
    this.isOperational = true;
    
    // 捕获错误堆栈
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * 验证错误类 - 用于处理数据验证错误
 */
class ValidationError extends AppError {
  constructor(message, details = {}) {
    super(message, 400, 'VALIDATION_ERROR', { details });
    this.name = 'ValidationError';
  }
}

/**
 * 认证错误类 - 用于处理身份验证相关错误
 */
class AuthError extends AppError {
  constructor(message, details = {}) {
    super(message, 401, 'AUTH_ERROR', { details });
    this.name = 'AuthError';
  }
}

/**
 * 权限错误类 - 用于处理权限相关错误
 */
class PermissionError extends AppError {
  constructor(message, details = {}) {
    super(message, 403, 'PERMISSION_ERROR', { details });
    this.name = 'PermissionError';
  }
}

/**
 * 资源未找到错误类 - 用于处理资源不存在错误
 */
class NotFoundError extends AppError {
  constructor(resourceName, resourceId = null) {
    const message = resourceId 
      ? `${resourceName}资源不存在: ${resourceId}` 
      : `${resourceName}资源不存在`;
    super(message, 404, 'RESOURCE_NOT_FOUND', { resourceName, resourceId });
    this.name = 'NotFoundError';
  }
}

/**
 * 数据库错误类 - 用于处理数据库操作错误
 */
class DatabaseError extends AppError {
  constructor(message, details = {}) {
    super(message, 500, 'DATABASE_ERROR', { details });
    this.name = 'DatabaseError';
  }
}

module.exports = {
  errorMiddleware,
  AppError,
  ValidationError,
  AuthError,
  PermissionError,
  NotFoundError,
  DatabaseError
};