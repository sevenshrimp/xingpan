const mongoose = require('mongoose');

// 运势模式枚举
const FortuneType = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly'
};

// 运势评分枚举
const FortuneScore = {
  VERY_LOW: 1,
  LOW: 2,
  AVERAGE: 3,
  HIGH: 4,
  VERY_HIGH: 5
};

// 运势详情子文档结构
const FortuneDetailSchema = new mongoose.Schema({
  // 爱情运势
  love: {
    score: {
      type: Number,
      enum: Object.values(FortuneScore),
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  // 事业运势
  career: {
    score: {
      type: Number,
      enum: Object.values(FortuneScore),
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  // 财运
  money: {
    score: {
      type: Number,
      enum: Object.values(FortuneScore),
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  // 健康运势
  health: {
    score: {
      type: Number,
      enum: Object.values(FortuneScore),
      required: true
    },
    description: {
      type: String,
      required: true
    }
  },
  // 总体运势
  overall: {
    score: {
      type: Number,
      enum: Object.values(FortuneScore),
      required: true
    },
    description: {
      type: String,
      required: true
    }
  }
}, { _id: false });

// 运势主文档结构
const FortuneSchema = new mongoose.Schema({
  // 关联的星座ID
  constellation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Constellation',
    required: true,
    index: true
  },
  // 星座名称（冗余字段，方便查询）
  constellationName: {
    type: String,
    required: true,
    index: true
  },
  // 运势类型
  type: {
    type: String,
    enum: Object.values(FortuneType),
    required: true,
    index: true
  },
  // 运势日期（对于日运）
  date: {
    type: Date,
    required: function() { return this.type === FortuneType.DAILY; },
    index: true
  },
  // 周数（对于周运，格式：YYYY-WW）
  week: {
    type: String,
    required: function() { return this.type === FortuneType.WEEKLY; },
    index: true
  },
  // 月份（对于月运，格式：YYYY-MM）
  month: {
    type: String,
    required: function() { return this.type === FortuneType.MONTHLY; },
    index: true
  },
  // 运势标题
  title: {
    type: String,
    required: true
  },
  // 运势概述
  overview: {
    type: String,
    required: true
  },
  // 运势详情
  details: {
    type: FortuneDetailSchema,
    required: true
  },
  // 幸运数字
  luckyNumbers: [{
    type: Number,
    min: 1,
    max: 100
  }],
  // 幸运颜色
  luckyColor: {
    type: String,
    required: true
  },
  // 今日建议
  advice: {
    type: String,
    required: true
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
  },
  // 浏览次数
  views: {
    type: Number,
    default: 0
  }
});

// 创建复合索引，确保每个星座每天/周/月只有一条运势
FortuneSchema.index({ constellation: 1, type: 1, date: 1 }, { unique: true, partialFilterExpression: { type: FortuneType.DAILY } });
FortuneSchema.index({ constellation: 1, type: 1, week: 1 }, { unique: true, partialFilterExpression: { type: FortuneType.WEEKLY } });
FortuneSchema.index({ constellation: 1, type: 1, month: 1 }, { unique: true, partialFilterExpression: { type: FortuneType.MONTHLY } });

// 静态方法：获取指定星座的最新每日运势
FortuneSchema.statics.getLatestDailyFortune = async function(constellationId) {
  return await this.findOne({ 
    constellation: constellationId, 
    type: FortuneType.DAILY 
  }) 
  .sort({ date: -1 }) 
  .exec();
};

// 静态方法：获取指定星座的最新每周运势
FortuneSchema.statics.getLatestWeeklyFortune = async function(constellationId) {
  return await this.findOne({ 
    constellation: constellationId, 
    type: FortuneType.WEEKLY 
  }) 
  .sort({ week: -1 }) 
  .exec();
};

// 静态方法：获取指定星座的最新每月运势
FortuneSchema.statics.getLatestMonthlyFortune = async function(constellationId) {
  return await this.findOne({ 
    constellation: constellationId, 
    type: FortuneType.MONTHLY 
  }) 
  .sort({ month: -1 }) 
  .exec();
};

// 静态方法：获取所有星座的当日运势
FortuneSchema.statics.getTodaysFortunes = async function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return await this.find({ 
    type: FortuneType.DAILY, 
    date: today 
  }) 
  .populate('constellation', 'name symbol element')
  .sort({ 'details.overall.score': -1 })
  .exec();
};

// 更新浏览次数
FortuneSchema.methods.incrementViews = async function() {
  this.views += 1;
  await this.save();
};

// 导出模型
const Fortune = mongoose.model('Fortune', FortuneSchema);

// 导出枚举常量
module.exports = {
  Fortune,
  FortuneType,
  FortuneScore
};