import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { compatibilityService } from '../services/compatibilityService';

const CompatibilityAnalysis = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { constellation1, constellation2, name1, name2 } = route.params || {};
  
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  
  // 获取星座配对分析
  useEffect(() => {
    // 生成模拟分析数据
    const generateMockAnalysisData = (constellation1, constellation2) => {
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
        overallScore: matchScore,
        overallDescription: `${constellation1}和${constellation2}的配对${matchScore >= 80 ? '非常理想' : matchScore >= 60 ? '比较匹配' : '需要磨合'}。两人在性格、价值观上${matchScore >= 70 ? '有很多共同点' : '存在一定差异'}，但${matchScore >= 80 ? '能够互相欣赏和理解' : matchScore >= 60 ? '通过沟通可以建立良好关系' : '需要更多时间去适应彼此'}。`,
        loveScore,
        loveDescription: getRandomItem([
          `在爱情方面，${constellation1}的${getConstellationTrait(constellation1)}与${constellation2}的${getConstellationTrait(constellation2)}能够形成${loveScore >= 70 ? '和谐互补' : '相互学习'}的关系。`,
          `爱情关系中，${constellation1}和${constellation2}有着${loveScore >= 80 ? '极佳的默契和吸引力' : loveScore >= 60 ? '不错的化学反应' : '需要一些时间培养的感情基础'}。`
        ]),
        friendshipScore,
        friendshipDescription: getRandomItem([
          `作为朋友，${constellation1}和${constellation2}可以成为${friendshipScore >= 80 ? '彼此的知己' : friendshipScore >= 60 ? '可靠的伙伴' : '需要磨合的朋友'}。`,
          `朋友关系方面，${constellation1}和${constellation2}有着${friendshipScore >= 70 ? '相似的兴趣爱好' : '互补的性格特点'}。`
        ]),
        careerScore,
        careerDescription: getRandomItem([
          `在事业合作上，${constellation1}和${constellation2}可以形成${careerScore >= 80 ? '高效互补' : careerScore >= 60 ? '协作良好' : '需要调整配合'}的团队。`,
          `工作关系中，两人的优势可以${careerScore >= 70 ? '相互补充，共同成长' : '在合作中相互学习'}。`
        ]),
        strengths: matchScore >= 70 ? '性格互补，相互理解，沟通顺畅' : '有一定的感情基础，愿意为关系付出努力',
        challenges: matchScore < 70 ? '需要更多时间磨合，理解彼此的差异' : '需要保持新鲜感和沟通',
        suggestions: '保持坦诚的沟通，尊重彼此的差异，共同创造美好回忆，给予对方足够的个人空间'
      };
    };

    const fetchCompatibility = async () => {
      if (!constellation1 || !constellation2) {
        Alert.alert('错误', '缺少星座信息');
        navigation.goBack();
        return;
      }
      
      try {
        // 尝试从API获取数据
        const result = await compatibilityService.getCompatibility(
          constellation1,
          constellation2
        );
        setAnalysisResult(result);
      } catch (error) {
        console.log('API调用失败，使用模拟数据');
        // 使用模拟数据
        const mockData = generateMockAnalysisData(constellation1, constellation2);
        setAnalysisResult(mockData);
        Alert.alert('提示', '使用模拟数据展示分析结果');
      } finally {
        setLoading(false);
      }
    };
    
    fetchCompatibility();
  }, [constellation1, constellation2]);
  
  // 保存配对分析结果
  const handleSaveAnalysis = async () => {
    if (!analysisResult) return;
    
    setSaving(true);
    try {
      await compatibilityService.saveCompatibility({
        constellation1,
        constellation2,
        compatibility: analysisResult
      });
      setSaved(true);
      Alert.alert('成功', '配对分析已保存');
    } catch (error) {
      Alert.alert('错误', '保存失败，请重试');
      console.error('Save compatibility error:', error);
    } finally {
      setSaving(false);
    }
  };
  
  // 生成匹配度星级显示
  const renderRatingStars = (score) => {
    const stars = [];
    const fullStars = Math.floor(score / 20); // 假设100分制，每20分一颗星
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Text key={i} style={styles.star}>★</Text>);
      } else {
        stars.push(<Text key={i} style={[styles.star, styles.emptyStar]}>☆</Text>);
      }
    }
    
    return stars;
  };
  
  // 获取星座表情符号
  const getConstellationEmoji = (constellationId) => {
    const emojiMap = {
      aries: '♈',
      taurus: '♉',
      gemini: '♊',
      cancer: '♋',
      leo: '♌',
      virgo: '♍',
      libra: '♎',
      scorpio: '♏',
      sagittarius: '♐',
      capricorn: '♑',
      aquarius: '♒',
      pisces: '♓'
    };
    return emojiMap[constellationId] || '🌟';
  };
  
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>正在分析配对关系...</Text>
        </View>
      </SafeAreaView>
    );
  }
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.pairingHeader}>
            <View style={styles.constellationInfo}>
              <Text style={styles.constellationEmoji}>{getConstellationEmoji(constellation1)}</Text>
              <Text style={styles.constellationName}>{name1}</Text>
            </View>
            
            <Text style={styles.pairingSymbol}>×</Text>
            
            <View style={styles.constellationInfo}>
              <Text style={styles.constellationEmoji}>{getConstellationEmoji(constellation2)}</Text>
              <Text style={styles.constellationName}>{name2}</Text>
            </View>
          </View>
          
          <Text style={styles.pairingTitle}>{analysisResult?.name || `${name1}和${name2}的配对`}</Text>
        </View>
        
        <View style={styles.overallSection}>
          <Text style={styles.sectionTitle}>总体匹配度</Text>
          <View style={styles.overallRating}>
            <View style={styles.starsContainer}>
              {renderRatingStars(analysisResult?.overallScore || 0)}
            </View>
            <Text style={styles.scoreText}>{analysisResult?.overallScore || 0}%</Text>
          </View>
          <Text style={styles.overallDescription}>
            {analysisResult?.overallDescription || '暂无描述'}
          </Text>
        </View>
        
        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>详细分析</Text>
          
          <View style={styles.detailItem}>
            <Text style={styles.detailTitle}>爱情匹配</Text>
            <View style={styles.detailRating}>
              <View style={styles.smallStarsContainer}>
                {renderRatingStars(analysisResult?.loveScore || 0)}
              </View>
              <Text style={styles.smallScoreText}>{analysisResult?.loveScore || 0}%</Text>
            </View>
            <Text style={styles.detailDescription}>
              {analysisResult?.loveDescription || '暂无描述'}
            </Text>
          </View>
          
          <View style={styles.detailItem}>
            <Text style={styles.detailTitle}>友情匹配</Text>
            <View style={styles.detailRating}>
              <View style={styles.smallStarsContainer}>
                {renderRatingStars(analysisResult?.friendshipScore || 0)}
              </View>
              <Text style={styles.smallScoreText}>{analysisResult?.friendshipScore || 0}%</Text>
            </View>
            <Text style={styles.detailDescription}>
              {analysisResult?.friendshipDescription || '暂无描述'}
            </Text>
          </View>
          
          <View style={styles.detailItem}>
            <Text style={styles.detailTitle}>事业匹配</Text>
            <View style={styles.detailRating}>
              <View style={styles.smallStarsContainer}>
                {renderRatingStars(analysisResult?.careerScore || 0)}
              </View>
              <Text style={styles.smallScoreText}>{analysisResult?.careerScore || 0}%</Text>
            </View>
            <Text style={styles.detailDescription}>
              {analysisResult?.careerDescription || '暂无描述'}
            </Text>
          </View>
        </View>
        
        <View style={styles.insightsSection}>
          <Text style={styles.sectionTitle}>配对洞察</Text>
          
          <View style={styles.insightItem}>
            <Text style={styles.insightTitle}>优势</Text>
            <Text style={styles.insightText}>{analysisResult?.strengths || '暂无信息'}</Text>
          </View>
          
          <View style={styles.insightItem}>
            <Text style={styles.insightTitle}>挑战</Text>
            <Text style={styles.insightText}>{analysisResult?.challenges || '暂无信息'}</Text>
          </View>
          
          <View style={styles.insightItem}>
            <Text style={styles.insightTitle}>相处建议</Text>
            <Text style={styles.insightText}>{analysisResult?.suggestions || '暂无信息'}</Text>
          </View>
        </View>
        
        <TouchableOpacity 
          style={[
            styles.saveButton, 
            (saving || saved) && styles.disabledButton
          ]}
          onPress={handleSaveAnalysis}
          disabled={saving || saved}
        >
          <Text style={styles.saveButtonText}>
            {saving ? '保存中...' : saved ? '已保存' : '保存分析结果'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  pairingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  constellationInfo: {
    alignItems: 'center',
  },
  constellationEmoji: {
    fontSize: 48,
    marginBottom: 5,
  },
  constellationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  pairingSymbol: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#999',
    marginHorizontal: 20,
  },
  pairingTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
  },
  overallSection: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  overallRating: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 15,
  },
  star: {
    fontSize: 36,
    color: '#ffd700',
  },
  emptyStar: {
    color: '#ddd',
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#9c27b0',
  },
  overallDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
    textAlign: 'center',
  },
  detailsSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  detailItem: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailItem: {
    marginBottom: 20,
  },
  detailItem: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailItem: {
    marginBottom: 20,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  detailRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  smallStarsContainer: {
    flexDirection: 'row',
    marginRight: 10,
  },
  smallScoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  detailDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
  insightsSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 15,
    marginBottom: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  insightItem: {
    marginBottom: 15,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  insightText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
  saveButton: {
    backgroundColor: '#4caf50',
    marginHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.6,
  },
});

export default CompatibilityAnalysis;