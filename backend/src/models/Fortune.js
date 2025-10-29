const mongoose = require('mongoose');

// 运势模式定义
const fortuneSchema = new mongoose.Schema({
  // 关联的星座
  constellation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Constellation',
    required: [true, '星座引用是必需的']
  },
  constellationName: {
    type: String,
    required: [true, '星座名称是必需的']
  },
  
  // 运势类型和日期
  type: {
    type: String,
    required: [true, '运势类型是必需的'],
    enum: ['daily', 'weekly', 'monthly', 'yearly', 'custom']
  },
  date: {
    type: Date,
    required: [true, '运势日期是必需的']
  },
  
  // 周期信息（用于周/月/年运势）
  periodStart: {
    type: Date
  },
  periodEnd: {
    type: Date
  },
  
  // 综合运势
  overall: {
    score: {
      type: Number,
      required: [true, '综合运势评分是必需的'],
      min: 1,
      max: 10
    },
    summary: {
      type: String,
      required: [true, '综合运势总结是必需的']
    }
  },
  
  // 各领域运势
  love: {
    score: {
      type: Number,
      required: [true, '爱情运势评分是必需的'],
      min: 1,
      max: 10
    },
    description: {
      type: String,
      required: [true, '爱情运势描述是必需的']
    },
    advice: {
      type: String
    }
  },
  career: {
    score: {
      type: Number,
      required: [true, '事业运势评分是必需的'],
      min: 1,
      max: 10
    },
    description: {
      type: String,
      required: [true, '事业运势描述是必需的']
    },
    advice: {
      type: String
    }
  },
  health: {
    score: {
      type: Number,
      required: [true, '健康运势评分是必需的'],
      min: 1,
      max: 10
    },
    description: {
      type: String,
      required: [true, '健康运势描述是必需的']
    },
    advice: {
      type: String
    }
  },
  wealth: {
    score: {
      type: Number,
      required: [true, '财富运势评分是必需的'],
      min: 1,
      max: 10
    },
    description: {
      type: String,
      required: [true, '财富运势描述是必需的']
    },
    advice: {
      type: String
    }
  },
  
  // 幸运数字和颜色
  luckyNumber: {
    type: Number,
    required: [true, '幸运数字是必需的']
  },
  luckyColor: {
    type: String,
    required: [true, '幸运颜色是必需的']
  },
  luckyDirection: {
    type: String,
    required: [true, '幸运方向是必需的']
  },
  
  // 今日提示
  dailyTip: {
    type: String,
    required: function() { return this.type === 'daily'; }
  },
  
  // 宜与忌
  suitableActivities: [
    {
      type: String,
      required: [true, '适宜活动描述是必需的']
    }
  ],
  unsuitableActivities: [
    {
      type: String,
      required: [true, '不适宜活动描述是必需的']
    }
  ],
  
  // 匹配星座（针对爱情运势）
  loveMatches: [
    {
      constellation: {
        type: String,
        required: [true, '匹配星座名称是必需的']
      },
      rating: {
        type: Number,
        required: [true, '匹配评分是必需的'],
        min: 1,
        max: 10
      }
    }
  ],
  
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
  toObject: { virtuals: true }
});

// 虚拟属性：计算最佳领域
fortuneSchema.virtual('bestArea').get(function() {
  const areas = [
    { name: 'overall', score: this.overall.score },
    { name: 'love', score: this.love.score },
    { name: 'career', score: this.career.score },
    { name: 'health', score: this.health.score },
    { name: 'wealth', score: this.wealth.score }
  ];
  
  return areas.reduce((best, area) => 
    area.score > best.score ? area : best
  ).name;
});

// 虚拟属性：计算最差领域
fortuneSchema.virtual('worstArea').get(function() {
  const areas = [
    { name: 'overall', score: this.overall.score },
    { name: 'love', score: this.love.score },
    { name: 'career', score: this.career.score },
    { name: 'health', score: this.health.score },
    { name: 'wealth', score: this.wealth.score }
  ];
  
  return areas.reduce((worst, area) => 
    area.score < worst.score ? area : worst
  ).name;
});

// 更新时间戳中间件
fortuneSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// 实例方法：增加查看次数
fortuneSchema.methods.incrementViewCount = async function() {
  this.viewCount += 1;
  await this.save();
  return this.viewCount;
};

// 实例方法：增加分享次数
fortuneSchema.methods.incrementShareCount = async function() {
  this.shareCount += 1;
  await this.save();
  return this.shareCount;
};

// 静态方法：获取指定星座的最新运势
fortuneSchema.statics.getLatestFortune = function(constellationId, type = 'daily') {
  return this.findOne({
    constellation: constellationId,
    type,
    isPublished: true
  })
  .sort({ date: -1 })
  .populate('constellation', 'name element symbol');
};

// 静态方法：获取指定日期的运势
fortuneSchema.statics.getFortuneByDate = function(constellationId, date, type = 'daily') {
  // 根据类型确定查询条件
  let query = {
    constellation: constellationId,
    type,
    isPublished: true
  };
  
  if (type === 'daily') {
    // 精确匹配日期
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    query.date = { $gte: startOfDay, $lte: endOfDay };
  } else if (type === 'weekly' || type === 'monthly' || type === 'yearly') {
    // 对于周/月/年运势，查询日期范围
    query.$and = [
      { periodStart: { $lte: date } },
      { periodEnd: { $gte: date } }
    ];
  }
  
  return this.findOne(query).populate('constellation', 'name element symbol');
};

// 静态方法：获取星座运势统计
fortuneSchema.statics.getFortuneStats = async function(constellationId) {
  // 获取最近30天的每日运势评分
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const recentFortunes = await this.find({
    constellation: constellationId,
    type: 'daily',
    date: { $gte: thirtyDaysAgo },
    isPublished: true
  }).sort({ date: 1 });
  
  // 计算平均评分
  const averageScores = {
    overall: 0,
    love: 0,
    career: 0,
    health: 0,
    wealth: 0
  };
  
  if (recentFortunes.length > 0) {
    recentFortunes.forEach(fortune => {
      averageScores.overall += fortune.overall.score;
      averageScores.love += fortune.love.score;
      averageScores.career += fortune.career.score;
      averageScores.health += fortune.health.score;
      averageScores.wealth += fortune.wealth.score;
    });
    
    Object.keys(averageScores).forEach(key => {
      averageScores[key] = (averageScores[key] / recentFortunes.length).toFixed(1);
    });
  }
  
  return {
    averageScores,
    recentCount: recentFortunes.length,
    mostFrequentLuckyNumber: getMostFrequentLuckyNumber(recentFortunes)
  };
};

// 辅助函数：获取最常见的幸运数字
function getMostFrequentLuckyNumber(fortunes) {
  const numberMap = {};
  
  fortunes.forEach(fortune => {
    const num = fortune.luckyNumber;
    numberMap[num] = (numberMap[num] || 0) + 1;
  });
  
  let mostFrequent = null;
  let maxCount = 0;
  
  Object.entries(numberMap).forEach(([num, count]) => {
    if (count > maxCount) {
      mostFrequent = parseInt(num);
      maxCount = count;
    }
  });
  
  return mostFrequent;
}

// 索引：为常用查询字段创建索引
fortuneSchema.index({ constellation: 1 });
fortuneSchema.index({ constellationName: 1 });
fortuneSchema.index({ type: 1 });
fortuneSchema.index({ date: -1 });
fortuneSchema.index({ isPublished: 1 });
fortuneSchema.index({ 'constellation': 1, 'type': 1, 'date': -1 });

// 创建运势模型
const Fortune = mongoose.model('Fortune', fortuneSchema);

module.exports = Fortune;