// 塔罗牌模拟数据
export const mockTarotCards = [
  // 大阿卡那牌
  {
    _id: 'tarot_001',
    number: 0,
    name: '愚者',
    type: 'major',
    element: '风',
    uprightMeaning: '新的开始、冒险、自由、纯真、直觉、信任。代表一段新的旅程即将开始，充满无限可能和机遇。',
    reversedMeaning: '鲁莽、无知、风险、不负责任、迷茫。提醒你要更加谨慎，避免盲目行动或忽视警告。',
    image: 'tarot_fool.png',
    description: '愚者代表无限的潜能和开始，是塔罗牌之旅的起点。'
  },
  {
    _id: 'tarot_002',
    number: 1,
    name: '魔术师',
    type: 'major',
    element: '风',
    uprightMeaning: '创造力、意志力、技能、沟通、机会。代表你有能力将想法转化为现实，利用身边的资源创造成功。',
    reversedMeaning: '操纵、欺骗、缺乏计划、技能不足。提醒你要诚实正直，避免利用他人或过度自信。',
    image: 'tarot_magician.png',
    description: '魔术师代表创造力和意志力，展示了将想法变为现实的能力。'
  },
  {
    _id: 'tarot_003',
    number: 2,
    name: '女祭司',
    type: 'major',
    element: '水',
    uprightMeaning: '直觉、潜意识、神秘、内省、知识。代表你的内在智慧和直觉能力，提醒你倾听内心的声音。',
    reversedMeaning: '无知、隐藏、情绪混乱、直觉被忽视。警告你不要忽视直觉或被表面现象所迷惑。',
    image: 'tarot_priestess.png',
    description: '女祭司代表内在的智慧和直觉，象征着隐藏的知识和神秘的力量。'
  },
  {
    _id: 'tarot_004',
    number: 3,
    name: '女皇',
    type: 'major',
    element: '土',
    uprightMeaning: '丰饶、母性、创造力、富足、享受、自然。代表富足和创造，象征着生命的滋养和成长。',
    reversedMeaning: '过度放纵、依赖、缺乏自律、创造力受阻。提醒你要保持平衡，避免过度消费或依赖他人。',
    image: 'tarot_empress.png',
    description: '女皇代表丰饶和母性，象征着生命的创造和滋养之力。'
  },
  {
    _id: 'tarot_005',
    number: 4,
    name: '皇帝',
    type: 'major',
    element: '火',
    uprightMeaning: '权威、控制、结构、领导力、保护、稳定。代表权力和控制，象征着秩序和稳定。',
    reversedMeaning: '专制、控制欲、僵化、缺乏灵活性。警告你不要过于独裁或顽固不化。',
    image: 'tarot_emperor.png',
    description: '皇帝代表权威和领导力，象征着秩序和结构的建立。'
  },
  {
    _id: 'tarot_006',
    number: 5,
    name: '教皇',
    type: 'major',
    element: '土',
    uprightMeaning: '传统、指导、信仰、教育、精神、团体。代表精神指导和传统价值观，象征着集体智慧。',
    reversedMeaning: '教条、僵化、盲目信仰、缺乏独立性。提醒你要保持独立思考，不要盲目跟随。',
    image: 'tarot_pope.png',
    description: '教皇代表精神指导和传统，象征着集体智慧和价值观。'
  },
  {
    _id: 'tarot_007',
    number: 6,
    name: '恋人',
    type: 'major',
    element: '风',
    uprightMeaning: '爱情、关系、选择、和谐、吸引力、合作。代表重要的选择和情感连接，象征着心灵的契合。',
    reversedMeaning: '冲突、选择困难、关系破裂、不和谐。提醒你要谨慎选择，解决关系中的问题。',
    image: 'tarot_lovers.png',
    description: '恋人代表情感连接和重要选择，象征着心灵的契合和合作。'
  },
  {
    _id: 'tarot_008',
    number: 7,
    name: '战车',
    type: 'major',
    element: '水',
    uprightMeaning: '胜利、控制、勇气、动力、决心、成功。代表克服困难的勇气和决心，象征着意志的力量。',
    reversedMeaning: '冲突、失控、缺乏方向、失败。警告你要控制情绪，避免冲动行事。',
    image: 'tarot_chariot.png',
    description: '战车代表勇气和决心，象征着通过意志力克服障碍。'
  },
  {
    _id: 'tarot_009',
    number: 8,
    name: '力量',
    type: 'major',
    element: '火',
    uprightMeaning: '勇气、力量、自信、耐心、控制、温柔。代表内在的力量和勇气，象征着爱与耐心的力量。',
    reversedMeaning: '软弱、恐惧、缺乏自信、失控。提醒你要相信自己的能力，面对挑战。',
    image: 'tarot_strength.png',
    description: '力量代表内在的勇气和自信，象征着通过爱与耐心展现真正的力量。'
  },
  {
    _id: 'tarot_010',
    number: 9,
    name: '隐士',
    type: 'major',
    element: '土',
    uprightMeaning: '内省、孤独、智慧、指导、自我发现、反思。代表内在的探索和自我发现，象征着智慧的寻求。',
    reversedMeaning: '孤立、寂寞、缺乏方向、过度思考。提醒你要平衡独处和社交，避免过度孤立。',
    image: 'tarot_hermit.png',
    description: '隐士代表内省和自我发现，象征着在孤独中寻求智慧和真理。'
  },
  // 小阿卡那牌 - 权杖
  {
    _id: 'tarot_011',
    number: 1,
    name: '权杖一',
    type: 'minor',
    suit: '权杖',
    element: '火',
    uprightMeaning: '新开始、创造力、灵感、行动、潜力、热情。代表新的机会和创意的开始，充满活力和可能性。',
    reversedMeaning: '延迟、缺乏热情、创造力受阻、计划搁置。提醒你要找到激情，重新点燃创造力。',
    image: 'tarot_wand1.png',
    description: '权杖一代表新的创意和行动的开始，象征着热情和潜力。'
  },
  {
    _id: 'tarot_012',
    number: 2,
    name: '权杖二',
    type: 'minor',
    suit: '权杖',
    element: '火',
    uprightMeaning: '决策、选择、规划、权力、平衡、进展。代表需要做出重要决策，平衡不同的选择。',
    reversedMeaning: '犹豫、僵局、缺乏方向、选择困难。警告你不要拖延决策，需要明确方向。',
    image: 'tarot_wand2.png',
    description: '权杖二代表决策和规划，象征着在不同选择间寻找平衡。'
  },
  {
    _id: 'tarot_013',
    number: 3,
    name: '权杖三',
    type: 'minor',
    suit: '权杖',
    element: '火',
    uprightMeaning: '远见、探索、计划、进步、扩张、成就。代表对未来的规划和展望，象征着成长和扩张。',
    reversedMeaning: '短视、缺乏计划、停滞、挫折。提醒你要制定长远计划，避免目光短浅。',
    image: 'tarot_wand3.png',
    description: '权杖三代表远见和规划，象征着对未来的展望和探索。'
  },
  // 小阿卡那牌 - 圣杯
  {
    _id: 'tarot_014',
    number: 1,
    name: '圣杯一',
    type: 'minor',
    suit: '圣杯',
    element: '水',
    uprightMeaning: '爱、新关系、情感满足、喜悦、直觉、新开始。代表情感的新开始和满足，象征着爱的流动。',
    reversedMeaning: '情感冷漠、关系问题、失望、不平衡。提醒你要关注情感需求，避免忽视内心感受。',
    image: 'tarot_cup1.png',
    description: '圣杯一代表情感的新开始和满足，象征着爱的流动和喜悦。'
  },
  {
    _id: 'tarot_015',
    number: 2,
    name: '圣杯二',
    type: 'minor',
    suit: '圣杯',
    element: '水',
    uprightMeaning: '合作、和谐、爱情、友谊、互惠、平衡。代表平等和和谐的关系，象征着相互理解和支持。',
    reversedMeaning: '冲突、不平等、关系紧张、缺乏沟通。警告你要关注关系中的不平等，加强沟通。',
    image: 'tarot_cup2.png',
    description: '圣杯二代表和谐的关系和合作，象征着相互理解和情感交流。'
  },
  {
    _id: 'tarot_016',
    number: 3,
    name: '圣杯三',
    type: 'minor',
    suit: '圣杯',
    element: '水',
    uprightMeaning: '庆祝、友谊、合作、团队、喜悦、共享。代表友谊和团队合作的喜悦，象征着共同分享的快乐。',
    reversedMeaning: '嫉妒、冲突、不和谐、分裂。提醒你要关注团队和谐，避免嫉妒和冲突。',
    image: 'tarot_cup3.png',
    description: '圣杯三代表庆祝和友谊，象征着团队合作和共享的喜悦。'
  },
  // 小阿卡那牌 - 宝剑
  {
    _id: 'tarot_017',
    number: 1,
    name: '宝剑一',
    type: 'minor',
    suit: '宝剑',
    element: '风',
    uprightMeaning: '思想、理智、新想法、清晰、决定、真相。代表清晰的思维和决定，象征着真相和洞察力。',
    reversedMeaning: '混乱、误解、错误决定、欺骗、冲突。警告你要避免冲动决定，澄清误解。',
    image: 'tarot_sword1.png',
    description: '宝剑一代表清晰的思维和决定，象征着真相和洞察力。'
  },
  {
    _id: 'tarot_018',
    number: 2,
    name: '宝剑二',
    type: 'minor',
    suit: '宝剑',
    element: '风',
    uprightMeaning: '平衡、选择、犹豫、中立、和谐、和平。代表需要在不同选择间保持平衡，做出明智决定。',
    reversedMeaning: '僵局、冲突、犹豫、逃避、不平衡。提醒你要面对问题，做出决定，避免逃避。',
    image: 'tarot_sword2.png',
    description: '宝剑二代表在选择中寻求平衡，象征着需要做出明智的决定。'
  },
  // 小阿卡那牌 - 星币
  {
    _id: 'tarot_019',
    number: 1,
    name: '星币一',
    type: 'minor',
    suit: '星币',
    element: '土',
    uprightMeaning: '财富、物质、新机会、基础、安全、繁荣。代表物质和财务的新开始，象征着财富和安全。',
    reversedMeaning: '财务问题、浪费、机会错失、不安全感。警告你要注意财务状况，避免浪费和冲动消费。',
    image: 'tarot_pentacle1.png',
    description: '星币一代表物质和财务的新开始，象征着财富和安全。'
  },
  {
    _id: 'tarot_020',
    number: 2,
    name: '星币二',
    type: 'minor',
    suit: '星币',
    element: '土',
    uprightMeaning: '平衡、灵活性、财务管理、资源调配、适应。代表需要平衡不同的财务需求，灵活管理资源。',
    reversedMeaning: '财务压力、不平衡、资源浪费、不稳定。提醒你要更好地管理财务，避免资源浪费。',
    image: 'tarot_pentacle2.png',
    description: '星币二代表财务平衡和资源管理，象征着需要灵活应对财务状况。'
  }
];

// 塔罗牌解读历史记录
export const mockTarotReadings = [
  {
    _id: 'reading_001',
    userId: null,
    readingType: 'single',
    question: '我的职业发展会如何？',
    cards: [
      {
        cardId: 'tarot_002',
        position: 'upright',
        interpretation: '创造力、意志力、技能、沟通、机会。代表你有能力将想法转化为现实，利用身边的资源创造成功。'
      }
    ],
    overallInterpretation: '抽到了魔术师（正位）。创造力、意志力、技能、沟通、机会。代表你有能力将想法转化为现实，利用身边的资源创造成功。\n\n关于你的问题「我的职业发展会如何？」，这张牌提示你积极面对，创造力、意志力、技能、沟通、机会。',
    readingDate: new Date('2024-01-15'),
    viewCount: 3,
    isSaved: false
  },
  {
    _id: 'reading_002',
    userId: null,
    readingType: 'three',
    question: '我与伴侣的关系会如何发展？',
    cards: [
      {
        cardId: 'tarot_010',
        position: 'reversed',
        positionMeaning: '代表过去的影响和经历',
        interpretation: '过去：孤立、寂寞、缺乏方向、过度思考。提醒你要平衡独处和社交，避免过度孤立。'
      },
      {
        cardId: 'tarot_015',
        position: 'upright',
        positionMeaning: '代表当前的状况和挑战',
        interpretation: '现在：合作、和谐、爱情、友谊、互惠、平衡。代表平等和和谐的关系，象征着相互理解和支持。'
      },
      {
        cardId: 'tarot_007',
        position: 'upright',
        positionMeaning: '代表未来的趋势和可能',
        interpretation: '未来：爱情、关系、选择、和谐、吸引力、合作。代表重要的选择和情感连接，象征着心灵的契合。'
      }
    ],
    overallInterpretation: '三张牌解读结果：\n\n过去：隐士（逆位）\n过去：孤立、寂寞、缺乏方向、过度思考。提醒你要平衡独处和社交，避免过度孤立。\n\n现在：圣杯二（正位）\n现在：合作、和谐、爱情、友谊、互惠、平衡。代表平等和和谐的关系，象征着相互理解和支持。\n\n未来：恋人（正位）\n未来：爱情、关系、选择、和谐、吸引力、合作。代表重要的选择和情感连接，象征着心灵的契合。\n\n综合分析：这三张牌共同揭示了一个从过去到未来的发展趋势，建议你关注当前的机会和挑战，为未来做好准备。\n\n关于你的问题「我与伴侣的关系会如何发展？」，牌面提示你回顾过去的经验，把握现在的机会，对未来保持积极的期待。',
    readingDate: new Date('2024-01-10'),
    viewCount: 5,
    isSaved: false
  },
  {
    _id: 'reading_003',
    userId: null,
    readingType: 'single',
    question: '我应该接受新的工作机会吗？',
    cards: [
      {
        cardId: 'tarot_001',
        position: 'upright',
        interpretation: '新的开始、冒险、自由、纯真、直觉、信任。代表一段新的旅程即将开始，充满无限可能和机遇。'
      }
    ],
    overallInterpretation: '抽到了愚者（正位）。新的开始、冒险、自由、纯真、直觉、信任。代表一段新的旅程即将开始，充满无限可能和机遇。\n\n关于你的问题「我应该接受新的工作机会吗？」，这张牌提示你积极面对，新的开始、冒险、自由、纯真、直觉、信任。',
    readingDate: new Date('2024-01-05'),
    viewCount: 2,
    isSaved: false
  }
];

// 获取指定类型的塔罗牌
export const getTarotCardsByType = (type) => {
  if (type === 'major') {
    return mockTarotCards.filter(card => card.type === 'major');
  } else if (type === 'minor') {
    return mockTarotCards.filter(card => card.type === 'minor');
  }
  return mockTarotCards;
};

// 获取指定牌组的塔罗牌
export const getTarotCardsBySuit = (suit) => {
  return mockTarotCards.filter(card => card.suit === suit);
};

// 获取指定元素的塔罗牌
export const getTarotCardsByElement = (element) => {
  return mockTarotCards.filter(card => card.element === element);
};

// 根据ID获取塔罗牌
export const getTarotCardById = (id) => {
  return mockTarotCards.find(card => card._id === id);
};

// 生成随机抽牌结果
export const generateRandomReading = (type = 'single', question = '') => {
  if (type === 'single') {
    const randomIndex = Math.floor(Math.random() * mockTarotCards.length);
    const selectedCard = mockTarotCards[randomIndex];
    const isUpright = Math.random() < 0.75;
    const position = isUpright ? 'upright' : 'reversed';
    const cardMeaning = isUpright ? selectedCard.uprightMeaning : selectedCard.reversedMeaning;
    
    return {
      _id: `reading_${Date.now()}`,
      readingType: 'single',
      question,
      cards: [{
        cardId: selectedCard._id,
        position,
        interpretation: cardMeaning
      }],
      overallInterpretation: `抽到了${selectedCard.name}（${position === 'upright' ? '正位' : '逆位'}）。${cardMeaning}`,
      readingDate: new Date(),
      card: selectedCard
    };
  }
  
  // 三张牌抽牌
  const selectedCardIndices = new Set();
  while (selectedCardIndices.size < 3) {
    selectedCardIndices.add(Math.floor(Math.random() * mockTarotCards.length));
  }
  
  const selectedCards = Array.from(selectedCardIndices).map(index => mockTarotCards[index]);
  const positions = ['过去', '现在', '未来'];
  
  const cardsWithPositions = selectedCards.map((card, index) => {
    const isUpright = Math.random() < 0.75;
    const position = isUpright ? 'upright' : 'reversed';
    const cardMeaning = isUpright ? card.uprightMeaning : card.reversedMeaning;
    
    return {
      cardId: card._id,
      position,
      interpretation: `${positions[index]}：${cardMeaning}`,
      card
    };
  });
  
  return {
    _id: `reading_${Date.now()}`,
    readingType: 'three',
    question,
    cards: cardsWithPositions,
    overallInterpretation: `三张牌解读：${positions.map((pos, i) => `\n${pos}：${selectedCards[i].name}（${cardsWithPositions[i].position === 'upright' ? '正位' : '逆位'}）`).join('')}`,
    readingDate: new Date()
  };
};