const mongoose = require('mongoose');

// 塔罗牌卡片模型
const tarotCardSchema = new mongoose.Schema({
  // 卡片编号
  number: {
    type: Number,
    required: true,
    unique: true
  },
  
  // 卡片名称
  name: {
    type: String,
    required: true,
    trim: true
  },
  
  // 英文名称
  englishName: {
    type: String,
    required: true,
    trim: true
  },
  
  // 卡片类型 (major: 大阿卡那, minor: 小阿卡那)
  type: {
    type: String,
    required: true,
    enum: ['major', 'minor']
  },
  
  // 小阿卡那所属花色 (仅小阿卡那有值)
  suit: {
    type: String,
    enum: ['wands', 'cups', 'swords', 'pentacles', null],
    default: null
  },
  
  // 图片URL
  imageUrl: {
    type: String,
    required: true,
    trim: true
  },
  
  // 正位含义
  uprightMeaning: {
    type: String,
    required: true,
    trim: true
  },
  
  // 逆位含义
  reversedMeaning: {
    type: String,
    required: true,
    trim: true
  },
  
  // 爱情含义
  loveMeaning: {
    type: String,
    required: true,
    trim: true
  },
  
  // 事业含义
  careerMeaning: {
    type: String,
    required: true,
    trim: true
  },
  
  // 财运含义
  wealthMeaning: {
    type: String,
    required: true,
    trim: true
  },
  
  // 健康含义
  healthMeaning: {
    type: String,
    required: true,
    trim: true
  },
  
  // 关键词
  keywords: [
    {
      type: String,
      trim: true
    }
  ],
  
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

// 更新updatedAt字段的中间件
tarotCardSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// 塔罗牌抽牌记录模型
const tarotReadingSchema = new mongoose.Schema({
  // 用户ID (可选，匿名用户为null)
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  
  // 抽牌类型 (single: 单张牌, three: 三张牌, celtic: 凯尔特十字)
  readingType: {
    type: String,
    required: true,
    enum: ['single', 'three', 'celtic']
  },
  
  // 问题描述 (可选)
  question: {
    type: String,
    trim: true,
    default: ''
  },
  
  // 抽中的卡片
  cards: [
    {
      cardId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TarotCard',
        required: true
      },
      position: {
        type: String,
        required: true,
        enum: ['upright', 'reversed']
      },
      // 三张牌和凯尔特十字中的位置含义
      positionMeaning: {
        type: String,
        trim: true
      },
      // 该卡片在本次解读中的具体含义
      interpretation: {
        type: String,
        trim: true
      }
    }
  ],
  
  // 整体解读结果
  overallInterpretation: {
    type: String,
    required: true,
    trim: true
  },
  
  // 抽牌日期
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

// 塔罗牌解读设置模型
const tarotSettingSchema = new mongoose.Schema({
  // 解读类型名称
  type: {
    type: String,
    required: true,
    unique: true
  },
  
  // 解读类型描述
  description: {
    type: String,
    required: true,
    trim: true
  },
  
  // 卡片位置含义 (针对多张牌的情况)
  positions: [
    {
      name: {
        type: String,
        required: true,
        trim: true
      },
      meaning: {
        type: String,
        required: true,
        trim: true
      }
    }
  ],
  
  // 是否启用
  isActive: {
    type: Boolean,
    default: true
  }
});

// 导出模型
const TarotCard = mongoose.model('TarotCard', tarotCardSchema);
const TarotReading = mongoose.model('TarotReading', tarotReadingSchema);
const TarotSetting = mongoose.model('TarotSetting', tarotSettingSchema);

module.exports = {
  TarotCard,
  TarotReading,
  TarotSetting
};