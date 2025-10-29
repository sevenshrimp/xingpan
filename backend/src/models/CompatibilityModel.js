const mongoose = require('mongoose');

// 星座配对模型
const compatibilitySchema = new mongoose.Schema({
  // 第一个星座ID
  constellation1: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Constellation',
    required: true
  },
  
  // 第二个星座ID
  constellation2: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Constellation',
    required: true
  },
  
  // 配对名称（如：白羊-金牛）
  pairingName: {
    type: String,
    required: true,
    trim: true
  },
  
  // 总体匹配度评分 (1-10)
  overallScore: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  
  // 爱情匹配度评分 (1-10)
  loveScore: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  
  // 友情匹配度评分 (1-10)
  friendshipScore: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  
  // 事业匹配度评分 (1-10)
  careerScore: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  
  // 配对优势描述
  strengths: [
    {
      type: String,
      trim: true
    }
  ],
  
  // 配对挑战描述
  challenges: [
    {
      type: String,
      trim: true
    }
  ],
  
  // 总体配对描述
  overallDescription: {
    type: String,
    required: true,
    trim: true
  },
  
  // 爱情配对描述
  loveDescription: {
    type: String,
    required: true,
    trim: true
  },
  
  // 友情配对描述
  friendshipDescription: {
    type: String,
    required: true,
    trim: true
  },
  
  // 事业配对描述
  careerDescription: {
    type: String,
    required: true,
    trim: true
  },
  
  // 相处建议
  advice: {
    type: String,
    required: true,
    trim: true
  },
  
  // 最佳相处模式
  bestRelationshipMode: {
    type: String,
    trim: true
  },
  
  // 互动频率建议
  interactionFrequency: {
    type: String,
    trim: true
  },
  
  // 潜在问题预警
  potentialIssues: [
    {
      type: String,
      trim: true
    }
  ],
  
  // 解决冲突的建议
  conflictResolution: {
    type: String,
    trim: true
  },
  
  // 创建时间
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  // 更新时间
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// 复合索引，确保星座配对不重复
compatibilitySchema.index({ constellation1: 1, constellation2: 1 }, { unique: true });

// 更新updatedAt字段的中间件
compatibilitySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// 星座配对记录模型
const compatibilityReadingSchema = new mongoose.Schema({
  // 用户ID (可选)
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  
  // 第一个星座ID
  constellation1: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Constellation',
    required: true
  },
  
  // 第二个星座ID
  constellation2: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Constellation',
    required: true
  },
  
  // 配对结果ID
  compatibilityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Compatibility',
    required: true
  },
  
  // 配对时间
  readingDate: {
    type: Date,
    default: Date.now
  },
  
  // 是否保存为收藏
  isSaved: {
    type: Boolean,
    default: false
  },
  
  // 收藏名称 (如果保存)
  saveName: {
    type: String,
    trim: true,
    default: ''
  },
  
  // 浏览次数
  viewCount: {
    type: Number,
    default: 0
  }
});

// 导出模型
const Compatibility = mongoose.model('Compatibility', compatibilitySchema);
const CompatibilityReading = mongoose.model('CompatibilityReading', compatibilityReadingSchema);

module.exports = {
  Compatibility,
  CompatibilityReading
};