const { TarotCard, TarotReading, TarotSetting } = require('../models/TarotModel');

// 获取所有塔罗牌卡片
exports.getAllTarotCards = async (req, res) => {
  try {
    const cards = await TarotCard.find().sort({ number: 1 });
    res.status(200).json({
      success: true,
      data: cards,
      message: '获取塔罗牌卡片成功'
    });
  } catch (error) {
    console.error('获取塔罗牌卡片失败:', error);
    res.status(500).json({
      success: false,
      message: '获取塔罗牌卡片失败',
      error: error.message
    });
  }
};

// 根据ID获取塔罗牌卡片详情
exports.getTarotCardById = async (req, res) => {
  try {
    const { id } = req.params;
    const card = await TarotCard.findById(id);
    
    if (!card) {
      return res.status(404).json({
        success: false,
        message: '塔罗牌卡片不存在'
      });
    }
    
    res.status(200).json({
      success: true,
      data: card,
      message: '获取塔罗牌卡片详情成功'
    });
  } catch (error) {
    console.error('获取塔罗牌卡片详情失败:', error);
    res.status(500).json({
      success: false,
      message: '获取塔罗牌卡片详情失败',
      error: error.message
    });
  }
};

// 单张牌抽牌解读
exports.drawSingleCard = async (req, res) => {
  try {
    const { question } = req.body;
    
    // 获取所有塔罗牌
    const allCards = await TarotCard.find();
    
    // 随机抽取一张牌
    const randomIndex = Math.floor(Math.random() * allCards.length);
    const selectedCard = allCards[randomIndex];
    
    // 随机决定正位或逆位 (75%概率正位)
    const isUpright = Math.random() < 0.75;
    const position = isUpright ? 'upright' : 'reversed';
    
    // 根据牌位生成解读
    const cardMeaning = isUpright ? selectedCard.uprightMeaning : selectedCard.reversedMeaning;
    
    // 生成整体解读
    let overallInterpretation = `抽到了${selectedCard.name}（${position === 'upright' ? '正位' : '逆位'}）。${cardMeaning}`;
    
    if (question) {
      overallInterpretation += `\n\n关于你的问题「${question}」，这张牌提示你${isUpright ? '积极面对' : '谨慎思考'}，${cardMeaning.substring(0, cardMeaning.indexOf('。'))}。`;
    }
    
    // 创建抽牌记录
    const reading = new TarotReading({
      userId: req.user ? req.user._id : null,
      readingType: 'single',
      question: question || '',
      cards: [{
        cardId: selectedCard._id,
        position,
        interpretation: cardMeaning
      }],
      overallInterpretation
    });
    
    await reading.save();
    
    res.status(200).json({
      success: true,
      data: {
        reading,
        card: selectedCard
      },
      message: '单张牌抽牌成功'
    });
  } catch (error) {
    console.error('单张牌抽牌失败:', error);
    res.status(500).json({
      success: false,
      message: '单张牌抽牌失败',
      error: error.message
    });
  }
};

// 三张牌抽牌解读（过去、现在、未来）
exports.drawThreeCards = async (req, res) => {
  try {
    const { question } = req.body;
    
    // 获取所有塔罗牌
    const allCards = await TarotCard.find();
    
    // 确保抽取不同的三张牌
    const selectedCardIndices = new Set();
    while (selectedCardIndices.size < 3) {
      selectedCardIndices.add(Math.floor(Math.random() * allCards.length));
    }
    
    const selectedCards = Array.from(selectedCardIndices).map(index => allCards[index]);
    
    // 为每张牌分配位置和解读
    const positions = [
      { name: '过去', meaning: '代表过去的影响和经历' },
      { name: '现在', meaning: '代表当前的状况和挑战' },
      { name: '未来', meaning: '代表未来的趋势和可能' }
    ];
    
    const cardsWithPositions = selectedCards.map((card, index) => {
      // 随机决定正位或逆位 (75%概率正位)
      const isUpright = Math.random() < 0.75;
      const position = isUpright ? 'upright' : 'reversed';
      const cardMeaning = isUpright ? card.uprightMeaning : card.reversedMeaning;
      
      return {
        cardId: card._id,
        position,
        positionMeaning: positions[index].meaning,
        interpretation: `${positions[index].name}：${cardMeaning}`
      };
    });
    
    // 生成整体解读
    let overallInterpretation = `三张牌解读结果：\n\n`;
    overallInterpretation += cardsWithPositions.map((item, index) => {
      const card = selectedCards[index];
      return `${positions[index].name}：${card.name}（${item.position === 'upright' ? '正位' : '逆位'}）\n${item.interpretation}\n`;
    }).join('\n');
    
    overallInterpretation += '\n综合分析：这三张牌共同揭示了一个从过去到未来的发展趋势，建议你关注当前的机会和挑战，为未来做好准备。';
    
    if (question) {
      overallInterpretation += `\n\n关于你的问题「${question}」，牌面提示你回顾过去的经验，把握现在的机会，对未来保持积极的期待。`;
    }
    
    // 创建抽牌记录
    const reading = new TarotReading({
      userId: req.user ? req.user._id : null,
      readingType: 'three',
      question: question || '',
      cards: cardsWithPositions,
      overallInterpretation
    });
    
    await reading.save();
    
    res.status(200).json({
      success: true,
      data: {
        reading,
        cards: selectedCards
      },
      message: '三张牌抽牌成功'
    });
  } catch (error) {
    console.error('三张牌抽牌失败:', error);
    res.status(500).json({
      success: false,
      message: '三张牌抽牌失败',
      error: error.message
    });
  }
};

// 保存抽牌记录
exports.saveReading = async (req, res) => {
  try {
    const { readingId, saveName } = req.body;
    
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: '请先登录'
      });
    }
    
    const reading = await TarotReading.findById(readingId);
    
    if (!reading) {
      return res.status(404).json({
        success: false,
        message: '抽牌记录不存在'
      });
    }
    
    // 更新为已保存
    reading.isSaved = true;
    reading.saveName = saveName || '塔罗牌解读';
    reading.userId = req.user._id;
    
    await reading.save();
    
    res.status(200).json({
      success: true,
      data: reading,
      message: '保存抽牌记录成功'
    });
  } catch (error) {
    console.error('保存抽牌记录失败:', error);
    res.status(500).json({
      success: false,
      message: '保存抽牌记录失败',
      error: error.message
    });
  }
};

// 获取用户保存的抽牌记录
exports.getUserSavedReadings = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: '请先登录'
      });
    }
    
    const readings = await TarotReading.find({ 
      userId: req.user._id, 
      isSaved: true 
    }).populate('cards.cardId').sort({ readingDate: -1 });
    
    res.status(200).json({
      success: true,
      data: readings,
      message: '获取保存的抽牌记录成功'
    });
  } catch (error) {
    console.error('获取保存的抽牌记录失败:', error);
    res.status(500).json({
      success: false,
      message: '获取保存的抽牌记录失败',
      error: error.message
    });
  }
};

// 获取抽牌记录详情
exports.getReadingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const reading = await TarotReading.findById(id).populate('cards.cardId');
    
    if (!reading) {
      return res.status(404).json({
        success: false,
        message: '抽牌记录不存在'
      });
    }
    
    // 如果不是公开记录且不属于当前用户，返回403
    if (reading.userId && (!req.user || reading.userId.toString() !== req.user._id.toString())) {
      return res.status(403).json({
        success: false,
        message: '无权访问该记录'
      });
    }
    
    // 更新浏览次数
    reading.viewCount += 1;
    await reading.save();
    
    res.status(200).json({
      success: true,
      data: reading,
      message: '获取抽牌记录详情成功'
    });
  } catch (error) {
    console.error('获取抽牌记录详情失败:', error);
    res.status(500).json({
      success: false,
      message: '获取抽牌记录详情失败',
      error: error.message
    });
  }
};