const mongoose = require('mongoose');

// 心理测试问题模式定义
const questionSchema = new mongoose.Schema({
  // 问题内容
  content: {
    type: String,
    required: [true, '问题内容是必需的']
  },
  
  // 问题类型
  type: {
    type: String,
    required: [true, '问题类型是必需的'],
    enum: ['single', 'multiple', 'scale', 'text']
  },
  
  // 问题选项（单选/多选题）
  options: [
    {
      text: {
        type: String,
        required: true
      },
      value: {
        type: mongoose.Schema.Types.Mixed,
        required: true
      },
      explanation: {
        type: String
      }
    }
  ],
  
  // 评分范围（量表题）
  scaleMin: {
    type: Number
  },
  scaleMax: {
    type: Number
  },
  scaleLabels: [
    {
      value: {
        type: Number,
        required: true
      },
      label: {
        type: String,
        required: true
      }
    }
  ],
  
  // 问题权重
  weight: {
    type: Number,
    default: 1
  },
  
  // 问题描述或提示
  description: {
    type: String
  }
});

// 心理测试结果模式定义
const resultSchema = new mongoose.Schema({
  // 结果类型或范围
  type: {
    type: String,
    required: [true, '结果类型是必需的']
  },
  
  // 结果名称
  name: {
    type: String,
    required: [true, '结果名称是必需的']
  },
  
  // 结果范围（适用于数值型结果）
  scoreMin: {
    type: Number
  },
  scoreMax: {
    type: Number
  },
  
  // 结果描述
  description: {
    type: String,
    required: [true, '结果描述是必需的']
  },
  
  // 结果特征
  characteristics: [
    {
      type: String,
      required: [true, '特征描述是必需的']
    }
  ],
  
  // 结果建议
  advice: {
    type: String
  },
  
  // 星座关联（如有）
  relatedConstellations: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Constellation'
    }
  ]
});

// 心理测试模式定义
const psychologyTestSchema = new mongoose.Schema({
  // 测试基本信息
  title: {
    type: String,
    required: [true, '测试标题是必需的']
  },
  description: {
    type: String,
    required: [true, '测试描述是必需的']
  },
  
  // 测试类型/分类
  category: {
    type: String,
    required: [true, '测试分类是必需的'],
    enum: ['personality', 'relationship', 'career', 'emotion', 'intelligence', 'other']
  },
  
  // 测试标签
  tags: [
    {
      type: String,
      required: [true, '标签内容是必需的']
    }
  ],
  
  // 测试时长（预计完成时间，单位分钟）
  estimatedTime: {
    type: Number,
    required: [true, '预计完成时间是必需的']
  },
  
  // 测试图片/封面
  coverImage: {
    type: String,
    required: [true, '测试封面图片URL是必需的']
  },
  
  // 测试问题
  questions: [questionSchema],
  
  // 测试结果
  results: [resultSchema],
  
  // 评分方法
  scoringMethod: {
    type: String,
    required: [true, '评分方法是必需的'],
    enum: ['total_score', 'category_score', 'algorithm_based']
  },
  
  // 算法描述（如果是算法评分）
  algorithmDescription: {
    type: String
  },
  
  // 数据统计
  viewCount: {
    type: Number,
    default: 0,
    select: false
  },
  startCount: {
    type: Number,
    default: 0,
    select: false
  },
  completeCount: {
    type: Number,
    default: 0,
    select: false
  },
  averageCompletionTime: {
    type: Number,
    default: 0,
    select: false
  },
  
  // 状态
  isPublished: {
    type: Boolean,
    default: false
  },
  
  // 时间戳
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  publishedAt: {
    type: Date
  }
}, {
  // 模式选项
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 虚拟属性：计算测试完成率
psychologyTestSchema.virtual('completionRate').get(function() {
  if (this.startCount === 0) return 0;
  return Math.round((this.completeCount / this.startCount) * 100);
});

// 虚拟属性：获取问题数量
psychologyTestSchema.virtual('questionCount').get(function() {
  return this.questions.length;
});

// 更新时间戳中间件
psychologyTestSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.isPublished && !this.publishedAt) {
    this.publishedAt = Date.now();
  }
  next();
});

// 实例方法：增加查看次数
psychologyTestSchema.methods.incrementViewCount = async function() {
  this.viewCount += 1;
  await this.save();
  return this.viewCount;
};

// 实例方法：增加开始测试次数
psychologyTestSchema.methods.incrementStartCount = async function() {
  this.startCount += 1;
  await this.save();
  return this.startCount;
};

// 实例方法：增加完成测试次数
psychologyTestSchema.methods.incrementCompleteCount = async function(completionTime) {
  this.completeCount += 1;
  
  // 更新平均完成时间
  if (completionTime && completionTime > 0) {
    // 加权平均计算
    const totalTime = this.averageCompletionTime * (this.completeCount - 1) + completionTime;
    this.averageCompletionTime = totalTime / this.completeCount;
  }
  
  await this.save();
  return { completeCount: this.completeCount, averageTime: this.averageCompletionTime };
};

// 静态方法：获取热门测试
psychologyTestSchema.statics.getPopularTests = function(limit = 10) {
  return this.find({ isPublished: true })
    .sort({ viewCount: -1 })
    .limit(limit)
    .select('title description category coverImage questionCount completionRate');
};

// 静态方法：获取最新测试
psychologyTestSchema.statics.getLatestTests = function(limit = 10) {
  return this.find({ isPublished: true })
    .sort({ publishedAt: -1 })
    .limit(limit)
    .select('title description category coverImage questionCount completionRate');
};

// 静态方法：按分类获取测试
psychologyTestSchema.statics.getTestsByCategory = function(category, limit = 10) {
  return this.find({ 
    isPublished: true,
    category
  })
  .sort({ publishedAt: -1 })
  .limit(limit)
  .select('title description category coverImage questionCount completionRate');
};

// 静态方法：获取测试详情（包含问题）
psychologyTestSchema.statics.getTestWithQuestions = function(testId) {
  return this.findOne({ 
    _id: testId,
    isPublished: true
  })
  .select('title description category tags estimatedTime questions scoringMethod');
};

// 静态方法：搜索测试
psychologyTestSchema.statics.searchTests = function(keyword, limit = 10) {
  return this.find({ 
    isPublished: true,
    $or: [
      { title: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } },
      { tags: { $regex: keyword, $options: 'i' } }
    ]
  })
  .sort({ publishedAt: -1 })
  .limit(limit)
  .select('title description category coverImage questionCount completionRate');
};

// 索引：为常用查询字段创建索引
psychologyTestSchema.index({ title: 1 });
psychologyTestSchema.index({ category: 1 });
psychologyTestSchema.index({ tags: 1 });
psychologyTestSchema.index({ isPublished: 1 });
psychologyTestSchema.index({ viewCount: -1 });
psychologyTestSchema.index({ publishedAt: -1 });

// 创建心理测试模型
const PsychologyTest = mongoose.model('PsychologyTest', psychologyTestSchema);

// 心理测试结果记录模式定义
const testResultSchema = new mongoose.Schema({
  // 关联用户
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // 关联测试
  test: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PsychologyTest',
    required: true
  },
  testTitle: {
    type: String,
    required: true
  },
  
  // 用户回答
  answers: [
    {
      questionId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
      },
      answer: {
        type: mongoose.Schema.Types.Mixed,
        required: true
      },
      answerTime: {
        type: Number
      }
    }
  ],
  
  // 测试结果
  result: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  resultType: {
    type: String,
    required: true
  },
  score: {
    type: Number
  },
  
  // 完成时间统计
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  },
  completionTime: {
    type: Number, // 单位：秒
    required: true
  },
  
  // 结果分享状态
  isShared: {
    type: Boolean,
    default: false
  },
  
  // 时间戳
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// 静态方法：获取用户测试历史
psychologyTestSchema.statics.getUserTestHistory = function(userId, limit = 10) {
  return mongoose.model('TestResult').find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .select('testTitle resultType score completionTime isShared createdAt');
};

// 创建测试结果记录模型
const TestResult = mongoose.model('TestResult', testResultSchema);

module.exports = {
  PsychologyTest,
  TestResult
};