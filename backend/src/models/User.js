const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

// 用户模式定义
const userSchema = new mongoose.Schema({
  // 基础认证信息
  email: {
    type: String,
    required: [true, '邮箱是必需的'],
    unique: true,
    trim: true,
    lowercase: true,
    validate: [validator.isEmail, '请提供有效的邮箱地址']
  },
  password: {
    type: String,
    required: [true, '密码是必需的'],
    minlength: [6, '密码长度至少为6个字符'],
    select: false // 查询时默认不返回密码
  },
  passwordConfirm: {
    type: String,
    required: [true, '请确认密码'],
    validate: {
      // 仅在创建和保存时验证
      validator: function(el) {
        return el === this.password;
      },
      message: '两次输入的密码不一致'
    }
  },
  
  // 用户基本信息
  username: {
    type: String,
    required: [true, '用户名是必需的'],
    trim: true,
    maxlength: [30, '用户名不能超过30个字符']
  },
  avatar: {
    type: String,
    default: 'default-avatar.png'
  },
  
  // 占星相关信息
  constellation: {
    type: String,
    required: [true, '请选择星座'],
    enum: [
      '白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座',
      '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座'
    ]
  },
  birthDate: {
    type: Date,
    required: [true, '出生日期是必需的']
  },
  
  // 个人资料信息
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    default: 'other'
  },
  bio: {
    type: String,
    trim: true,
    maxlength: [200, '个人简介不能超过200个字符']
  },
  location: {
    type: String,
    trim: true,
    maxlength: [100, '位置信息不能超过100个字符']
  },
  
  // 用户状态和权限
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  
  // 安全和令牌相关
  passwordChangedAt: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  
  // 收藏和历史
  favoriteConstellations: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Constellation'
    }
  ],
  divinationHistory: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DivinationResult'
    }
  ],
  
  // 时间戳
  createdAt: {
    type: Date,
    default: Date.now,
    select: false
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  // 模式选项
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 虚拟属性：计算用户年龄
userSchema.virtual('age').get(function() {
  const today = new Date();
  const birthDate = this.birthDate;
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
});

// 密码加密中间件 - 在保存前执行
userSchema.pre('save', async function(next) {
  // 仅在密码被修改时加密（创建新用户或修改密码时）
  if (!this.isModified('password')) return next();
  
  // 使用bcrypt加密密码，设置加密强度为12
  this.password = await bcrypt.hash(this.password, 12);
  
  // 清除密码确认字段（不需要存储在数据库中）
  this.passwordConfirm = undefined;
  
  // 如果不是新用户且修改了密码，记录密码修改时间
  if (!this.isNew) {
    this.passwordChangedAt = Date.now() - 1000; // 减去1秒以确保令牌在密码更改后创建
  }
  
  next();
});

// 更新时间戳中间件
userSchema.pre('save', function(next) {
  if (!this.isNew) {
    this.updatedAt = Date.now();
  }
  next();
});

// 实例方法：验证密码
userSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

// 实例方法：检查密码是否在给定时间后更改
userSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(this.passwordChangedAt.getTime() / 1000, 10);
    return JWTTimestamp < changedTimestamp;
  }
  
  // 如果密码从未更改过，返回false
  return false;
};

// 实例方法：创建密码重置令牌
userSchema.methods.createPasswordResetToken = function() {
  // 生成随机令牌
  const resetToken = crypto.randomBytes(32).toString('hex');
  
  // 加密令牌并存入数据库
  this.passwordResetToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  
  // 设置令牌过期时间（10分钟）
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;
  
  // 返回未加密的令牌（发送给用户）
  return resetToken;
};

// 静态方法：根据星座查找用户
userSchema.statics.findByConstellation = function(constellation) {
  return this.find({ constellation }).select('-password');
};

// 静态方法：根据ID查找用户并填充收藏
userSchema.statics.findByIdWithFavorites = function(id) {
  return this.findById(id)
    .select('-password')
    .populate('favoriteConstellations', 'name symbol element rulingPlanet description');
};

// 实例方法：添加星座到收藏
userSchema.methods.addFavoriteConstellation = async function(constellationId) {
  if (!this.favoriteConstellations.includes(constellationId)) {
    this.favoriteConstellations.push(constellationId);
    await this.save();
  }
  return this;
};

// 实例方法：从收藏中移除星座
userSchema.methods.removeFavoriteConstellation = async function(constellationId) {
  this.favoriteConstellations = this.favoriteConstellations.filter(
    id => id.toString() !== constellationId.toString()
  );
  await this.save();
  return this;
};

// 实例方法：记录占卜历史
userSchema.methods.addToDivinationHistory = async function(divinationResultId) {
  // 限制历史记录数量为50条
  if (this.divinationHistory.length >= 50) {
    this.divinationHistory.shift(); // 移除最旧的记录
  }
  
  this.divinationHistory.push(divinationResultId);
  await this.save();
  return this;
};

// 创建用户模型
const User = mongoose.model('User', userSchema);

module.exports = User;