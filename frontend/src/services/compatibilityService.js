import axios from 'axios';
import { API_BASE_URL } from '../config';

// 模拟数据 - 实际使用时替换为真实API调用
import { mockConstellations } from '../mock/constellationData';

// 获取两个星座的配对分析
export const getConstellationCompatibility = async (constellation1Id, constellation2Id) => {
  try {
    // 实际API调用
    // const response = await axios.get(`${API_BASE_URL}/compatibility/constellations/${constellation1Id}/${constellation2Id}`);
    // return response.data;
    
    // 模拟API调用
    console.log('获取星座配对分析（模拟）', constellation1Id, constellation2Id);
    await new Promise(resolve => setTimeout(resolve, 800)); // 模拟网络延迟
    
    // 获取星座信息
    const constellation1 = mockConstellations.find(c => c._id === constellation1Id);
    const constellation2 = mockConstellations.find(c => c._id === constellation2Id);
    
    if (!constellation1 || !constellation2) {
      throw new Error('星座信息不存在');
    }
    
    // 生成模拟的配对分析
    const compatibility = generateMockCompatibility(constellation1, constellation2);
    
    return {
      success: true,
      data: {
        compatibility,
        constellation1,
        constellation2
      },
      message: '获取星座配对分析成功'
    };
  } catch (error) {
    console.error('获取星座配对分析失败:', error);
    throw new Error(error.message || '获取星座配对分析失败');
  }
};

// 获取星座与所有星座的配对分析概览
export const getCompatibilityOverview = async (constellationId) => {
  try {
    // 实际API调用
    // const response = await axios.get(`${API_BASE_URL}/compatibility/overview/${constellationId}`);
    // return response.data;
    
    // 模拟API调用
    console.log('获取星座配对概览（模拟）', constellationId);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 获取指定星座
    const constellation = mockConstellations.find(c => c._id === constellationId);
    
    if (!constellation) {
      throw new Error('星座信息不存在');
    }
    
    // 生成所有星座的配对概览
    const overviewResults = mockConstellations.map(otherConstellation => {
      if (otherConstellation._id === constellationId) {
        return {
          constellationId: otherConstellation._id,
          constellationName: otherConstellation.name,
          overallScore: 100,
          loveScore: 100,
          friendshipScore: 100,
          careerScore: 100,
          isSelf: true
        };
      }
      
      // 计算匹配度分数
      const overallScore = calculateCompatibilityScore(constellation, otherConstellation);
      return {
        constellationId: otherConstellation._id,
        constellationName: otherConstellation.name,
        overallScore: Math.round(overallScore),
        loveScore: Math.round(overallScore + (Math.random() * 10 - 5)),
        friendshipScore: Math.round(overallScore + (Math.random() * 10 - 5)),
        careerScore: Math.round(overallScore + (Math.random() * 10 - 5)),
        isSelf: false
      };
    });
    
    // 按总体匹配度排序
    overviewResults.sort((a, b) => b.overallScore - a.overallScore);
    
    return {
      success: true,
      data: {
        constellation,
        compatibilityOverview: overviewResults
      },
      message: '获取星座配对概览成功'
    };
  } catch (error) {
    console.error('获取星座配对概览失败:', error);
    throw new Error('获取星座配对概览失败');
  }
};

// 根据出生日期获取星座配对
export const getCompatibilityByBirthdates = async (birthdate1, birthdate2) => {
  try {
    // 实际API调用
    // const response = await axios.post(`${API_BASE_URL}/compatibility/birthdates`, { birthdate1, birthdate2 });
    // return response.data;
    
    // 模拟API调用
    console.log('根据出生日期获取星座配对（模拟）', birthdate1, birthdate2);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 根据出生日期计算星座
    const constellation1 = getConstellationByBirthdate(birthdate1, mockConstellations);
    const constellation2 = getConstellationByBirthdate(birthdate2, mockConstellations);
    
    if (!constellation1 || !constellation2) {
      throw new Error('无效的出生日期');
    }
    
    // 生成模拟的配对分析
    const compatibility = generateMockCompatibility(constellation1, constellation2);
    
    return {
      success: true,
      data: {
        compatibility,
        constellation1,
        constellation2,
        birthdate1,
        birthdate2
      },
      message: '获取出生日期配对分析成功'
    };
  } catch (error) {
    console.error('获取出生日期配对分析失败:', error);
    throw new Error(error.message || '获取出生日期配对分析失败');
  }
};

// 获取配对历史记录
export const getCompatibilityHistory = async () => {
  try {
    // 实际API调用（需要认证）
    // const token = localStorage.getItem('token');
    // const response = await axios.get(`${API_BASE_URL}/compatibility/history`, 
    //   { headers: { Authorization: `Bearer ${token}` } }
    // );
    // return response.data;
    
    // 模拟API调用
    console.log('获取配对历史记录（模拟）');
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // 生成模拟的历史记录
    const history = [];
    for (let i = 0; i < 5; i++) {
      const constellation1 = mockConstellations[Math.floor(Math.random() * mockConstellations.length)];
      let constellation2;
      do {
        constellation2 = mockConstellations[Math.floor(Math.random() * mockConstellations.length)];
      } while (constellation2._id === constellation1._id);
      
      const compatibility = generateMockCompatibility(constellation1, constellation2);
      
      history.push({
        _id: `record_${Date.now()}_${i}`,
        userId: 'current_user',
        constellation1,
        constellation2,
        compatibility,
        created_at: new Date(Date.now() - i * 24 * 60 * 60 * 1000), // 每天一条记录
        isSaved: i < 2 // 前两条已保存
      });
    }
    
    return {
      success: true,
      data: history,
      message: '获取配对历史记录成功'
    };
  } catch (error) {
    console.error('获取配对历史记录失败:', error);
    throw new Error('获取配对历史记录失败');
  }
};

// 保存配对分析结果
export const saveCompatibilityAnalysis = async (compatibilityId, saveName = '星座配对分析') => {
  try {
    // 实际API调用（需要认证）
    // const token = localStorage.getItem('token');
    // const response = await axios.post(`${API_BASE_URL}/compatibility/save`, 
    //   { compatibilityId, saveName }, 
    //   { headers: { Authorization: `Bearer ${token}` } }
    // );
    // return response.data;
    
    // 模拟API调用
    console.log('保存配对分析（模拟）', compatibilityId, saveName);
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      success: true,
      data: {
        _id: `saved_${compatibilityId}`,
        compatibilityId,
        saveName,
        userId: 'current_user',
        savedAt: new Date(),
        isSaved: true
      },
      message: '保存配对分析成功'
    };
  } catch (error) {
    console.error('保存配对分析失败:', error);
    throw new Error('保存配对分析失败');
  }
};

// 生成模拟的配对分析数据
const generateMockCompatibility = (constellation1, constellation2) => {
  const overallScore = calculateCompatibilityScore(constellation1, constellation2);
  let loveScore = overallScore + (Math.random() * 10 - 5);
  let friendshipScore = overallScore + (Math.random() * 10 - 5);
  let careerScore = overallScore + (Math.random() * 10 - 5);
  
  // 确保分数在合理范围内
  loveScore = Math.max(10, Math.min(100, Math.round(loveScore)));
  friendshipScore = Math.max(10, Math.min(100, Math.round(friendshipScore)));
  careerScore = Math.max(10, Math.min(100, Math.round(careerScore)));
  
  // 生成描述等信息
  const description = generateCompatibilityDescription(constellation1, constellation2, overallScore);
  const strengths = generateCompatibilityStrengths(constellation1, constellation2);
  const challenges = generateCompatibilityChallenges(constellation1, constellation2);
  const suggestions = generateCompatibilitySuggestions(constellation1, constellation2);
  
  return {
    _id: `compatibility_${constellation1._id}_${constellation2._id}`,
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
    suggestions,
    created_at: new Date(),
    updated_at: new Date()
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
const getConstellationByBirthdate = (birthdate, constellations) => {
  const date = new Date(birthdate);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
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