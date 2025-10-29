const mongoose = require('mongoose');

// 星座配对模式定义
const compatibilitySchema = new mongoose.Schema({
  // 配对的两个星座
  constellation1: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Constellation',
    required: [true, '第一个星座引用是必需的']
  },
  constellation2: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Constellation',
    required: [true, '第二个星座引用是必需的']
  },
  
  // 星座名称（用于快速查询）
  constellation1Name: {
    type: String,
    required: [true, '第一个星座名称是必需的']
  },
  constellation2Name: {
    type: String,
    required: [true, '第二个星座名称是必需的']
  },
  
  // 配对总体评分
  overallScore: {
    type: Number,
    required: [true, '总体配对评分是必需的'],
    min: 0,
    max: 100
  },
  
  // 不同领域的配对评分
  loveScore: {
    type: Number,
    required: [true, '爱情配对评分是必需的'],
    min: 0,
    max: 100
  },
  friendshipScore: {
    type: Number,
    required: [true, '友情配对评分是必需的'],
    min: 0,
    max: 100
  },
  careerScore: {
    type: Number,
    required: [true, '事业配对评分是必需的'],
    min: 0,
    max: 100
  },
  familyScore: {
    type: Number,
    required: [true, '亲情配对评分是必需的'],
    min: 0,
    max: 100
  },
  
  // 配对优势
  strengths: [
    {
      type: String,
      required: [true, '优势描述是必需的']
    }
  ],
  
  // 配对挑战
  challenges: [
    {
      type: String,
      required: [true, '挑战描述是必需的']
    }
  ],
  
  // 综合配对描述
  compatibilitySummary: {
    type: String,
    required: [true, '配对总结是必需的']
  },
  
  // 爱情配对详情
  loveCompatibility: {
    summary: {
      type: String,
      required: [true, '爱情配对总结是必需的']
    },
    emotionalConnection: {
      type: String,
      required: [true, '情感连接描述是必需的']
    },
    communication: {
      type: String,
      required: [true, '沟通方式描述是必需的']
    },
    intimacy: {
      type: String,
      required: [true, '亲密关系描述是必需的']
    },
    advice: {
      type: String,
      required: [true, '爱情建议是必需的']
    }
  },
  
  // 友情配对详情
  friendshipCompatibility: {
    summary: {
      type: String,
      required: [true, '友情配对总结是必需的']
    },
    sharedInterests: {
      type: String,
      required: [true, '共同兴趣描述是必需的']
    },
    supportLevel: {
      type: String,
      required: [true, '支持程度描述是必需的']
    },
    conflictResolution: {
      type: String,
      required: [true, '冲突解决描述是必需的']
    },
    advice: {
      type: String,
      required: [true, '友情建议是必需的']
    }
  },
  
  // 事业配对详情
  careerCompatibility: {
    summary: {
      type: String,
      required: [true, '事业配对总结是必需的']
    },
    workStyles: {
      type: String,
      required: [true, '工作风格描述是必需的']
    },
    complementarity: {
      type: String,
      required: [true, '互补性描述是必需的']
    },
    teamwork: {
      type: String,
      required: [true, '团队合作描述是必需的']
    },
    advice: {
      type: String,
      required: [true, '事业建议是必需的']
    }
  },
  
  // 家庭配对详情
  familyCompatibility: {
    summary: {
      type: String,
      required: [true, '家庭配对总结是必需的']
    },
    parentingStyles: {
      type: String,
      required: [true, '育儿风格描述是必需的']
    },
    householdDynamics: {
      type: String,
      required: [true, '家庭动态描述是必需的']
    },
    conflictManagement: {
      type: String,
      required: [true, '冲突管理描述是必需的']
    },
    advice: {
      type: String,
      required: [true, '家庭建议是必需的']
    }
  },
  
  // 星座元素互动分析
  elementAnalysis: {
    constellation1Element: {
      type: String,
      required: [true, '第一个星座元素是必需的']
    },
    constellation2Element: {
      type: String,
      required: [true, '第二个星座元素是必需的']
    },
    elementInteraction: {
      type: String,
      required: [true, '元素互动描述是必需的']
    },
    elementStrength: {
      type: Number,
      required: [true, '元素互动强度是必需的'],
      min: 0,
      max: 10
    }
  },
  
  // 星座模式互动分析（本位、固定、变动）
  modalityAnalysis: {
    constellation1Modality: {
      type: String,
      required: [true, '第一个星座模式是必需的']
    },
    constellation2Modality: {
      type: String,
      required: [true, '第二个星座模式是必需的']
    },
    modalityInteraction: {
      type: String,
      required: [true, '模式互动描述是必需的']
    },
    modalityStrength: {
      type: Number,
      required: [true, '模式互动强度是必需的'],
      min: 0,
      max: 10
    }
  },
  
  // 数据统计
  viewCount: {
    type: Number,
    default: 0,
    select: false
  },
  shareCount: {
    type: Number,
    default: 0,
    select: false
  },
  
  // 状态
  isPublished: {
    type: Boolean,
    default: true
  },
  
  // 时间戳
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  // 模式选项
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
  // 创建唯一索引，确保配对关系不重复
  indexes: [
    {
      fields: { constellation1: 1, constellation2: 1 },
      options: { unique: true }
    },
    {
      fields: { constellation2: 1, constellation1: 1 },
      options: { unique: true }
    }
  ]
});

// 虚拟属性：获取最佳配对领域
compatibilitySchema.virtual('bestArea').get(function() {
  const areas = [
    { name: 'love', score: this.loveScore },
    { name: 'friendship', score: this.friendshipScore },
    { name: 'career', score: this.careerScore },
    { name: 'family', score: this.familyScore }
  ];
  
  return areas.reduce((best, area) => 
    area.score > best.score ? area : best
  ).name;
});

// 虚拟属性：获取最差配对领域
compatibilitySchema.virtual('worstArea').get(function() {
  const areas = [
    { name: 'love', score: this.loveScore },
    { name: 'friendship', score: this.friendshipScore },
    { name: 'career', score: this.careerScore },
    { name: 'family', score: this.familyScore }
  ];
  
  return areas.reduce((worst, area) => 
    area.score < worst.score ? area : worst
  ).name;
});

// 更新时间戳中间件
compatibilitySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// 实例方法：增加查看次数
compatibilitySchema.methods.incrementViewCount = async function() {
  this.viewCount += 1;
  await this.save();
  return this.viewCount;
};

// 实例方法：增加分享次数
compatibilitySchema.methods.incrementShareCount = async function() {
  this.shareCount += 1;
  await this.save();
  return this.shareCount;
};

// 实例方法：获取配对关系描述
compatibilitySchema.methods.getRelationshipType = function() {
  const overallScore = this.overallScore;
  
  if (overallScore >= 90) return { type: 'perfect', description: '天作之合' };
  if (overallScore >= 80) return { type: 'excellent', description: '极佳配对' };
  if (overallScore >= 70) return { type: 'very_good', description: '非常和谐' };
  if (overallScore >= 60) return { type: 'good', description: '和谐配对' };
  if (overallScore >= 50) return { type: 'moderate', description: '中等配对' };
  if (overallScore >= 40) return { type: 'challenging', description: '有挑战性' };
  return { type: 'difficult', description: '需要努力' };
};

// 静态方法：查找两个星座之间的配对信息
compatibilitySchema.statics.findCompatibility = async function(constellation1Id, constellation2Id) {
  // 尝试两种顺序查询，因为配对关系存储是无序的
  let compatibility = await this.findOne({
    constellation1: constellation1Id,
    constellation2: constellation2Id,
    isPublished: true
  }).populate('constellation1 constellation2');
  
  if (!compatibility) {
    compatibility = await this.findOne({
      constellation1: constellation2Id,
      constellation2: constellation1Id,
      isPublished: true
    }).populate('constellation1 constellation2');
  }
  
  return compatibility;
};

// 静态方法：根据星座名称查找配对信息
compatibilitySchema.statics.findCompatibilityByName = async function(constellation1Name, constellation2Name) {
  // 尝试两种顺序查询
  let compatibility = await this.findOne({
    constellation1Name,
    constellation2Name,
    isPublished: true
  }).populate('constellation1 constellation2');
  
  if (!compatibility) {
    compatibility = await this.findOne({
      constellation1Name: constellation2Name,
      constellation2Name: constellation1Name,
      isPublished: true
    }).populate('constellation1 constellation2');
  }
  
  return compatibility;
};

// 静态方法：获取某个星座的最佳配对
compatibilitySchema.statics.getBestMatches = async function(constellationId, limit = 3) {
  // 查询包含该星座的所有配对信息
  const compatibilities = await this.find({
    $or: [
      { constellation1: constellationId },
      { constellation2: constellationId }
    ],
    isPublished: true
  })
  .populate('constellation1 constellation2')
  .sort({ overallScore: -1 })
  .limit(limit);
  
  return compatibilities;
};

// 静态方法：获取某个星座的最差配对
compatibilitySchema.statics.getWorstMatches = async function(constellationId, limit = 3) {
  // 查询包含该星座的所有配对信息
  const compatibilities = await this.find({
    $or: [
      { constellation1: constellationId },
      { constellation2: constellationId }
    ],
    isPublished: true
  })
  .populate('constellation1 constellation2')
  .sort({ overallScore: 1 })
  .limit(limit);
  
  return compatibilities;
};

// 静态方法：获取配对统计数据
compatibilitySchema.statics.getCompatibilityStats = async function() {
  // 计算平均配对评分
  const avgScores = await this.aggregate([
    { $match: { isPublished: true } },
    {
      $group: {
        _id: null,
        avgOverall: { $avg: '$overallScore' },
        avgLove: { $avg: '$loveScore' },
        avgFriendship: { $avg: '$friendshipScore' },
        avgCareer: { $avg: '$careerScore' },
        avgFamily: { $avg: '$familyScore' },
        count: { $sum: 1 }
      }
    }
  ]);
  
  // 查找最受欢迎的配对
  const mostViewed = await this.find({ isPublished: true })
    .select('constellation1Name constellation2Name viewCount')
    .sort({ viewCount: -1 })
    .limit(5);
  
  return {
    averageScores: avgScores[0] || {},
    mostViewed,
    totalPairs: avgScores[0]?.count || 0
  };
};

// 索引：为常用查询字段创建索引
compatibilitySchema.index({ constellation1Name: 1 });
compatibilitySchema.index({ constellation2Name: 1 });
compatibilitySchema.index({ overallScore: -1 });
compatibilitySchema.index({ loveScore: -1 });
compatibilitySchema.index({ friendshipScore: -1 });
compatibilitySchema.index({ careerScore: -1 });
compatibilitySchema.index({ familyScore: -1 });
compatibilitySchema.index({ isPublished: 1 });

// 创建星座配对模型
const Compatibility = mongoose.model('Compatibility', compatibilitySchema);

module.exports = Compatibility;