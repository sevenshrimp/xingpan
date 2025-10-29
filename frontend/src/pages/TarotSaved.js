import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tarotService } from '../services/tarotService';

const TarotSaved = () => {
  const navigation = useNavigation();
  const [savedReadings, setSavedReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // 获取保存的解读记录
  const fetchSavedReadings = async () => {
    try {
      let readings;
      try {
        readings = await tarotService.getSavedReadings();
      } catch (apiError) {
        console.log('API调用失败，使用模拟数据');
        // 使用模拟数据
        readings = generateMockSavedReadings();
        Alert.alert('提示', '正在使用模拟数据，保存的解读记录仅供参考');
      }
      setSavedReadings(readings);
    } catch (error) {
      Alert.alert('错误', '获取保存的解读记录失败');
      console.error('Fetch saved readings error:', error);
      // 即使发生错误也提供基本的模拟数据
      const fallbackReadings = generateMockSavedReadings();
      setSavedReadings(fallbackReadings);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };
  
  // 生成模拟保存的解读数据
  const generateMockSavedReadings = () => {
    const tarotCards = [
      { name: '愚者', position: 'upright' },
      { name: '魔术师', position: 'upright' },
      { name: '女祭司', position: 'reversed' },
      { name: '皇帝', position: 'upright' },
      { name: '皇后', position: 'reversed' },
      { name: '战车', position: 'upright' },
    ];
    
    return [
      {
        id: 'mock-1',
        readingType: 'single',
        question: '我应该接受新的工作机会吗？',
        cards: [{...tarotCards[0]}],
        interpretation: '愚者（正位）象征着新的开始和冒险。这个新的工作机会可能正是你需要的冒险，它将为你带来成长和新的体验。虽然前方可能有不确定因素，但现在是迈出舒适区的好时机。',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2天前
      },
      {
        id: 'mock-2',
        readingType: 'three',
        question: '我与伴侣的关系未来会如何发展？',
        cards: [tarotCards[1], tarotCards[2], tarotCards[3]],
        interpretation: '过去（魔术师，正位）：你们的关系始于强烈的吸引力和创造力。现在（女祭司，逆位）：可能存在沟通不畅或误解。未来（皇帝，正位）：关系有机会变得更加稳定和安全。建议坦诚交流，共同努力建立更坚实的基础。',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5天前
      },
      {
        id: 'mock-3',
        readingType: 'single',
        question: '我最近的财务状况会改善吗？',
        cards: [{...tarotCards[4]}],
        interpretation: '皇后（逆位）暗示财务方面可能需要更加谨慎和自律。现在可能不是投资或花费大量资金的好时机。建议制定预算，审视你的消费习惯，并专注于长期稳定的财务计划。耐心和自律将帮助你度过这段时期。',
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString() // 8天前
      },
      {
        id: 'mock-4',
        readingType: 'three',
        question: '我的健康状况未来三个月会如何？',
        cards: [tarotCards[2], tarotCards[4], tarotCards[5]],
        interpretation: '过去（女祭司，逆位）：你可能忽视了身体的警告信号。现在（皇后，逆位）：健康可能需要更多关注和滋养。未来（战车，正位）：通过积极的行动和决心，健康状况有望显著改善。建议更加关注饮食、休息和适当的锻炼。',
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString() // 14天前
      }
    ];
  };
  
  useEffect(() => {
    fetchSavedReadings();
  }, []);
  
  // 刷新数据
  const handleRefresh = () => {
    setRefreshing(true);
    fetchSavedReadings();
  };
  
  // 查看解读详情
  const handleViewReading = (reading) => {
    // 由于可能使用的是模拟数据，直接将整个reading对象传递给详情页
    navigation.navigate('TarotReadingDetail', { reading });
  };
  
  // 格式化日期
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  // 获取解读类型显示文本
  const getReadingTypeText = (type) => {
    return type === 'single' ? '单张牌解读' : '三张牌解读';
  };
  
  // 获取卡片预览信息
  const getCardsPreview = (cards) => {
    if (!cards || cards.length === 0) return '暂无卡片';
    if (cards.length <= 2) {
      return cards.map(card => `${card.name}${card.position === 'reversed' ? '(逆)' : '(正)'}`).join(', ');
    }
    return `${cards[0].name}${cards[0].position === 'reversed' ? '(逆)' : '(正)'} 等 ${cards.length} 张牌`;
  };
  
  // 渲染每个保存的解读记录项
  const renderReadingItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.readingItem}
      onPress={() => handleViewReading(item)}
      activeOpacity={0.7}
    >
      <View style={styles.itemHeader}>
        <Text style={styles.readingType}>{getReadingTypeText(item.readingType)}</Text>
        <Text style={styles.date}>{formatDate(item.createdAt)}</Text>
      </View>
      
      <Text style={styles.question} numberOfLines={2}>
        {item.question}
      </Text>
      
      <Text style={styles.cardsPreview} numberOfLines={1}>
        {getCardsPreview(item.cards)}
      </Text>
      
      <View style={styles.itemFooter}>
        <Text style={styles.interpretationPreview} numberOfLines={2}>
          {item.interpretation.substring(0, 80)}...
        </Text>
      </View>
    </TouchableOpacity>
  );
  
  // 渲染空状态
  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>📜</Text>
      <Text style={styles.emptyText}>暂无保存的解读记录</Text>
      <Text style={styles.emptySubtext}>完成塔罗牌解读后，点击保存按钮可将结果保存到这里</Text>
    </View>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>保存的解读</Text>
      </View>
      
      <FlatList
        data={savedReadings}
        renderItem={renderReadingItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={!loading ? renderEmptyState : null}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a2a', // 深色背景
  },
  header: {
    backgroundColor: '#1a1a3a', // 深色标题栏
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4a', // 深色边框
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    textShadowColor: 'rgba(138, 43, 226, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  listContent: {
    flexGrow: 1,
    padding: 15,
  },
  readingItem: {
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  readingType: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    backgroundColor: '#9c27b0', // 紫色背景
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ba68c8',
  },
  date: {
    fontSize: 12,
    color: '#b0b0d0', // 浅灰色文字
  },
  question: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 8,
    lineHeight: 22,
  },
  cardsPreview: {
    fontSize: 14,
    color: '#e0e0ff', // 浅色文字
    backgroundColor: '#2a2a4a', // 深色背景
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#4a4a6a',
  },
  itemFooter: {
    borderTopWidth: 1,
    borderTopColor: '#2a2a4a', // 深色边框
    paddingTop: 10,
  },
  interpretationPreview: {
    fontSize: 14,
    color: '#b0b0d0', // 浅灰色文字
    lineHeight: 20,
    fontStyle: 'italic',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#b0b0d0', // 浅灰色文字
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 20,
  },
});

export default TarotSaved;