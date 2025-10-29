const User = require('../models/User');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../config/jwt');
const { AppError, ValidationError, AuthError, NotFoundError } = require('../middleware/errorMiddleware');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

/**
 * 处理用户登录验证和令牌生成
 */
exports.handleLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    // 查找用户
    const user = await User.findOne({ email }).select('+password +refreshToken');
    
    if (!user) {
      throw new AuthError('邮箱或密码错误');
    }
    
    // 检查密码
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      throw new AuthError('邮箱或密码错误');
    }
    
    // 检查用户状态
    if (!user.isActive) {
      throw new AuthError('账号已被禁用');
    }
    
    // 生成新令牌
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    
    // 更新用户的刷新令牌
    user.refreshToken = refreshToken;
    await user.save();
    
    // 不返回敏感信息
    const userData = {
      _id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      constellation: user.constellation,
      gender: user.gender,
      createdAt: user.createdAt
    };
    
    // 设置令牌到cookie（可选）
    // res.cookie('accessToken', accessToken, { httpOnly: true, secure: true });
    // res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: true });
    
    res.status(200).json({
      success: true,
      message: '登录成功',
      user: userData,
      tokens: {
        accessToken,
        refreshToken
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 处理令牌刷新
 */
exports.handleTokenRefresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      throw new AuthError('刷新令牌不能为空');
    }
    
    // 验证刷新令牌
    const decoded = verifyRefreshToken(refreshToken);
    
    // 查找用户并验证刷新令牌是否匹配
    const user = await User.findById(decoded.userId).select('+refreshToken');
    
    if (!user || user.refreshToken !== refreshToken) {
      throw new AuthError('无效的刷新令牌');
    }
    
    // 生成新的访问令牌
    const newAccessToken = generateAccessToken(user._id);
    
    res.status(200).json({
      success: true,
      tokens: {
        accessToken: newAccessToken
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 处理用户登出
 */
exports.handleLogout = async (req, res, next) => {
  try {
    // 清除用户的刷新令牌
    const user = await User.findById(req.user.id);
    user.refreshToken = null;
    await user.save();
    
    // 清除cookie（如果使用了cookie）
    // res.clearCookie('accessToken');
    // res.clearCookie('refreshToken');
    
    res.status(200).json({
      success: true,
      message: '登出成功'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 验证用户令牌并返回用户信息
 */
exports.validateToken = async (req, res, next) => {
  try {
    // req.user 由认证中间件提供
    const user = await User.findById(req.user.id).select('-password -refreshToken');
    
    if (!user) {
      throw new NotFoundError('用户不存在');
    }
    
    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 处理密码重置请求
 */
exports.requestPasswordReset = async (req, res, next) => {
  try {
    const { email } = req.body;
    
    // 查找用户
    const user = await User.findOne({ email });
    
    if (!user) {
      throw new NotFoundError('该邮箱未注册');
    }
    
    // 生成重置令牌
    const resetToken = user.createPasswordResetToken();
    
    // 保存用户（包括新生成的token和过期时间）
    await user.save({ validateBeforeSave: false });
    
    // 构建重置链接
    const resetURL = `${req.protocol}://${req.get('host')}/api/auth/reset-password?token=${resetToken}`;
    
    // 在实际应用中，这里应该发送邮件
    // 例如：sendEmail({ email: user.email, subject: '密码重置请求', resetURL });
    
    res.status(200).json({
      success: true,
      message: '密码重置链接已发送',
      resetURL // 仅在开发环境中返回，生产环境中应该删除此行
    });
  } catch (error) {
    // 如果存在user对象，则重置token相关字段
    if (req.user) {
      req.user.passwordResetToken = undefined;
      req.user.passwordResetExpires = undefined;
      await req.user.save({ validateBeforeSave: false });
    }
    
    next(error);
  }
};

/**
 * 处理密码重置
 */
exports.resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    
    // 加密token以匹配数据库中的值
    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');
    
    // 查找用户
    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() }
    });
    
    if (!user) {
      throw new ValidationError('无效或过期的重置令牌');
    }
    
    // 设置新密码
    user.password = newPassword;
    user.passwordChangedAt = Date.now();
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    
    await user.save();
    
    // 生成新的令牌
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);
    
    // 更新用户的刷新令牌
    user.refreshToken = refreshToken;
    await user.save();
    
    res.status(200).json({
      success: true,
      message: '密码重置成功',
      tokens: {
        accessToken,
        refreshToken
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 验证用户权限
 */
exports.checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    try {
      // 检查用户是否存在
      if (!req.user) {
        throw new AuthError('未授权');
      }
      
      // 检查用户权限
      if (req.user.role !== 'admin' && req.user.role !== requiredPermission) {
        throw new AuthError('权限不足');
      }
      
      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * 检查用户是否已认证
 */
exports.isAuthenticated = (req, res, next) => {
  try {
    if (!req.user) {
      throw new AuthError('未认证');
    }
    
    next();
  } catch (error) {
    next(error);
  }
};