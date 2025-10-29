import axios from 'axios';
import { API_BASE_URL } from '../config';

// 模拟数据 - 实际使用时替换为真实API调用
import { mockTarotCards, mockTarotReadings } from '../mock/tarotData';

// 获取所有塔罗牌卡片
export const getAllTarotCards = async () => {
  try {
    // 实际API调用
    // const response = await axios.get(`${API_BASE_URL}/tarot/cards`);
    // return response.data;
    
    // 模拟API调用
    console.log('获取所有塔罗牌卡片（模拟）');
    await new Promise(resolve => setTimeout(resolve, 500)); // 模拟网络延迟
    return {
      success: true,
      data: mockTarotCards,
      message: '获取塔罗牌卡片成功'
    };
  } catch (error) {
    console.error('获取塔罗牌卡片失败:', error);
    throw new Error('获取塔罗牌卡片失败');
  }
};

// 根据ID获取塔罗牌卡片详情
export const getTarotCardById = async (id) => {
  try {
    // 实际API调用
    // const response = await axios.get(`${API_BASE_URL}/tarot/cards/${id}`);
    // return response.data;
    
    // 模拟API调用
    console.log('获取塔罗牌卡片详情（模拟）', id);
    await new Promise(resolve => setTimeout(resolve, 300));
    const card = mockTarotCards.find(card => card._id === id);
    if (!card) {
      throw new Error('塔罗牌卡片不存在');
    }
    return {
      success: true,
      data: card,
      message: '获取塔罗牌卡片详情成功'
    };
  } catch (error) {
    console.error('获取塔罗牌卡片详情失败:', error);
    throw new Error(error.message || '获取塔罗牌卡片详情失败');
  }
};

// 单张牌抽牌解读
export const drawSingleCard = async (question = '') => {
  try {
    // 实际API调用
    // const response = await axios.post(`${API_BASE_URL}/tarot/draw/single`, { question });
    // return response.data;
    
    // 模拟API调用
    console.log('单张牌抽牌解读（模拟）', question);
    await new Promise(resolve => setTimeout(resolve, 1000)); // 模拟抽牌动画时间
    
    // 随机抽取一张牌
    const randomIndex = Math.floor(Math.random() * mockTarotCards.length);
    const selectedCard = mockTarotCards[randomIndex];
    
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
    
    // 创建模拟的抽牌记录
    const mockReading = {
      _id: `reading_${Date.now()}`,
      userId: null,
      readingType: 'single',
      question: question || '',
      cards: [{
        cardId: selectedCard._id,
        position,
        interpretation: cardMeaning
      }],
      overallInterpretation,
      readingDate: new Date(),
      viewCount: 0,
      isSaved: false
    };
    
    return {
      success: true,
      data: {
        reading: mockReading,
        card: selectedCard
      },
      message: '单张牌抽牌成功'
    };
  } catch (error) {
    console.error('单张牌抽牌失败:', error);
    throw new Error('单张牌抽牌失败');
  }
};

// 三张牌抽牌解读（过去、现在、未来）
export const drawThreeCards = async (question = '') => {
  try {
    // 实际API调用
    // const response = await axios.post(`${API_BASE_URL}/tarot/draw/three`, { question });
    // return response.data;
    
    // 模拟API调用
    console.log('三张牌抽牌解读（模拟）', question);
    await new Promise(resolve => setTimeout(resolve, 1500)); // 模拟抽牌动画时间
    
    // 确保抽取不同的三张牌
    const selectedCardIndices = new Set();
    while (selectedCardIndices.size < 3) {
      selectedCardIndices.add(Math.floor(Math.random() * mockTarotCards.length));
    }
    
    const selectedCards = Array.from(selectedCardIndices).map(index => mockTarotCards[index]);
    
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
    
    // 创建模拟的抽牌记录
    const mockReading = {
      _id: `reading_${Date.now()}`,
      userId: null,
      readingType: 'three',
      question: question || '',
      cards: cardsWithPositions,
      overallInterpretation,
      readingDate: new Date(),
      viewCount: 0,
      isSaved: false
    };
    
    return {
      success: true,
      data: {
        reading: mockReading,
        cards: selectedCards
      },
      message: '三张牌抽牌成功'
    };
  } catch (error) {
    console.error('三张牌抽牌失败:', error);
    throw new Error('三张牌抽牌失败');
  }
};

// 获取抽牌记录详情
export const getReadingById = async (id) => {
  try {
    // 实际API调用
    // const response = await axios.get(`${API_BASE_URL}/tarot/readings/${id}`);
    // return response.data;
    
    // 模拟API调用
    console.log('获取抽牌记录详情（模拟）', id);
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // 查找模拟记录
    const reading = mockTarotReadings.find(r => r._id === id);
    
    if (!reading) {
      // 如果找不到，创建一个模拟的记录
      const mockCard = mockTarotCards[0];
      const mockReading = {
        _id: id,
        userId: null,
        readingType: 'single',
        question: '',
        cards: [{
          cardId: mockCard._id,
          position: 'upright',
          interpretation: mockCard.uprightMeaning
        }],
        overallInterpretation: `抽到了${mockCard.name}（正位）。${mockCard.uprightMeaning}`,
        readingDate: new Date(),
        viewCount: 1,
        isSaved: false,
        card: mockCard // 直接包含卡片信息
      };
      
      return {
        success: true,
        data: mockReading,
        message: '获取抽牌记录详情成功'
      };
    }
    
    // 为卡片添加详细信息
    const enrichedReading = {
      ...reading,
      cards: reading.cards.map(card => ({
        ...card,
        card: mockTarotCards.find(c => c._id === card.cardId)
      }))
    };
    
    return {
      success: true,
      data: enrichedReading,
      message: '获取抽牌记录详情成功'
    };
  } catch (error) {
    console.error('获取抽牌记录详情失败:', error);
    throw new Error('获取抽牌记录详情失败');
  }
};

// 保存抽牌记录
export const saveReading = async (readingId, saveName = '塔罗牌解读') => {
  try {
    // 实际API调用（需要认证）
    // const token = localStorage.getItem('token');
    // const response = await axios.post(`${API_BASE_URL}/tarot/readings/save`, 
    //   { readingId, saveName }, 
    //   { headers: { Authorization: `Bearer ${token}` } }
    // );
    // return response.data;
    
    // 模拟API调用
    console.log('保存抽牌记录（模拟）', readingId, saveName);
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      success: true,
      data: {
        _id: `saved_${readingId}`,
        readingId,
        saveName,
        userId: 'current_user',
        savedAt: new Date(),
        isSaved: true
      },
      message: '保存抽牌记录成功'
    };
  } catch (error) {
    console.error('保存抽牌记录失败:', error);
    throw new Error('保存抽牌记录失败');
  }
};

// 获取用户保存的抽牌记录
export const getUserSavedReadings = async () => {
  try {
    // 实际API调用（需要认证）
    // const token = localStorage.getItem('token');
    // const response = await axios.get(`${API_BASE_URL}/tarot/readings/user`, 
    //   { headers: { Authorization: `Bearer ${token}` } }
    // );
    // return response.data;
    
    // 模拟API调用
    console.log('获取用户保存的抽牌记录（模拟）');
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // 返回部分模拟记录作为已保存的记录
    const savedReadings = mockTarotReadings.slice(0, 3).map(reading => ({
      ...reading,
      isSaved: true,
      saveName: `保存的塔罗解读 ${reading.readingType === 'single' ? '(单张)' : '(三张)'}`,
      savedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) // 随机7天内的日期
    }));
    
    // 为每张卡片添加详细信息
    const enrichedReadings = savedReadings.map(reading => ({
      ...reading,
      cards: reading.cards.map(card => ({
        ...card,
        card: mockTarotCards.find(c => c._id === card.cardId)
      }))
    }));
    
    return {
      success: true,
      data: enrichedReadings,
      message: '获取保存的抽牌记录成功'
    };
  } catch (error) {
    console.error('获取保存的抽牌记录失败:', error);
    throw new Error('获取保存的抽牌记录失败');
  }
};