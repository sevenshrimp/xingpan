import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Alert, TextInput } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tarotService } from '../services/tarotService';

const TarotReading = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { readingType = 'single' } = route.params || {};
  
  const [question, setQuestion] = useState('');
  const [isShuffling, setIsShuffling] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [readingResult, setReadingResult] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  
  // 卡片动画值
  const cardAnimation = new Animated.Value(0);
  
  // 生成模拟塔罗牌数据
  const generateMockTarotData = (readingType, question) => {
    // 塔罗牌列表
    const tarotCards = [
      { name: '魔术师', description: '代表创造力、自信和开始新的项目。这张牌暗示你拥有实现目标所需的全部技能和资源。' },
      { name: '女祭司', description: '象征直觉、内在智慧和神秘。这张牌提醒你倾听内心的声音，相信你的直觉。' },
      { name: '皇后', description: '代表丰饶、母性和创造力。这张牌暗示你正处于一个充满生产力和创造力的时期。' },
      { name: '皇帝', description: '象征权威、结构和控制。这张牌表示需要明确的领导和组织。' },
      { name: '教皇', description: '代表传统、精神指导和价值观。这张牌暗示寻求指导或遵循既定的道路。' },
      { name: '恋人', description: '象征选择、关系和和谐。这张牌关于重要的选择和人际关系。' },
      { name: '战车', description: '代表勇气、意志力和成功。这张牌暗示你有能力克服障碍并取得胜利。' },
      { name: '力量', description: '象征内在力量、勇气和耐心。这张牌提醒你真正的力量来自于内心的平静和自信。' },
      { name: '隐者', description: '代表内省、独处和智慧。这张牌暗示需要花时间反思和寻找内在的指导。' },
      { name: '命运之轮', description: '象征变化、命运和循环。这张牌表示生活中的转变和机会。' },
      { name: '正义', description: '代表公平、平衡和真相。这张牌暗示需要做出公正的决定和面对真相。' },
      { name: '倒吊人', description: '象征牺牲、等待和新的视角。这张牌表示从不同角度看待问题或暂时放下控制。' },
      { name: '死亡', description: '代表结束、转变和新生。这张牌不意味着字面意义的死亡，而是一个重要阶段的结束和新的开始。' },
      { name: '节制', description: '象征平衡、调和和耐心。这张牌暗示需要找到生活中的平衡点。' },
      { name: '恶魔', description: '代表诱惑、束缚和物质欲望。这张牌提醒你识别不健康的模式和摆脱束缚。' },
      { name: '塔', description: '象征突然的变化、崩溃和觉醒。这张牌表示旧的结构或信念的崩塌，为新的开始腾出空间。' },
      { name: '星星', description: '代表希望、灵感和指导。这张牌是一个积极的信号，暗示未来充满希望和可能性。' },
      { name: '月亮', description: '象征潜意识、恐惧和不确定性。这张牌暗示需要面对潜意识中的恐惧和不确定性。' },
      { name: '太阳', description: '代表成功、幸福和活力。这张牌是一个非常积极的信号，暗示成功和满足即将到来。' },
      { name: '审判', description: '象征觉醒、重生和评估。这张牌暗示重要的自我评估和新的开始。' },
      { name: '世界', description: '代表完成、成就和圆满。这张牌表示一个重要周期的完成和成功的实现。' }
    ];
    
    // 随机选择牌
    const shuffleCards = (array) => {
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    };
    
    // 获取随机位置（正位或逆位）
    const getRandomPosition = () => {
      return Math.random() > 0.7 ? 'reversed' : 'upright'; // 30%概率逆位
    };
    
    // 生成单张牌解读
    if (readingType === 'single') {
      const shuffled = shuffleCards(tarotCards);
      const card = shuffled[0];
      const position = getRandomPosition();
      
      // 根据位置调整描述
      let adjustedDescription = card.description;
      if (position === 'reversed') {
        adjustedDescription = `逆位: ${card.description.replace('代表', '可能表示')}。这可能暗示当前在这个方面存在挑战或需要注意的地方。`;
      }
      
      // 生成综合解读
      let interpretation;
      if (position === 'upright') {
        interpretation = `关于你的问题「${question}」，魔术师牌给予了积极的指引。这表明你现在拥有实现目标所需的技能和创造力。相信自己的能力，大胆行动，你的努力很可能会取得成功。保持专注和自信，你有能力创造你想要的结果。`;
      } else {
        interpretation = `关于你的问题「${question}」，魔术师逆位提醒你可能需要重新评估你的方法。也许你感到缺乏信心或创造力被阻塞。这是一个暂停和反思的时机，找出是什么阻碍了你，然后调整你的策略。不要急于行动，花时间重新连接你的内在资源。`;
      }
      
      return {
        cards: [{
          ...card,
          position,
          description: adjustedDescription
        }],
        interpretation
      };
    }
    
    // 生成三张牌解读（过去、现在、未来）
    else {
      const shuffled = shuffleCards(tarotCards);
      const cards = shuffled.slice(0, 3).map(card => ({
        ...card,
        position: getRandomPosition(),
        description: card.description
      }));
      
      // 为每张牌添加位置特定的解读
      const pastCard = { ...cards[0] };
      const presentCard = { ...cards[1] };
      const futureCard = { ...cards[2] };
      
      // 生成综合解读
      const interpretation = `关于你的问题「${question}」，三张牌的组合提供了深入的洞察。过去的${pastCard.name}暗示你经历了${pastCard.position === 'upright' ? '一个充满创造力和成长的时期' : '一些挑战或阻碍'}，这些经历塑造了你当前的状况。现在的${presentCard.name}表明你正处于${presentCard.position === 'upright' ? '一个关键时刻，需要做出重要决定' : '需要反思和调整的阶段'}。未来的${futureCard.name}预示着${futureCard.position === 'upright' ? '积极的变化和新的机会' : '需要克服的障碍和挑战'}。综合来看，这个解读建议你${presentCard.position === 'upright' ? '相信自己的直觉，勇敢地迎接即将到来的变化' : '放慢脚步，重新评估你的目标和方法'}。记住，塔罗牌是指引而非决定，最终的选择和行动取决于你自己。`;
      
      return {
        cards: [pastCard, presentCard, futureCard],
        interpretation
      };
    }
  };
  
  const handleShuffle = async () => {
    if (!question.trim()) {
      Alert.alert('提示', '请输入您想询问的问题');
      return;
    }
    
    setIsShuffling(true);
    setShowResult(false);
    
    // 开始卡片动画
    Animated.sequence([
      Animated.timing(cardAnimation, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(cardAnimation, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      })
    ]).start();
    
    try {
      // 调用服务获取解读结果
      let result;
      try {
        if (readingType === 'single') {
          result = await tarotService.drawSingleCard(question);
        } else {
          result = await tarotService.drawThreeCards(question);
        }
      } catch (apiError) {
        console.log('API调用失败，使用模拟数据');
        // 使用模拟数据
        result = generateMockTarotData(readingType, question);
        Alert.alert('提示', '使用模拟数据展示解读结果');
      }
      
      setReadingResult(result);
      setShowResult(true);
    } catch (error) {
      Alert.alert('错误', '获取塔罗牌解读失败，请重试');
      console.error('Tarot reading error:', error);
    } finally {
      setIsShuffling(false);
    }
  };
  
  const handleSaveReading = async () => {
    if (!readingResult) return;
    
    setIsSaving(true);
    try {
      await tarotService.saveReading({
        question,
        readingType,
        cards: readingResult.cards,
        interpretation: readingResult.interpretation
      });
      Alert.alert('成功', '解读结果已保存');
    } catch (error) {
      Alert.alert('错误', '保存失败，请重试');
      console.error('Save reading error:', error);
    } finally {
      setIsSaving(false);
    }
  };
  
  const handleNewReading = () => {
    setQuestion('');
    setShowResult(false);
    setReadingResult(null);
  };
  
  // 动画插值
  const cardRotate = cardAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '720deg']
  });
  
  const cardScale = cardAnimation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.1, 1]
  });
  
  // 根据解读类型获取标题
  const getReadingTitle = () => {
    return readingType === 'single' ? '单张牌解读' : '三张牌解读（过去、现在、未来）';
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>{getReadingTitle()}</Text>
        </View>
        
        {!showResult ? (
          <View style={styles.readingForm}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>您的问题</Text>
              <TextInput
                style={styles.textArea}
                placeholder="请输入您想询问的问题..."
                placeholderTextColor="#999"
                value={question}
                onChangeText={setQuestion}
                multiline
                textAlignVertical="top"
              />
            </View>
            
            <TouchableOpacity 
              style={[styles.shuffleButton, isShuffling && styles.disabledButton]}
              onPress={handleShuffle}
              disabled={isShuffling}
            >
              <Text style={styles.shuffleButtonText}>
                {isShuffling ? '洗牌中...' : '开始洗牌'}
              </Text>
            </TouchableOpacity>
            
            <Animated.View 
              style={[
                styles.tarotCard,
                {
                  transform: [
                    { rotate: cardRotate },
                    { scale: cardScale }
                  ]
                }
              ]}
            >
              <Text style={styles.cardBackIcon}>🃏</Text>
              <Text style={styles.cardBackText}>
                {isShuffling ? '正在洗牌...' : '塔罗牌'}
              </Text>
            </Animated.View>
          </View>
        ) : (
          <View style={styles.resultContainer}>
            <Text style={styles.questionText}>问题: {question}</Text>
            
            {readingType === 'single' && readingResult?.cards[0] && (
              <View style={styles.singleCardSection}>
                <Text style={styles.cardTitle}>
                  {readingResult.cards[0].name} {readingResult.cards[0].position === 'upright' ? '(正位)' : '(逆位)'}
                </Text>
                <Text style={styles.cardIcon}>🃏</Text>
                <Text style={styles.cardDescription}>
                  {readingResult.cards[0].description}
                </Text>
              </View>
            )}
            
            {readingType === 'three' && readingResult?.cards && readingResult.cards.length === 3 && (
              <View style={styles.threeCardsSection}>
                {readingResult.cards.map((card, index) => {
                  const positions = ['过去', '现在', '未来'];
                  return (
                    <View key={index} style={styles.positionCard}>
                      <Text style={styles.positionTitle}>{positions[index]}</Text>
                      <Text style={styles.cardTitle}>
                        {card.name} {card.position === 'upright' ? '(正位)' : '(逆位)'}
                      </Text>
                      <Text style={styles.cardIcon}>🃏</Text>
                      <Text style={styles.cardDescription}>{card.description}</Text>
                    </View>
                  );
                })}
              </View>
            )}
            
            <View style={styles.interpretationSection}>
              <Text style={styles.interpretationTitle}>综合解读</Text>
              <Text style={styles.interpretationText}>
                {readingResult?.interpretation || '暂无解读'}
              </Text>
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.button, styles.saveButton, isSaving && styles.disabledButton]}
                onPress={handleSaveReading}
                disabled={isSaving}
              >
                <Text style={styles.buttonText}>
                  {isSaving ? '保存中...' : '保存解读'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.button, styles.newReadingButton]}
                onPress={handleNewReading}
              >
                <Text style={styles.buttonText}>重新解读</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a2a', // 深色背景
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#1a1a3a', // 深色标题栏
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4a', // 深色边框
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    textShadowColor: 'rgba(138, 43, 226, 0.5)', // 紫色文字阴影
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  readingForm: {
    padding: 20,
    alignItems: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#ffffff', // 白色文字
  },
  textArea: {
    height: 120,
    borderWidth: 1,
    borderColor: '#4a4a6a', // 深色边框
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#1a1a3a', // 深色背景
    color: '#ffffff', // 白色文字
    fontSize: 16,
  },
  shuffleButton: {
    backgroundColor: '#9c27b0',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#ba68c8',
  },
  shuffleButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.6,
  },
  tarotCard: {
    width: 200,
    height: 300,
    backgroundColor: '#5e35b1',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    borderWidth: 2,
    borderColor: '#ba68c8',
  },
  cardBackIcon: {
    fontSize: 80,
    marginBottom: 10,
  },
  cardBackText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  resultContainer: {
    padding: 20,
  },
  questionText: {
    fontSize: 16,
    color: '#b0b0d0', // 浅灰色文字
    marginBottom: 20,
    fontStyle: 'italic',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 8,
  },
  singleCardSection: {
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  threeCardsSection: {
    marginBottom: 20,
  },
  positionCard: {
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  positionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#9c27b0',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 10,
    textAlign: 'center',
  },
  cardIcon: {
    fontSize: 60,
    marginBottom: 15,
    textAlign: 'center',
  },
  cardDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: '#e0e0ff', // 浅色文字
  },
  interpretationSection: {
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  interpretationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 12,
    textAlign: 'center',
  },
  interpretationText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#e0e0ff', // 浅色文字
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
  },
  saveButton: {
    backgroundColor: '#4caf50',
    marginRight: 10,
    borderColor: '#66bb6a',
  },
  newReadingButton: {
    backgroundColor: '#2196f3',
    marginLeft: 10,
    borderColor: '#64b5f6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TarotReading;