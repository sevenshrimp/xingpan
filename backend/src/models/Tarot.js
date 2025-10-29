const mongoose = require('mongoose');

// 塔罗牌模式定义
const tarotSchema = new mongoose.Schema({
  // 牌的基本信息
  name: {
    type: String,
    required: [true, '塔罗牌名称是必需的'],
    unique: true
  },
  number: {
    type: Number,
    required: [true, '塔罗牌编号是必需的']
  },
  arcana: {
    type: String,
    required: [true, '大阿卡那/小阿卡那分类是必需的'],
    enum: ['major', 'minor']
  },
  
  // 小阿卡那特有属性
  suit: {
    type: String,
    enum: ['wands', 'cups', 'swords', 'pentacles']
  },
  rank: {
    type: String,
    enum: ['ace', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'page', 'knight', 'queen', 'king']
  },
  
  // 牌的象征意义
  keywords: {
    type: [String],
    required: [true, '关键词是必需的']
  },
  description: {
    type: String,
    required: [true, '牌的描述是必需的']
  },
  
  // 正位解析
  upright: {
    meaning: {
      type: String,
      required: [true, '正位含义是必需的']
    },
    love: {
      type: String,
      required: [true, '正位爱情解析是必需的']
    },
    career: {
      type: String,
      required: [true, '正位事业解析是必需的']
    },
    health: {
      type: String,
      required: [true, '正位健康解析是必需的']
    },
    wealth: {
      type: String,
      required: [true, '正位财富解析是必需的']
    },
    advice: {
      type: String,
      required: [true, '正位建议是必需的']
    }
  },
  
  // 逆位解析
  reversed: {
    meaning: {
      type: String,
      required: [true, '逆位含义是必需的']
    },
    love: {
      type: String,
      required: [true, '逆位爱情解析是必需的']
    },
    career: {
      type: String,
      required: [true, '逆位事业解析是必需的']
    },
    health: {
      type: String,
      required: [true, '逆位健康解析是必需的']
    },
    wealth: {
      type: String,
      required: [true, '逆位财富解析是必需的']
    },
    advice: {
      type: String,
      required: [true, '逆位建议是必需的']
    }
  },
  
  // 牌的象征元素
  elements: {
    type: [String],
    default: []
  },
  
  // 对应的星座（如有）
  relatedConstellations: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Constellation'
    }
  ],
  
  // 牌的图像信息
  image: {
    url: {
      type: String,
      required: [true, '牌面图片URL是必需的']
    },
    uprightDescription: {
      type: String,
      required: [true, '正位图像描述是必需的']
    },
    reversedDescription: {
      type: String,
      required: [true, '逆位图像描述是必需的']
    }
  },
  
  // 数据统计
  drawCount: {
    type: Number,
    default: 0,
    select: false
  },
  viewCount: {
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

// 虚拟属性：判断是否为宫廷牌（小阿卡那的页面、骑士、王后、国王）
tarotSchema.virtual('isCourtCard').get(function() {
  return this.arcana === 'minor' && 
    ['page', 'knight', 'queen', 'king'].includes(this.rank);
});

// 虚拟属性：获取完整名称（包含编号、名称、牌组）
tarotSchema.virtual('fullName').get(function() {
  let result = `#${this.number} ${this.name}`;
  if (this.arcana === 'minor') {
    const suitNames = {
      wands: '权杖',
      cups: '圣杯',
      swords: '宝剑',
      pentacles: '星币'
    };
    result += ` (${suitNames[this.suit]})`;
  }
  return result;
});

// 更新时间戳中间件
tarotSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// 实例方法：增加抽牌次数
fortuneSchema.methods.incrementDrawCount = async function() {
  this.drawCount += 1;
  await this.save();
  return this.drawCount;
};

// 实例方法：增加查看次数
fortuneSchema.methods.incrementViewCount = async function() {
  this.viewCount += 1;
  await this.save();
  return this.viewCount;
};

// 实例方法：获取特定问题的解析
fortuneSchema.methods.getInterpretation = function(questionType, position) {
  const orientation = position === 'reversed' ? 'reversed' : 'upright';
  
  // 根据问题类型返回相应的解析
  switch(questionType) {
    case 'love':
      return {
        basic: this[orientation].meaning,
        specific: this[orientation].love,
        advice: this[orientation].advice
      };
    case 'career':
      return {
        basic: this[orientation].meaning,
        specific: this[orientation].career,
        advice: this[orientation].advice
      };
    case 'health':
      return {
        basic: this[orientation].meaning,
        specific: this[orientation].health,
        advice: this[orientation].advice
      };
    case 'wealth':
      return {
        basic: this[orientation].meaning,
        specific: this[orientation].wealth,
        advice: this[orientation].advice
      };
    default:
      return {
        basic: this[orientation].meaning,
        advice: this[orientation].advice
      };
  }
};

// 静态方法：获取所有塔罗牌
fortuneSchema.statics.getAllCards = function(options = {}) {
  const query = {
    isPublished: true
  };
  
  if (options.arcana) {
    query.arcana = options.arcana;
  }
  
  if (options.suit) {
    query.suit = options.suit;
  }
  
  return this.find(query)
    .sort({ arcana: 1, number: 1 })
    .select('-drawCount -viewCount -createdAt -updatedAt');
};

// 静态方法：获取大阿卡那牌
fortuneSchema.statics.getMajorArcana = function() {
  return this.find({
    arcana: 'major',
    isPublished: true
  })
  .sort({ number: 1 })
  .select('-drawCount -viewCount -createdAt -updatedAt');
};

// 静态方法：获取小阿卡那牌
fortuneSchema.statics.getMinorArcana = function(suit = null) {
  const query = {
    arcana: 'minor',
    isPublished: true
  };
  
  if (suit) {
    query.suit = suit;
  }
  
  return this.find(query)
    .sort({ suit: 1, number: 1 })
    .select('-drawCount -viewCount -createdAt -updatedAt');
};

// 静态方法：随机抽取指定数量的牌
fortuneSchema.statics.drawRandomCards = async function(count = 1, options = {}) {
  // 构建查询条件
  const query = {
    isPublished: true
  };
  
  if (options.arcana) {
    query.arcana = options.arcana;
  }
  
  if (options.excludeCards && options.excludeCards.length > 0) {
    query._id = { $nin: options.excludeCards };
  }
  
  // 获取符合条件的所有牌ID
  const cards = await this.find(query, '_id');
  const cardIds = cards.map(card => card._id);
  
  // 洗牌算法打乱顺序
  const shuffledIds = shuffleArray(cardIds);
  
  // 选择前count张牌
  const selectedIds = shuffledIds.slice(0, Math.min(count, shuffledIds.length));
  
  // 查询选中的牌的完整信息
  const selectedCards = await this.find({ _id: { $in: selectedIds } })
    .select('-drawCount -viewCount -createdAt -updatedAt');
  
  // 为每张牌增加抽牌次数
  for (const card of selectedCards) {
    await card.incrementDrawCount();
  }
  
  // 随机决定每张牌的位置（正位或逆位）
  return selectedCards.map(card => ({
    card,
    position: Math.random() > 0.7 ? 'reversed' : 'upright' // 30%概率逆位
  }));
};

// 静态方法：获取最常被抽到的牌
fortuneSchema.statics.getMostDrawnCards = function(limit = 10) {
  return this.find({ isPublished: true })
    .sort({ drawCount: -1 })
    .limit(limit)
    .select('-createdAt -updatedAt');
};

// 辅助函数：洗牌算法
function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// 索引：为常用查询字段创建索引
tarotSchema.index({ name: 1, unique: true });
tarotSchema.index({ number: 1 });
tarotSchema.index({ arcana: 1 });
tarotSchema.index({ suit: 1 });
tarotSchema.index({ isPublished: 1 });
tarotSchema.index({ keywords: 1 });

// 创建塔罗牌模型
const Tarot = mongoose.model('Tarot', tarotSchema);

module.exports = Tarot;