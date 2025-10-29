import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import compatibilityService from '../services/compatibilityService';

const CompatibilityHistory = () => {
  const navigation = useNavigation();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadHistory = async () => {
    try {
      const data = await compatibilityService.getCompatibilityHistory();
      setHistory(data);
    } catch (error) {
      Alert.alert('错误', '加载配对历史失败，请稍后重试');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadHistory();
  };

  const handleItemPress = (item) => {
    navigation.navigate('CompatibilityAnalysisPage', {
      constellation1: item.constellation1,
      constellation2: item.constellation2,
      savedAnalysis: item
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.historyItem} 
      onPress={() => handleItemPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.constellationPair}>
        <View style={styles.constellationInfo}>
          <Text style={styles.constellationName}>{item.constellation1}</Text>
          <Text style={styles.constellationLabel}>星座1</Text>
        </View>
        <Ionicons name="heart" size={20} color="#ff6b8b" style={styles.heartIcon} />
        <View style={styles.constellationInfo}>
          <Text style={styles.constellationName}>{item.constellation2}</Text>
          <Text style={styles.constellationLabel}>星座2</Text>
        </View>
      </View>
      <View style={styles.matchInfo}>
        <Text style={styles.matchScore}>匹配度: {item.matchScore}%</Text>
        <Text style={styles.matchDate}>{formatDate(item.createdAt)}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#b0b0b0" />
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="heart-outline" size={64} color="#555" />
      <Text style={styles.emptyText}>暂无保存的配对分析</Text>
      <TouchableOpacity 
        style={styles.startButton}
        onPress={() => navigation.navigate('CompatibilityHomePage')}
      >
        <Text style={styles.startButtonText}>开始新的配对分析</Text>
      </TouchableOpacity>
    </View>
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
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#0000ff']}
            tintColor="#0000ff"
          />
        }
      />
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
  listContent: {
    padding: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },
  historyItem: {
    backgroundColor: '#1a1a3a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#0000ff',
  },
  constellationPair: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  constellationInfo: {
    alignItems: 'center',
    minWidth: 80,
  },
  constellationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  constellationLabel: {
    fontSize: 12,
    color: '#b0b0b0',
  },
  heartIcon: {
    marginHorizontal: 16,
  },
  matchInfo: {
    alignItems: 'flex-end',
    marginRight: 12,
  },
  matchScore: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00ccff',
    marginBottom: 4,
  },
  matchDate: {
    fontSize: 12,
    color: '#888',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    marginTop: 16,
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: '#0000ff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  startButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CompatibilityHistory;