import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { getDailyFortune, getWeeklyFortune, getMonthlyFortune } from '../services/fortuneService';

const FortuneType = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
};

const ConstellationFortuneSection = ({ constellationId }) => {
  const [activeType, setActiveType] = useState(FortuneType.DAILY);
  const [fortuneData, setFortuneData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // 获取运势数据
  const fetchFortuneData = async (type, isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      
      let data;
      switch (type) {
        case FortuneType.DAILY:
          data = await getDailyFortune(constellationId);
          break;
        case FortuneType.WEEKLY:
          data = await getWeeklyFortune(constellationId);
          break;
        case FortuneType.MONTHLY:
          data = await getMonthlyFortune(constellationId);
          break;
        default:
          data = await getDailyFortune(constellationId);
      }
      
      setFortuneData(data);
    } catch (err) {
      console.error(`获取${getTypeText(type)}运势失败:`, err);
      setError(`获取${getTypeText(type)}运势失败，请稍后重试`);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // 切换运势类型
  const handleTypeChange = (type) => {
    setActiveType(type);
    fetchFortuneData(type);
  };

  useEffect(() => {
    fetchFortuneData(activeType);
  }, [constellationId]);

  // 获取类型文本
  const getTypeText = (type) => {
    switch (type) {
      case FortuneType.DAILY:
        return '每日';
      case FortuneType.WEEKLY:
        return '每周';
      case FortuneType.MONTHLY:
        return '每月';
      default:
        return '';
    }
  };

  // 根据评分获取颜色
  const getScoreColor = (score) => {
    switch (score) {
      case 5:
        return '#4CAF50';
      case 4:
        return '#8BC34A';
      case 3:
        return '#FFC107';
      case 2:
        return '#FF9800';
      case 1:
        return '#F44336';
      default:
        return '#757575';
    }
  };

  // 获取评分描述
  const getScoreDescription = (score) => {
    const descriptions = [
      '很差',
      '较差',
      '一般',
      '良好',
      '优秀',
      '极佳'
    ];
    return descriptions[score] || '';
  };

  // 渲染运势详情卡片
  const renderFortuneDetailItem = (title, iconName, detail) => {
    return (
      <View style={styles.detailCard}>
        <View style={styles.detailHeader}>
          <FontAwesome name={iconName} size={18} color="#0a0a2a" />
          <Text style={styles.detailTitle}>{title}</Text>
          <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(detail.score) }]}>
            <Text style={styles.scoreText}>{detail.score}</Text>
          </View>
          <Text style={styles.scoreDescription}>{getScoreDescription(detail.score)}</Text>
        </View>
        <Text style={styles.detailContent}>{detail.description}</Text>
      </View>
    );
  };

  // 渲染顶部切换按钮
  const renderTypeTabs = () => {
    return (
      <View style={styles.tabContainer}>
        {Object.values(FortuneType).map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.tabButton,
              activeType === type && styles.activeTabButton
            ]}
            onPress={() => handleTypeChange(type)}
          >
            <Text
              style={[
                styles.tabButtonText,
                activeType === type && styles.activeTabButtonText
              ]}
            >
              {getTypeText(type)}运势
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  // 渲染运势头部信息
  const renderFortuneHeader = () => {
    if (!fortuneData) return null;

    const periodText = activeType === FortuneType.DAILY 
      ? new Date(fortuneData.date).toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })
      : activeType === FortuneType.WEEKLY 
        ? `第${fortuneData.week.split('-W')[1]}周`
        : fortuneData.month;

    return (
      <View style={styles.fortuneHeader}>
        <Text style={styles.fortunePeriod}>{periodText}</Text>
        <Text style={styles.fortuneTitle}>{fortuneData.title}</Text>
        <Text style={styles.fortuneOverview}>{fortuneData.overview}</Text>
      </View>
    );
  };

  // 渲染幸运数字和颜色
  const renderLuckyInfo = () => {
    if (!fortuneData) return null;

    return (
      <View style={styles.luckyInfoContainer}>
        <View style={styles.luckyItem}>
          <Text style={styles.luckyTitle}>幸运数字</Text>
          <View style={styles.luckyNumbers}>
            {fortuneData.luckyNumbers.map((number, index) => (
              <View key={index} style={styles.luckyNumberBadge}>
                <Text style={styles.luckyNumberText}>{number}</Text>
              </View>
            ))}
          </View>
        </View>
        
        <View style={styles.luckyItem}>
          <Text style={styles.luckyTitle}>幸运颜色</Text>
          <View style={styles.luckyColorContainer}>
            <View 
              style={[
                styles.luckyColorBadge, 
                { backgroundColor: fortuneData.luckyColor }
              ]}
            />
            <Text style={styles.luckyColorText}>{fortuneData.luckyColor}</Text>
          </View>
        </View>
      </View>
    );
  };

  // 渲染建议
  const renderAdvice = () => {
    if (!fortuneData) return null;

    return (
      <View style={styles.adviceContainer}>
        <View style={styles.adviceHeader}>
          <FontAwesome name="lightbulb-o" size={20} color="#FFC107" />
          <Text style={styles.adviceTitle}>今日建议</Text>
        </View>
        <Text style={styles.adviceContent}>{fortuneData.advice}</Text>
      </View>
    );
  };

  // 渲染加载状态
  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0a0a2a" />
      </View>
    );
  }

  // 渲染错误状态
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <FontAwesome name="exclamation-circle" size={40} color="#F44336" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity 
          style={styles.retryButton} 
          onPress={() => fetchFortuneData(activeType)}
        >
          <Text style={styles.retryButtonText}>重试</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {renderTypeTabs()}
      
      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchFortuneData(activeType, true)}
            colors={['#0a0a2a']}
            tintColor="#0a0a2a"
          />
        }
      >
        {renderFortuneHeader()}
        {renderLuckyInfo()}
        {renderAdvice()}
        
        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>详细运势</Text>
          
          {fortuneData && (
            <>
              {renderFortuneDetailItem('爱情', 'heart', fortuneData.details.love)}
              {renderFortuneDetailItem('事业', 'briefcase', fortuneData.details.career)}
              {renderFortuneDetailItem('财运', 'money', fortuneData.details.money)}
              {renderFortuneDetailItem('健康', 'heartbeat', fortuneData.details.health)}
              {renderFortuneDetailItem('总体', 'star', fortuneData.details.overall)}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  activeTabButton: {
    borderBottomWidth: 3,
    borderBottomColor: '#0a0a2a',
  },
  tabButtonText: {
    fontSize: 16,
    color: '#666',
  },
  activeTabButtonText: {
    color: '#0a0a2a',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  fortuneHeader: {
    backgroundColor: '#0a0a2a',
    padding: 20,
  },
  fortunePeriod: {
    fontSize: 14,
    color: '#b0b0ff',
    marginBottom: 8,
  },
  fortuneTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  fortuneOverview: {
    fontSize: 15,
    color: '#e0e0e0',
    lineHeight: 22,
  },
  luckyInfoContainer: {
    backgroundColor: '#ffffff',
    marginTop: 10,
    padding: 15,
  },
  luckyItem: {
    marginBottom: 15,
  },
  luckyItem: {
    marginBottom: 15,
  },
  luckyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  luckyNumbers: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  luckyNumberBadge: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  luckyNumberText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  luckyColorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  luckyColorBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    marginRight: 10,
  },
  luckyColorText: {
    fontSize: 16,
    color: '#333',
  },
  adviceContainer: {
    backgroundColor: '#fff9c4',
    margin: 10,
    padding: 15,
    borderRadius: 8,
  },
  adviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  adviceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f57c00',
    marginLeft: 10,
  },
  adviceContent: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  detailsSection: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  detailCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  scoreBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  scoreText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  scoreDescription: {
    fontSize: 12,
    color: '#666',
  },
  detailContent: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    marginTop: 15,
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#0a0a2a',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 16,
  },
});

export default ConstellationFortuneSection;