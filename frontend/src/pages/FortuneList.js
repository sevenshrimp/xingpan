import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  Image
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FontAwesome } from '@expo/vector-icons';
import { getTodaysFortunes } from '../services/fortuneService';
import { getElementColor } from '../utils/constellationUtils';

const FortuneList = () => {
  const navigation = useNavigation();
  const [fortunes, setFortunes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // 获取当日运势数据
  const fetchFortunes = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      const data = await getTodaysFortunes();
      setFortunes(data);
    } catch (err) {
      console.error('获取运势数据失败:', err);
      setError('获取运势数据失败，请稍后重试');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchFortunes();
  }, []);

  // 渲染运势卡片
  const renderFortuneItem = ({ item, index }) => {
    const elementColor = getElementColor(item.constellation.element);
    const rankEmoji = index < 3 ? ['🥇', '🥈', '🥉'][index] : `${index + 1}`;
    
    return (
      <TouchableOpacity
        style={[styles.fortuneCard, { borderLeftColor: elementColor }]}
        onPress={() => navigation.navigate('ConstellationDetail', {
          constellationId: item.constellation._id,
          constellationName: item.constellation.name
        })}
        activeOpacity={0.7}
      >
        <View style={styles.rankContainer}>
          <Text style={styles.rankText}>{rankEmoji}</Text>
        </View>
        
        <View style={styles.constellationInfo}>
          <Text style={styles.constellationName}>{item.constellation.name}</Text>
          <Text style={styles.constellationSymbol}>{item.constellation.symbol}</Text>
        </View>
        
        <View style={styles.scoreContainer}>
          <View style={[styles.scoreBadge, { backgroundColor: getScoreColor(item.details.overall.score) }]}>
            <Text style={styles.scoreText}>{item.details.overall.score}</Text>
          </View>
          <Text style={styles.scoreLabel}>总体评分</Text>
        </View>
        
        <View style={styles.fortuneOverview}>
          <Text style={styles.overviewText} numberOfLines={2}>{item.title}</Text>
        </View>
        
        <FontAwesome name="chevron-right" size={20} color="#666" style={styles.arrowIcon} />
      </TouchableOpacity>
    );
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

  // 渲染头部
  const renderHeader = () => {
    return (
      <View style={styles.header}>
        <Text style={styles.headerTitle}>今日星座运势排行</Text>
        <Text style={styles.headerDate}>{new Date().toLocaleDateString('zh-CN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          weekday: 'long'
        })}</Text>
      </View>
    );
  };

  // 渲染加载状态
  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0a0a2a" />
        <Text style={styles.loadingText}>正在加载运势数据...</Text>
      </View>
    );
  }

  // 渲染错误状态
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <FontAwesome name="exclamation-circle" size={50} color="#F44336" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => fetchFortunes()}>
          <Text style={styles.retryButtonText}>重试</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={fortunes}
        renderItem={renderFortuneItem}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={renderHeader}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchFortunes(true)}
            colors={['#0a0a2a']}
            tintColor="#0a0a2a"
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>暂无运势数据</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#0a0a2a',
    padding: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  headerDate: {
    fontSize: 16,
    color: '#b0b0ff',
  },
  fortuneCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderLeftWidth: 4,
    alignItems: 'center',
  },
  rankContainer: {
    marginRight: 12,
  },
  rankText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  constellationInfo: {
    marginRight: 15,
  },
  constellationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  constellationSymbol: {
    fontSize: 24,
    marginTop: 4,
  },
  scoreContainer: {
    marginRight: 15,
    alignItems: 'center',
  },
  scoreBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  fortuneOverview: {
    flex: 1,
    marginRight: 10,
  },
  overviewText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  arrowIcon: {
    marginLeft: 5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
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
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default FortuneList;