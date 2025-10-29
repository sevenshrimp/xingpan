import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
  Alert
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import compatibilityService from '../services/compatibilityService';
import { getConstellationByDate } from '../utils/constellationUtils';

const BirthdayCompatibility = () => {
  const navigation = useNavigation();
  const [firstDate, setFirstDate] = useState(new Date());
  const [secondDate, setSecondDate] = useState(new Date());
  const [showFirstPicker, setShowFirstPicker] = useState(false);
  const [showSecondPicker, setShowSecondPicker] = useState(false);
  const [loading, setLoading] = useState(false);
  const [firstConstellation, setFirstConstellation] = useState('');
  const [secondConstellation, setSecondConstellation] = useState('');

  React.useEffect(() => {
    // 初始化计算星座
    updateConstellations();
  }, [firstDate, secondDate]);

  const updateConstellations = () => {
    setFirstConstellation(getConstellationByDate(firstDate));
    setSecondConstellation(getConstellationByDate(secondDate));
  };

  const handleFirstDateChange = (event, selectedDate) => {
    setShowFirstPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setFirstDate(selectedDate);
    }
  };

  const handleSecondDateChange = (event, selectedDate) => {
    setShowSecondPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setSecondDate(selectedDate);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  // 生成模拟配对分析数据
  const generateMockAnalysisData = (constellation1, constellation2, birthday1, birthday2) => {
    // 计算基础匹配度
    let matchScore = Math.floor(Math.random() * 40) + 60; // 默认60-100
    
    // 一些典型的配对规则模拟
    const fireSigns = ['白羊座', '狮子座', '射手座'];
    const earthSigns = ['金牛座', '处女座', '摩羯座'];
    const airSigns = ['双子座', '天秤座', '水瓶座'];
    const waterSigns = ['巨蟹座', '天蝎座', '双鱼座'];
    
    // 同元素星座通常有较好匹配度
    const sameElement = 
      (fireSigns.includes(constellation1) && fireSigns.includes(constellation2)) ||
      (earthSigns.includes(constellation1) && earthSigns.includes(constellation2)) ||
      (airSigns.includes(constellation1) && airSigns.includes(constellation2)) ||
      (waterSigns.includes(constellation1) && waterSigns.includes(constellation2));
    
    if (sameElement) {
      matchScore = Math.floor(Math.random() * 30) + 70; // 70-100
    }
    
    // 互补元素星座也可能有较好匹配度
    const complementaryElements = 
      (fireSigns.includes(constellation1) && airSigns.includes(constellation2)) ||
      (airSigns.includes(constellation1) && fireSigns.includes(constellation2)) ||
      (earthSigns.includes(constellation1) && waterSigns.includes(constellation2)) ||
      (waterSigns.includes(constellation1) && earthSigns.includes(constellation2));
    
    if (complementaryElements && matchScore < 80) {
      matchScore = Math.floor(Math.random() * 20) + 60; // 60-80
    }
    
    // 一些特别契合的组合
    const perfectMatches = [
      ['白羊座', '狮子座'], ['狮子座', '白羊座'],
      ['金牛座', '处女座'], ['处女座', '金牛座'],
      ['双子座', '水瓶座'], ['水瓶座', '双子座'],
      ['巨蟹座', '天蝎座'], ['天蝎座', '巨蟹座'],
      ['天秤座', '水瓶座'], ['水瓶座', '天秤座']
    ];
    
    if (perfectMatches.some(pair => 
      (pair[0] === constellation1 && pair[1] === constellation2) ||
      (pair[0] === constellation2 && pair[1] === constellation1)
    )) {
      matchScore = Math.floor(Math.random() * 20) + 80; // 80-100
    }
    
    // 获取星座特质
    const getConstellationTrait = (constellation) => {
      const traits = {
        '白羊座': '热情开朗',
        '金牛座': '稳重务实',
        '双子座': '机智灵活',
        '巨蟹座': '温柔体贴',
        '狮子座': '自信大方',
        '处女座': '细致认真',
        '天秤座': '优雅平衡',
        '天蝎座': '深沉神秘',
        '射手座': '自由奔放',
        '摩羯座': '坚韧不拔',
        '水瓶座': '创新独立',
        '双鱼座': '梦幻浪漫'
      };
      return traits[constellation] || '独特个性';
    };
    
    // 获取随机元素
    const getRandomItem = (array) => {
      return array[Math.floor(Math.random() * array.length)];
    };
    
    // 生成详细分析
    const loveScore = Math.floor(Math.random() * 30) + Math.max(60, matchScore - 10);
    const friendshipScore = Math.floor(Math.random() * 30) + Math.max(60, matchScore - 15);
    const careerScore = Math.floor(Math.random() * 30) + Math.max(50, matchScore - 20);
    
    return {
      constellation1,
      constellation2,
      birthday1,
      birthday2,
      overallScore: matchScore,
      overallDescription: `${constellation1}和${constellation2}的配对${matchScore >= 80 ? '非常理想' : matchScore >= 60 ? '比较匹配' : '需要磨合'}。两人在性格、价值观上${matchScore >= 70 ? '有很多共同点' : '存在一定差异'}，但${matchScore >= 80 ? '能够互相欣赏和理解' : matchScore >= 60 ? '通过沟通可以建立良好关系' : '需要更多时间去适应彼此'}。`,
      loveScore,
      loveDescription: getRandomItem([
        `在爱情方面，${constellation1}的${getConstellationTrait(constellation1)}与${constellation2}的${getConstellationTrait(constellation2)}能够形成${loveScore >= 70 ? '和谐互补' : '相互学习'}的关系。`,
        `爱情关系中，${constellation1}和${constellation2}有着${loveScore >= 80 ? '极佳的默契和吸引力' : loveScore >= 60 ? '不错的化学反应' : '需要一些时间培养的感情基础'}。`,
        `基于你们的出生日期，${constellation1}和${constellation2}在情感方面有着${loveScore >= 75 ? '非常强烈的共鸣' : '不错的契合度'}，能够理解彼此的内心需求。`
      ]),
      friendshipScore,
      friendshipDescription: getRandomItem([
        `作为朋友，${constellation1}和${constellation2}可以成为${friendshipScore >= 80 ? '彼此的知己' : friendshipScore >= 60 ? '可靠的伙伴' : '需要磨合的朋友'}。`,
        `朋友关系方面，${constellation1}和${constellation2}有着${friendshipScore >= 70 ? '相似的兴趣爱好' : '互补的性格特点'}，这使得他们的友谊能够${friendshipScore >= 80 ? '长久而深厚' : friendshipScore >= 60 ? '稳定发展' : '在挑战中成长'}。`,
        `你们的生日组合显示，${constellation1}和${constellation2}在友谊方面${friendshipScore >= 75 ? '能够建立深厚的信任关系' : '有着不错的沟通基础'}。`
      ]),
      careerScore,
      careerDescription: getRandomItem([
        `在事业合作上，${constellation1}和${constellation2}可以形成${careerScore >= 80 ? '高效互补' : careerScore >= 60 ? '协作良好' : '需要调整配合'}的团队。`,
        `工作关系中，两人的优势可以${careerScore >= 70 ? '相互补充，共同成长' : '在合作中相互学习'}。`,
        `基于出生日期分析，${constellation1}的${getConstellationTrait(constellation1)}特质与${constellation2}的${getConstellationTrait(constellation2)}特质在职业合作中${careerScore >= 75 ? '能够创造出色的成果' : '可以形成良好的工作伙伴关系'}。`
      ]),
      strengths: matchScore >= 70 ? '性格互补，相互理解，沟通顺畅' : '有一定的感情基础，愿意为关系付出努力',
      challenges: matchScore < 70 ? '需要更多时间磨合，理解彼此的差异' : '需要保持新鲜感和沟通',
      suggestions: '保持坦诚的沟通，尊重彼此的差异，共同创造美好回忆，给予对方足够的个人空间',
      createdAt: new Date().toISOString()
    };
  };

  const handleCalculate = async () => {
    try {
      setLoading(true);
      
      const formattedBirthday1 = formatDate(firstDate);
      const formattedBirthday2 = formatDate(secondDate);
      
      try {
        // 尝试调用服务获取配对分析
        const analysis = await compatibilityService.getCompatibilityByBirthdays(
          firstDate,
          secondDate
        );
        
        // 导航到分析结果页面
        navigation.navigate('CompatibilityAnalysisPage', {
          constellation1: firstConstellation,
          constellation2: secondConstellation,
          birthday1: formattedBirthday1,
          birthday2: formattedBirthday2,
          savedAnalysis: analysis
        });
      } catch (error) {
        console.log('API调用失败，使用模拟数据');
        // 使用模拟数据
        const mockData = generateMockAnalysisData(
          firstConstellation, 
          secondConstellation, 
          formattedBirthday1, 
          formattedBirthday2
        );
        
        // 导航到分析结果页面，使用模拟数据
        navigation.navigate('CompatibilityAnalysisPage', {
          constellation1: firstConstellation,
          constellation2: secondConstellation,
          birthday1: formattedBirthday1,
          birthday2: formattedBirthday2,
          savedAnalysis: mockData
        });
        
        Alert.alert('提示', '使用模拟数据展示分析结果');
      }
    } catch (error) {
      Alert.alert('错误', '计算配对失败，请稍后重试');
      console.error('Compatibility analysis error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>出生日期配对</Text>
      <Text style={styles.subtitle}>输入两个人的出生日期，我们将自动计算星座并分析配对情况</Text>

      <View style={styles.formContainer}>
        {/* 第一个人的出生日期选择 */}
        <View style={styles.dateSection}>
          <Text style={styles.dateLabel}>第一个人的生日</Text>
          <TouchableOpacity 
            style={styles.datePickerButton}
            onPress={() => setShowFirstPicker(true)}
          >
            <Text style={styles.dateText}>{formatDate(firstDate)}</Text>
            <Ionicons name="calendar" size={24} color="#0000ff" />
          </TouchableOpacity>
          <View style={styles.constellationResult}>
            <Ionicons name="star" size={20} color="#ffd700" />
            <Text style={styles.constellationText}>{firstConstellation}</Text>
          </View>
        </View>

        {showFirstPicker && (
          <DateTimePicker
            value={firstDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleFirstDateChange}
            maximumDate={new Date()}
            locale="zh-CN"
          />
        )}

        <View style={styles.arrowContainer}>
          <Ionicons name="swap-horizontal" size={32} color="#ff6b8b" />
        </View>

        {/* 第二个人的出生日期选择 */}
        <View style={styles.dateSection}>
          <Text style={styles.dateLabel}>第二个人的生日</Text>
          <TouchableOpacity 
            style={styles.datePickerButton}
            onPress={() => setShowSecondPicker(true)}
          >
            <Text style={styles.dateText}>{formatDate(secondDate)}</Text>
            <Ionicons name="calendar" size={24} color="#0000ff" />
          </TouchableOpacity>
          <View style={styles.constellationResult}>
            <Ionicons name="star" size={20} color="#ffd700" />
            <Text style={styles.constellationText}>{secondConstellation}</Text>
          </View>
        </View>

        {showSecondPicker && (
          <DateTimePicker
            value={secondDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleSecondDateChange}
            maximumDate={new Date()}
            locale="zh-CN"
          />
        )}

        {/* 配对按钮 */}
        <TouchableOpacity 
          style={styles.calculateButton}
          onPress={handleCalculate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <>
              <Ionicons name="heart" size={20} color="#ffffff" />
              <Text style={styles.calculateButtonText}>计算配对</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* 提示信息 */}
      <View style={styles.tipsContainer}>
        <View style={styles.tipItem}>
          <Ionicons name="information-circle-outline" size={20} color="#00ccff" />
          <Text style={styles.tipText}>根据阳历生日自动计算对应的星座</Text>
        </View>
        <View style={styles.tipItem}>
          <Ionicons name="information-circle-outline" size={20} color="#00ccff" />
          <Text style={styles.tipText}>星座配对分析基于星座性格特点和传统占星学理论</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a2a',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#b0b0b0',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  formContainer: {
    backgroundColor: '#1a1a3a',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  dateSection: {
    marginBottom: 24,
  },
  dateLabel: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 12,
    fontWeight: '500',
  },
  datePickerButton: {
    backgroundColor: '#2a2a4a',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: '500',
  },
  constellationResult: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  constellationText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffd700',
    marginLeft: 8,
  },
  arrowContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  calculateButton: {
    backgroundColor: '#ff6b8b',
    borderRadius: 28,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  calculateButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  tipsContainer: {
    backgroundColor: '#1a1a3a',
    borderRadius: 12,
    padding: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#b0b0b0',
    marginLeft: 8,
    lineHeight: 20,
  },
});

export default BirthdayCompatibility;