const User = require('../models/User');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../config/jwt');
const { AppError, ValidationError, AuthError, NotFoundError } = require('../middleware/errorMiddleware');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

/**
 * 用户注册
 */
exports.registerUser = async (req, res, next) => {
  try {
    const { email, password, username, birthDate, gender } = req.body;
    
    // 检查邮箱是否已存在
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new ValidationError('该邮箱已被注册');
    }
    
    // 检查用户名是否已存在
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      throw new ValidationError('该用户名已被使用');
    }
    
    // 创建新用户
    const user = new User({
      email,
      password,
      username,
      birthDate,
      gender
    });
    
    // 保存用户到数据库
    await user.save();
    
    // 生成令牌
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
    
    res.status(201).json({
      success: true,
      message: '注册成功',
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
 * 用户登录
 */
exports.loginUser = async (req, res, next) => {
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
 * 刷新令牌
 */
exports.refreshToken = async (req, res, next) => {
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
 * 用户登出
 */
exports.logoutUser = async (req, res, next) => {
  try {
    // 清除用户的刷新令牌
    const user = await User.findById(req.user.id);
    user.refreshToken = null;
    await user.save();
    
    res.status(200).json({
      success: true,
      message: '登出成功'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 获取用户个人信息
 */
exports.getUserProfile = async (req, res, next) => {
  try {
    // req.user.id 来自认证中间件
    const user = await User.findById(req.user.id).populate('constellation', 'name element symbol');
    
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
 * 更新用户个人信息
 */
exports.updateUserProfile = async (req, res, next) => {
  try {
    // 准备要更新的字段
    const updateFields = { ...req.body };
    
    // 排除敏感字段
    delete updateFields.email; // 邮箱不允许直接修改
    delete updateFields.password; // 密码修改有专门的接口
    delete updateFields.role; // 角色不允许普通用户修改
    delete updateFields.isActive; // 账户状态不允许普通用户修改
    
    // 检查用户名是否已被其他用户使用
    if (updateFields.username) {
      const existingUser = await User.findOne({ 
        username: updateFields.username,
        _id: { $ne: req.user.id }
      });
      
      if (existingUser) {
        throw new ValidationError('该用户名已被使用');
      }
    }
    
    // 更新用户信息
    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateFields,
      { new: true, runValidators: true }
    ).populate('constellation', 'name element symbol');
    
    if (!user) {
      throw new NotFoundError('用户不存在');
    }
    
    res.status(200).json({
      success: true,
      message: '个人信息更新成功',
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 修改密码
 */
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    // 查找用户并获取密码
    const user = await User.findById(req.user.id).select('+password');
    
    if (!user) {
      throw new NotFoundError('用户不存在');
    }
    
    // 验证当前密码
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    
    if (!isMatch) {
      throw new AuthError('当前密码错误');
    }
    
    // 设置新密码（密码会在模型的pre-save钩子中被哈希）
    user.password = newPassword;
    user.passwordChangedAt = Date.now();
    await user.save();
    
    res.status(200).json({
      success: true,
      message: '密码修改成功'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 忘记密码 - 发送重置链接
 */
exports.forgotPassword = async (req, res, next) => {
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
    
    // 这里应该发送邮件，但在示例中我们只是返回token
    // 在实际应用中，你需要实现邮件发送功能
    
    res.status(200).json({
      success: true,
      message: '密码重置链接已发送',
      resetToken: resetToken // 注意：在实际应用中，不应该返回原始token，而是发送邮件
    });
  } catch (error) {
    // 重置token相关字段
    req.user.passwordResetToken = undefined;
    req.user.passwordResetExpires = undefined;
    await req.user.save({ validateBeforeSave: false });
    
    next(error);
  }
};

/**
 * 重置密码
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
 * 更新头像
 */
exports.updateAvatar = async (req, res, next) => {
  try {
    // 在实际应用中，这里会有文件上传处理
    // 示例中我们假设头像URL已经在请求体中
    const { avatar } = req.body;
    
    if (!avatar) {
      throw new ValidationError('请提供头像URL');
    }
    
    // 更新用户头像
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { avatar },
      { new: true }
    );
    
    if (!user) {
      throw new NotFoundError('用户不存在');
    }
    
    res.status(200).json({
      success: true,
      message: '头像更新成功',
      user: {
        _id: user._id,
        username: user.username,
        avatar: user.avatar
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 获取用户收藏的星座列表
 */
exports.getUserFavoriteConstellations = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('favoriteConstellations', 'name element symbol description');
    
    if (!user) {
      throw new NotFoundError('用户不存在');
    }
    
    res.status(200).json({
      success: true,
      favorites: user.favoriteConstellations
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 添加星座到收藏
 */
exports.addConstellationToFavorites = async (req, res, next) => {
  try {
    const { constellationId } = req.body;
    
    const user = await User.findById(req.user.id);
    
    if (!user) {
      throw new NotFoundError('用户不存在');
    }
    
    // 检查是否已在收藏列表中
    if (user.favoriteConstellations.includes(constellationId)) {
      throw new ValidationError('该星座已在收藏列表中');
    }
    
    // 添加到收藏
    user.favoriteConstellations.push(constellationId);
    await user.save();
    
    // 重新获取用户信息以包含最新的收藏列表
    const updatedUser = await User.findById(req.user.id)
      .populate('favoriteConstellations', 'name element symbol description');
    
    res.status(200).json({
      success: true,
      message: '添加收藏成功',
      favorites: updatedUser.favoriteConstellations
    });
  } catch (error) {
    next(error);
  }
};

/**
 * 从收藏中移除星座
 */
exports.removeConstellationFromFavorites = async (req, res, next) => {
  try {
    const { constellationId } = req.params;
    
    const user = await User.findById(req.user.id);
    
    if (!user) {
      throw new NotFoundError('用户不存在');
    }
    
    // 检查是否在收藏列表中
    if (!user.favoriteConstellations.includes(constellationId)) {
      throw new ValidationError('该星座不在收藏列表中');
    }
    
    // 从收藏中移除
    user.favoriteConstellations = user.favoriteConstellations.filter(
      id => id.toString() !== constellationId
    );
    await user.save();
    
    // 重新获取用户信息以包含最新的收藏列表
    const updatedUser = await User.findById(req.user.id)
      .populate('favoriteConstellations', 'name element symbol description');
    
    res.status(200).json({
      success: true,
      message: '移除收藏成功',
      favorites: updatedUser.favoriteConstellations
    });
  } catch (error) {
    next(error);
  }
};