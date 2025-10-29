import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import compatibilityService from '../services/compatibilityService';

const CompatibilityOverview = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedConstellation, setSelectedConstellation] = useState(
    route.params?.constellation || '白羊座'
  );
  const [overviewData, setOverviewData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 星座列表
  const constellations = [
    '白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座',
    '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座'
  ];

  // 生成模拟数据
  const generateMockData = (selectedConstellation) => {
    return constellations
      .filter(star => star !== selectedConstellation)
      .map(constellation => {
        // 为了模拟更真实的配对情况，基于星座属性设置不同的基础匹配度范围
        let baseScore = Math.random() * 60 + 40; // 默认40-100范围
        
        // 一些典型的配对规则模拟
        if ((selectedConstellation === '白羊座' && constellation === '狮子座') ||
            (selectedConstellation === '狮子座' && constellation === '白羊座') ||
            (selectedConstellation === '金牛座' && constellation === '处女座') ||
            (selectedConstellation === '处女座' && constellation === '金牛座')) {
          baseScore = Math.random() * 30 + 70; // 70-100范围
        }
        
        return {
          constellation: constellation,
          matchScore: Math.round(baseScore),
        };
      });
  };

  // 加载配对概览数据
  const loadOverviewData = async () => {
    try {
      // 尝试从API获取数据
      const data = await compatibilityService.getCompatibilityOverview(selectedConstellation);
      setOverviewData(data);
    } catch (error) {
      console.log('API调用失败，使用模拟数据');
      // 使用模拟数据
      const mockData = generateMockData(selectedConstellation);
      setOverviewData(mockData);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadOverviewData();
  }, [selectedConstellation]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadOverviewData();
  };

  // 根据匹配度获取颜色
  const getScoreColor = (score) => {
    if (score >= 80) return '#4caf50';
    if (score >= 60) return '#8bc34a';
    if (score >= 40) return '#ffeb3b';
    if (score >= 20) return '#ff9800';
    return '#f44336';
  };

  // 根据匹配度获取描述
  const getScoreDescription = (score) => {
    if (score >= 80) return '天生一对';
    if (score >= 60) return '非常契合';
    if (score >= 40) return '还不错';
    if (score >= 20) return '需要磨合';
    return '挑战较大';
  };

  const handleConstellationSelect = (constellation) => {
    setSelectedConstellation(constellation);
    setLoading(true);
  };

  const handleItemPress = (item) => {
    navigation.navigate('CompatibilityAnalysisPage', {
      constellation1: selectedConstellation,
      constellation2: item.constellation
    });
  };

  // 渲染星座选择器
  const renderConstellationSelector = () => (
    <View style={styles.constellationSelector}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={constellations}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.constellationChip,
              selectedConstellation === item && styles.constellationChipSelected
            ]}
            onPress={() => handleConstellationSelect(item)}
          >
            <Text
              style={[
                styles.constellationChipText,
                selectedConstellation === item && styles.constellationChipTextSelected
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.constellationChipContainer}
      />
    </View>
  );

  // 渲染配对项
  const renderOverviewItem = ({ item }) => (
    <TouchableOpacity
      style={styles.overviewItem}
      onPress={() => handleItemPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.constellationInfo}>
        <Ionicons name="star" size={24} color="#ffd700" />
        <Text style={styles.constellationName}>{item.constellation}</Text>
      </View>
      <View style={styles.scoreInfo}>
        <View style={styles.scoreBar}>
          <View 
            style={[
              styles.scoreBarFill,
              { backgroundColor: getScoreColor(item.matchScore), width: `${item.matchScore}%` }
            ]}
          />
        </View>
        <Text style={[styles.matchScore, { color: getScoreColor(item.matchScore) }]}>
          {item.matchScore}%
        </Text>
      </View>
      <Text style={styles.scoreDescription}>{getScoreDescription(item.matchScore)}</Text>
      <Ionicons name="chevron-forward" size={20} color="#b0b0b0" />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {selectedConstellation}的配对概览
        </Text>
        <Text style={styles.subtitle}>查看与其他星座的匹配程度</Text>
      </View>
      
      {renderConstellationSelector()}
      
      <FlatList
        data={overviewData}
        renderItem={renderOverviewItem}
        keyExtractor={(item) => item.constellation}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#0000ff']}
            tintColor="#0000ff"
          />
        }
      />

      {/* 配对指南提示 */}
      <View style={styles.guideContainer}>
        <Text style={styles.guideTitle}>配对指南</Text>
        <View style={styles.guideItem}>
          <View style={[styles.guideDot, { backgroundColor: '#4caf50' }]} />
          <Text style={styles.guideText}>80%以上: 天生一对，相处融洽</Text>
        </View>
        <View style={styles.guideItem}>
          <View style={[styles.guideDot, { backgroundColor: '#8bc34a' }]} />
          <Text style={styles.guideText}>60-79%: 非常契合，有共同语言</Text>
        </View>
        <View style={styles.guideItem}>
          <View style={[styles.guideDot, { backgroundColor: '#ffeb3b' }]} />
          <Text style={styles.guideText}>40-59%: 还不错，需要一些磨合</Text>
        </View>
        <View style={styles.guideItem}>
          <View style={[styles.guideDot, { backgroundColor: '#ff9800' }]} />
          <Text style={styles.guideText}>20-39%: 需要努力，存在挑战</Text>
        </View>
        <View style={styles.guideItem}>
          <View style={[styles.guideDot, { backgroundColor: '#f44336' }]} />
          <Text style={styles.guideText}>20%以下: 挑战较大，需要理解</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a2a',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a2a',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#b0b0b0',
  },
  constellationSelector: {
    marginBottom: 16,
  },
  constellationChipContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  constellationChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1a1a3a',
    marginHorizontal: 4,
  },
  constellationChipSelected: {
    backgroundColor: '#0000ff',
  },
  constellationChipText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  constellationChipTextSelected: {
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  overviewItem: {
    backgroundColor: '#1a1a3a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  constellationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 80,
  },
  constellationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 8,
  },
  scoreInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  scoreBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#2a2a4a',
    borderRadius: 4,
    marginRight: 12,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  matchScore: {
    fontSize: 16,
    fontWeight: 'bold',
    minWidth: 40,
    textAlign: 'right',
  },
  scoreDescription: {
    fontSize: 14,
    color: '#b0b0b0',
    marginRight: 8,
  },
  guideContainer: {
    backgroundColor: '#1a1a3a',
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
  },
  guideTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  guideItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  guideDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  guideText: {
    fontSize: 14,
    color: '#b0b0b0',
  },
});

export default CompatibilityOverview;