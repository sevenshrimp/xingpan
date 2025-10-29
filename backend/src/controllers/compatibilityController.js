const { Constellation } = require('../models/ConstellationModel');
const { Compatibility, CompatibilityRecord } = require('../models/CompatibilityModel');

// 获取两个星座的配对分析
exports.getConstellationCompatibility = async (req, res) => {
  try {
    const { constellation1Id, constellation2Id } = req.params;
    
    // 验证星座ID
    const constellation1 = await Constellation.findById(constellation1Id);
    const constellation2 = await Constellation.findById(constellation2Id);
    
    if (!constellation1 || !constellation2) {
      return res.status(404).json({
        success: false,
        message: '星座信息不存在'
      });
    }
    
    // 查询配对数据
    let compatibility = await Compatibility.findOne({
      $or: [
        { constellation1: constellation1Id, constellation2: constellation2Id },
        { constellation1: constellation2Id, constellation2: constellation1Id }
      ]
    });
    
    // 如果没有找到配对数据，生成配对分析
    if (!compatibility) {
      compatibility = await generateCompatibilityAnalysis(constellation1, constellation2);
    }
    
    // 创建配对记录
    const record = new CompatibilityRecord({
      userId: req.user ? req.user._id : null,
      constellation1: constellation1Id,
      constellation2: constellation2Id,
      compatibilityId: compatibility._id
    });
    
    await record.save();
    
    res.status(200).json({
      success: true,
      data: {
        compatibility,
        constellation1,
        constellation2
      },
      message: '获取星座配对分析成功'
    });
  } catch (error) {
    console.error('获取星座配对分析失败:', error);
    res.status(500).json({
      success: false,
      message: '获取星座配对分析失败',
      error: error.message
    });
  }
};

// 获取星座与所有星座的配对分析概览
exports.getCompatibilityOverview = async (req, res) => {
  try {
    const { constellationId } = req.params;
    
    // 验证星座ID
    const constellation = await Constellation.findById(constellationId);
    
    if (!constellation) {
      return res.status(404).json({
        success: false,
        message: '星座信息不存在'
      });
    }
    
    // 获取所有星座
    const allConstellations = await Constellation.find();
    
    // 准备结果数组
    const overviewResults = [];
    
    for (const otherConstellation of allConstellations) {
      if (otherConstellation._id.toString() === constellationId) {
        // 跳过自己与自己的配对
        overviewResults.push({
          constellationId: otherConstellation._id,
          constellationName: otherConstellation.name,
          overallScore: 100,
          loveScore: 100,
          friendshipScore: 100,
          careerScore: 100,
          isSelf: true
        });
        continue;
      }
      
      // 查询配对数据
      let compatibility = await Compatibility.findOne({
        $or: [
          { constellation1: constellationId, constellation2: otherConstellation._id },
          { constellation1: otherConstellation._id, constellation2: constellationId }
        ]
      });
      
      // 如果没有找到配对数据，生成简单配对分析
      if (!compatibility) {
        const simpleCompatibility = generateSimpleCompatibility(constellation, otherConstellation);
        overviewResults.push({
          constellationId: otherConstellation._id,
          constellationName: otherConstellation.name,
          overallScore: simpleCompatibility.overallScore,
          loveScore: simpleCompatibility.loveScore,
          friendshipScore: simpleCompatibility.friendshipScore,
          careerScore: simpleCompatibility.careerScore,
          isSelf: false
        });
      } else {
        overviewResults.push({
          constellationId: otherConstellation._id,
          constellationName: otherConstellation.name,
          overallScore: compatibility.overallScore,
          loveScore: compatibility.loveScore,
          friendshipScore: compatibility.friendshipScore,
          careerScore: compatibility.careerScore,
          isSelf: false
        });
      }
    }
    
    // 按总体匹配度排序
    overviewResults.sort((a, b) => b.overallScore - a.overallScore);
    
    res.status(200).json({
      success: true,
      data: {
        constellation: constellation,
        compatibilityOverview: overviewResults
      },
      message: '获取星座配对概览成功'
    });
  } catch (error) {
    console.error('获取星座配对概览失败:', error);
    res.status(500).json({
      success: false,
      message: '获取星座配对概览失败',
      error: error.message
    });
  }
};

// 获取配对历史记录
exports.getCompatibilityHistory = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: '请先登录'
      });
    }
    
    const records = await CompatibilityRecord.find({ userId: req.user._id })
      .populate('constellation1')
      .populate('constellation2')
      .populate('compatibilityId')
      .sort({ created_at: -1 });
    
    res.status(200).json({
      success: true,
      data: records,
      message: '获取配对历史记录成功'
    });
  } catch (error) {
    console.error('获取配对历史记录失败:', error);
    res.status(500).json({
      success: false,
      message: '获取配对历史记录失败',
      error: error.message
    });
  }
};

// 保存配对分析结果
exports.saveCompatibilityAnalysis = async (req, res) => {
  try {
    const { compatibilityId, saveName } = req.body;
    
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: '请先登录'
      });
    }
    
    const record = new CompatibilityRecord({
      userId: req.user._id,
      compatibilityId,
      saveName: saveName || '星座配对分析',
      isSaved: true
    });
    
    await record.save();
    
    res.status(200).json({
      success: true,
      data: record,
      message: '保存配对分析成功'
    });
  } catch (error) {
    console.error('保存配对分析失败:', error);
    res.status(500).json({
      success: false,
      message: '保存配对分析失败',
      error: error.message
    });
  }
};

// 根据出生日期获取星座配对
exports.getCompatibilityByBirthdates = async (req, res) => {
  try {
    const { birthdate1, birthdate2 } = req.body;
    
    // 根据出生日期计算星座
    const constellation1 = await getConstellationByBirthdate(birthdate1);
    const constellation2 = await getConstellationByBirthdate(birthdate2);
    
    if (!constellation1 || !constellation2) {
      return res.status(400).json({
        success: false,
        message: '无效的出生日期'
      });
    }
    
    // 调用配对分析函数
    const result = await getConstellationCompatibilityInternal(constellation1._id, constellation2._id, req.user);
    
    res.status(200).json({
      success: true,
      data: {
        ...result,
        birthdate1,
        birthdate2
      },
      message: '获取出生日期配对分析成功'
    });
  } catch (error) {
    console.error('获取出生日期配对分析失败:', error);
    res.status(500).json({
      success: false,
      message: '获取出生日期配对分析失败',
      error: error.message
    });
  }
};

// 内部函数：获取星座配对分析
const getConstellationCompatibilityInternal = async (constellation1Id, constellation2Id, user) => {
  // 查询配对数据
  let compatibility = await Compatibility.findOne({
    $or: [
      { constellation1: constellation1Id, constellation2: constellation2Id },
      { constellation1: constellation2Id, constellation2: constellation1Id }
    ]
  });
  
  const constellation1 = await Constellation.findById(constellation1Id);
  const constellation2 = await Constellation.findById(constellation2Id);
  
  // 如果没有找到配对数据，生成配对分析
  if (!compatibility) {
    compatibility = await generateCompatibilityAnalysis(constellation1, constellation2);
  }
  
  // 创建配对记录
  const record = new CompatibilityRecord({
    userId: user ? user._id : null,
    constellation1: constellation1Id,
    constellation2: constellation2Id,
    compatibilityId: compatibility._id
  });
  
  await record.save();
  
  return {
    compatibility,
    constellation1,
    constellation2
  };
};

// 生成星座配对分析
const generateCompatibilityAnalysis = async (constellation1, constellation2) => {
  // 基于星座元素和模式计算匹配度
  let overallScore = calculateCompatibilityScore(constellation1, constellation2);
  let loveScore = overallScore + (Math.random() * 10 - 5); // 爱情匹配度稍微波动
  let friendshipScore = overallScore + (Math.random() * 10 - 5); // 友情匹配度稍微波动
  let careerScore = overallScore + (Math.random() * 10 - 5); // 事业匹配度稍微波动
  
  // 确保分数在合理范围内
  loveScore = Math.max(10, Math.min(100, Math.round(loveScore)));
  friendshipScore = Math.max(10, Math.min(100, Math.round(friendshipScore)));
  careerScore = Math.max(10, Math.min(100, Math.round(careerScore)));
  
  // 生成描述
  const description = generateCompatibilityDescription(constellation1, constellation2, overallScore);
  const strengths = generateCompatibilityStrengths(constellation1, constellation2);
  const challenges = generateCompatibilityChallenges(constellation1, constellation2);
  const suggestions = generateCompatibilitySuggestions(constellation1, constellation2);
  
  // 创建并保存配对分析
  const compatibility = new Compatibility({
    constellation1: constellation1._id,
    constellation2: constellation2._id,
    compatibilityName: `${constellation1.name} & ${constellation2.name}`,
    overallScore: Math.round(overallScore),
    loveScore,
    friendshipScore,
    careerScore,
    description,
    strengths,
    challenges,
    suggestions
  });
  
  await compatibility.save();
  return compatibility;
};

// 生成简单配对分析（用于概览）
const generateSimpleCompatibility = (constellation1, constellation2) => {
  const overallScore = calculateCompatibilityScore(constellation1, constellation2);
  return {
    overallScore: Math.round(overallScore),
    loveScore: Math.round(overallScore + (Math.random() * 10 - 5)),
    friendshipScore: Math.round(overallScore + (Math.random() * 10 - 5)),
    careerScore: Math.round(overallScore + (Math.random() * 10 - 5))
  };
};

// 计算匹配度分数
const calculateCompatibilityScore = (constellation1, constellation2) => {
  let score = 50; // 基础分数
  
  // 元素匹配度
  const elementCompatibility = {
    '火': { '火': 80, '土': 40, '风': 70, '水': 50 },
    '土': { '火': 40, '土': 80, '风': 50, '水': 70 },
    '风': { '火': 70, '土': 50, '风': 80, '水': 40 },
    '水': { '火': 50, '土': 70, '风': 40, '水': 80 }
  };
  
  const elementScore = elementCompatibility[constellation1.element][constellation2.element];
  score += (elementScore - 50) * 0.4; // 元素占40%
  
  // 模式匹配度
  if (constellation1.mode === constellation2.mode) {
    score += 15; // 相同模式加15分
  }
  
  // 相邻星座加成
  const constellationOrder = ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座'];
  const index1 = constellationOrder.indexOf(constellation1.name);
  const index2 = constellationOrder.indexOf(constellation2.name);
  
  // 检查是否为相邻星座（包括首尾相连）
  const distance = Math.min(
    Math.abs(index1 - index2),
    12 - Math.abs(index1 - index2)
  );
  
  if (distance === 1 || distance === 11) {
    score += 10; // 相邻星座加10分
  } else if (distance === 0) {
    score += 20; // 相同星座加20分
  }
  
  // 确保分数在合理范围内
  return Math.max(10, Math.min(95, score));
};

// 生成配对描述
const generateCompatibilityDescription = (constellation1, constellation2, score) => {
  if (score >= 80) {
    return `${constellation1.name}和${constellation2.name}是非常匹配的一对！你们有很多共同点，在一起能够相互理解和支持。这段关系充满活力和激情，双方都能从这段关系中获得成长和快乐。`;
  } else if (score >= 60) {
    return `${constellation1.name}和${constellation2.name}的配对相当不错。你们在很多方面互补，能够相互学习和进步。虽然偶尔会有小摩擦，但总体来说关系和谐稳定。`;
  } else if (score >= 40) {
    return `${constellation1.name}和${constellation2.name}的配对有一定的挑战性。你们有着不同的性格和价值观，需要更多的沟通和理解。如果双方都愿意付出努力，这段关系依然可以很美好。`;
  } else {
    return `${constellation1.name}和${constellation2.name}的配对需要克服很多困难。你们的性格差异很大，相处中可能会遇到很多分歧。不过，挑战也意味着成长，如果双方都有耐心和包容心，也能创造出独特的关系。`;
  }
};

// 生成配对优势
const generateCompatibilityStrengths = (constellation1, constellation2) => {
  const strengths = [];
  
  // 基于元素生成优势
  if (constellation1.element === constellation2.element) {
    strengths.push(`${constellation1.name}和${constellation2.name}同为${constellation1.element}象星座，有着相似的性格特质和价值观，更容易相互理解。`);
  } else {
    strengths.push(`${constellation1.name}的${constellation1.element}象特质与${constellation2.name}的${constellation2.element}象特质能够形成互补，共同成长。`);
  }
  
  // 随机添加一些通用优势
  const commonStrengths = [
    '双方都愿意为关系付出努力',
    '能够坦诚地交流和沟通',
    '在困难时期相互支持',
    '尊重彼此的独立性和个人空间',
    '有共同的兴趣爱好和目标',
    '能够欣赏对方的优点和独特性'
  ];
  
  // 随机选择2-3个通用优势
  const numToAdd = Math.floor(Math.random() * 2) + 2;
  const shuffled = commonStrengths.sort(() => 0.5 - Math.random());
  const selectedStrengths = shuffled.slice(0, numToAdd);
  
  return [...strengths, ...selectedStrengths];
};

// 生成配对挑战
const generateCompatibilityChallenges = (constellation1, constellation2) => {
  const challenges = [];
  
  // 基于元素生成挑战
  const challengingElements = {
    '火': '水',
    '水': '火',
    '土': '风',
    '风': '土'
  };
  
  if (challengingElements[constellation1.element] === constellation2.element) {
    challenges.push(`${constellation1.name}的${constellation1.element}象特质与${constellation2.name}的${constellation2.element}象特质可能会产生冲突，需要更多的理解和包容。`);
  }
  
  // 随机添加一些通用挑战
  const commonChallenges = [
    '性格差异可能导致沟通障碍',
    '需要学会平衡个人需求和关系需求',
    '在价值观和生活方式上可能有分歧',
    '情绪管理和表达方式不同',
    '处理冲突的方式可能不一致',
    '需要更多的时间和耐心来磨合'
  ];
  
  // 随机选择2-3个通用挑战
  const numToAdd = Math.floor(Math.random() * 2) + 2;
  const shuffled = commonChallenges.sort(() => 0.5 - Math.random());
  const selectedChallenges = shuffled.slice(0, numToAdd);
  
  return [...challenges, ...selectedChallenges];
};

// 生成配对建议
const generateCompatibilitySuggestions = (constellation1, constellation2) => {
  const suggestions = [];
  
  // 通用建议
  suggestions.push('保持开放和诚实的沟通，及时解决分歧。');
  suggestions.push('学会欣赏和尊重彼此的差异。');
  suggestions.push('定期安排二人时光，增进感情。');
  suggestions.push('共同设定目标和计划，增强关系的方向感。');
  
  // 基于元素添加特定建议
  if (constellation1.element === '火' || constellation2.element === '火') {
    suggestions.push('注意控制情绪，避免冲动行事和激烈争吵。');
  }
  
  if (constellation1.element === '土' || constellation2.element === '土') {
    suggestions.push('适当尝试新事物，为关系注入新鲜感。');
  }
  
  if (constellation1.element === '风' || constellation2.element === '风') {
    suggestions.push('注意倾听对方的感受，避免过于理性而忽视情感需求。');
  }
  
  if (constellation1.element === '水' || constellation2.element === '水') {
    suggestions.push('给彼此一些个人空间，避免过度依赖。');
  }
  
  return suggestions;
};

// 根据出生日期获取星座
const getConstellationByBirthdate = async (birthdate) => {
  const date = new Date(birthdate);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  const constellations = await Constellation.find();
  
  for (const constellation of constellations) {
    const startDate = constellation.startDate.split('-');
    const endDate = constellation.endDate.split('-');
    
    const startMonth = parseInt(startDate[0]);
    const startDay = parseInt(startDate[1]);
    const endMonth = parseInt(endDate[0]);
    const endDay = parseInt(endDate[1]);
    
    if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay)) {
      return constellation;
    }
  }
  
  return null;
};