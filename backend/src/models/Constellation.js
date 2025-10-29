const mongoose = require('mongoose');

// 星座模式定义
const constellationSchema = new mongoose.Schema({
  // 基本信息
  name: {
    type: String,
    required: [true, '星座名称是必需的'],
    unique: true,
    trim: true
  },
  nameEn: {
    type: String,
    required: [true, '星座英文名称是必需的'],
    unique: true,
    trim: true
  },
  symbol: {
    type: String,
    required: [true, '星座符号是必需的'],
    trim: true
  },
  
  // 日期范围
  startDate: {
    type: String,
    required: [true, '开始日期是必需的'], // 格式: MM-DD
    match: [/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, '开始日期格式不正确']
  },
  endDate: {
    type: String,
    required: [true, '结束日期是必需的'], // 格式: MM-DD
    match: [/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, '结束日期格式不正确']
  },
  
  // 占星属性
  element: {
    type: String,
    required: [true, '元素属性是必需的'],
    enum: ['火', '土', '风', '水']
  },
  quality: {
    type: String,
    required: [true, '本位/固定/变动属性是必需的'],
    enum: ['本位', '固定', '变动']
  },
  rulingPlanet: {
    type: String,
    required: [true, '守护星是必需的']
  },
  
  // 星座描述
  description: {
    type: String,
    required: [true, '星座描述是必需的'],
    trim: true
  },
  personalityTraits: [
    {
      trait: {
        type: String,
        required: [true, '性格特质名称是必需的']
      },
      description: {
        type: String,
        required: [true, '性格特质描述是必需的']
      },
      positive: {
        type: Boolean,
        default: true
      }
    }
  ],
  strengths: [
    {
      type: String,
      required: [true, '优点描述是必需的']
    }
  ],
  weaknesses: [
    {
      type: String,
      required: [true, '缺点描述是必需的']
    }
  ],
  
  // 配对信息
  compatibility: [
    {
      constellation: {
        type: String,
        required: [true, '配对星座名称是必需的']
      },
      rating: {
        type: Number,
        required: [true, '配对评分是必需的'],
        min: 1,
        max: 10
      },
      description: {
        type: String,
        required: [true, '配对描述是必需的']
      }
    }
  ],
  
  // 喜好和适合
  likes: [
    {
      type: String,
      required: [true, '喜好描述是必需的']
    }
  ],
  dislikes: [
    {
      type: String,
      required: [true, '不喜好描述是必需的']
    }
  ],
  
  // 职业和健康
  careerAdvice: {
    type: String,
    trim: true
  },
  healthAdvice: {
    type: String,
    trim: true
  },
  loveAdvice: {
    type: String,
    trim: true
  },
  
  // 数据统计
  viewCount: {
    type: Number,
    default: 0,
    select: false
  },
  favoriteCount: {
    type: Number,
    default: 0,
    select: false
  },
  
  // 图片和媒体
  imageUrl: {
    type: String,
    default: ''
  },
  iconUrl: {
    type: String,
    default: ''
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

// 虚拟属性：计算配对最佳的星座
constellationSchema.virtual('bestMatches').get(function() {
  return this.compatibility
    .filter(item => item.rating >= 8)
    .sort((a, b) => b.rating - a.rating)
    .map(item => item.constellation);
});

// 虚拟属性：计算配对最差的星座
constellationSchema.virtual('worstMatches').get(function() {
  return this.compatibility
    .filter(item => item.rating <= 4)
    .sort((a, b) => a.rating - b.rating)
    .map(item => item.constellation);
});

// 更新时间戳中间件
constellationSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// 实例方法：获取星座日期范围
constellationSchema.methods.getDateRange = function() {
  return {
    start: this.startDate,
    end: this.endDate,
    display: `${this.startDate} - ${this.endDate}`
  };
};

// 实例方法：增加查看次数
constellationSchema.methods.incrementViewCount = async function() {
  this.viewCount += 1;
  await this.save();
  return this.viewCount;
};

// 实例方法：获取星座简短描述
constellationSchema.methods.getShortDescription = function(maxLength = 100) {
  if (this.description.length <= maxLength) {
    return this.description;
  }
  return this.description.substring(0, maxLength) + '...';
};

// 静态方法：根据日期查找对应的星座
constellationSchema.statics.findByDate = function(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const dateString = `${month}-${day}`;
  
  return this.find({ 
    $or: [
      // 正常年份的情况 (开始日期 <= 结束日期)
      {
        startDate: { $lte: dateString },
        endDate: { $gte: dateString }
      },
      // 跨年份的情况 (开始日期 > 结束日期，如摩羯座)
      {
        startDate: { $gte: dateString },
        endDate: { $lte: dateString }
      }
    ]
  });
};

// 静态方法：获取元素类型相同的星座
constellationSchema.statics.findByElement = function(element) {
  return this.find({ element });
};

// 静态方法：获取星座配对信息
constellationSchema.statics.getCompatibility = async function(constellation1Name, constellation2Name) {
  const constellation1 = await this.findOne({ name: constellation1Name });
  if (!constellation1) {
    throw new Error(`未找到星座: ${constellation1Name}`);
  }
  
  const match = constellation1.compatibility.find(
    item => item.constellation === constellation2Name
  );
  
  if (!match) {
    return {
      constellation1: constellation1Name,
      constellation2: constellation2Name,
      rating: 5,
      description: '暂无特定配对信息'
    };
  }
  
  return {
    constellation1: constellation1Name,
    constellation2: constellation2Name,
    rating: match.rating,
    description: match.description
  };
};

// 索引：为常用查询字段创建索引
constellationSchema.index({ name: 1 });
constellationSchema.index({ nameEn: 1 });
constellationSchema.index({ element: 1 });
constellationSchema.index({ quality: 1 });
constellationSchema.index({ rulingPlanet: 1 });

// 创建星座模型
const Constellation = mongoose.model('Constellation', constellationSchema);

module.exports = Constellation;