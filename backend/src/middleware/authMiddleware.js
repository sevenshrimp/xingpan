const { getTokenFromHeader, verifyAccessToken } = require('../config/jwt');

/**
 * 认证中间件 - 验证用户是否已登录并持有有效的访问令牌
 * @param {Object} req - Express请求对象
 * @param {Object} res - Express响应对象
 * @param {Function} next - Express下一个中间件函数
 */
const authMiddleware = async (req, res, next) => {
  try {
    // 从请求头中获取令牌
    const token = getTokenFromHeader(req);
    
    // 检查令牌是否存在
    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: '未提供认证令牌',
        code: 'AUTH_TOKEN_MISSING'
      });
    }
    
    // 验证令牌
    const decodedToken = await verifyAccessToken(token);
    
    // 将解码后的用户信息添加到请求对象中
    req.user = {
      id: decodedToken.userId,
      email: decodedToken.email,
      role: decodedToken.role || 'user', // 默认角色为普通用户
      ...decodedToken // 添加令牌中的其他信息
    };
    
    // 继续处理请求
    next();
  } catch (error) {
    // 处理令牌验证错误
    if (error.message === '无效的访问令牌') {
      return res.status(401).json({
        status: 'error',
        message: '认证令牌无效或已过期',
        code: 'INVALID_AUTH_TOKEN'
      });
    }
    
    // 处理其他错误
    return res.status(500).json({
      status: 'error',
      message: '认证过程中发生错误',
      code: 'AUTH_ERROR'
    });
  }
};

/**
 * 可选认证中间件 - 尝试认证用户但不强制要求
 * @param {Object} req - Express请求对象
 * @param {Object} res - Express响应对象
 * @param {Function} next - Express下一个中间件函数
 */
const optionalAuthMiddleware = async (req, res, next) => {
  try {
    // 从请求头中获取令牌
    const token = getTokenFromHeader(req);
    
    // 如果令牌存在，尝试验证
    if (token) {
      try {
        const decodedToken = await verifyAccessToken(token);
        
        // 将解码后的用户信息添加到请求对象中
        req.user = {
          id: decodedToken.userId,
          email: decodedToken.email,
          role: decodedToken.role || 'user',
          ...decodedToken
        };
      } catch (error) {
        // 令牌验证失败不影响请求继续处理
        console.warn('可选认证: 无效的令牌');
      }
    }
    
    // 继续处理请求，无论认证是否成功
    next();
  } catch (error) {
    // 记录错误但继续处理请求
    console.error('可选认证中间件错误:', error);
    next();
  }
};

/**
 * 角色权限验证中间件 - 验证用户是否拥有指定角色
 * @param {Array<string>} allowedRoles - 允许的角色数组
 * @returns {Function} - Express中间件函数
 */
const roleMiddleware = (allowedRoles) => {
  return (req, res, next) => {
    // 检查用户是否已通过认证
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: '请先登录',
        code: 'NOT_AUTHENTICATED'
      });
    }
    
    // 检查用户角色是否在允许的角色列表中
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: '您没有权限执行此操作',
        code: 'FORBIDDEN'
      });
    }
    
    // 角色验证通过，继续处理请求
    next();
  };
};

module.exports = {
  auth: authMiddleware,
  optionalAuth: optionalAuthMiddleware,
  role: roleMiddleware
};