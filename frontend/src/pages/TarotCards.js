import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tarotService } from '../services/tarotService';

const TarotCards = () => {
  const [cards, setCards] = useState([]);
  const [filteredCards, setFilteredCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showCardDetail, setShowCardDetail] = useState(false);
  const [filterType, setFilterType] = useState('all'); // all, major, minor
  const [filterSuit, setFilterSuit] = useState('all'); // all, wands, cups, swords, pentacles
  
  // 获取所有塔罗牌
  useEffect(() => {
    const fetchCards = async () => {
      try {
        let allCards;
        try {
          allCards = await tarotService.getAllCards();
        } catch (apiError) {
          console.log('API调用失败，使用模拟数据');
          // 使用默认的模拟塔罗牌数据
          const mockCards = generateMockTarotCards();
          allCards = mockCards;
        }
        setCards(allCards);
        setFilteredCards(allCards);
      } catch (error) {
        console.error('Error fetching tarot cards:', error);
        // 即使发生错误也提供基本的模拟数据
        const fallbackCards = generateMockTarotCards();
        setCards(fallbackCards);
        setFilteredCards(fallbackCards);
      }
    };
    
    fetchCards();
  }, []);
  
  // 生成模拟塔罗牌数据
  const generateMockTarotCards = () => {
    const majorArcana = [
      { id: 'major-0', name: '愚者', number: 0, type: 'major', keywords: ['新开始', '冒险', '自由'], meanings: { upright: '代表新的开始和冒险，鼓励你充满信心地迎接未知的旅程。', reversed: '可能表示鲁莽或缺乏计划，提醒你在行动前要谨慎思考。' } },
      { id: 'major-1', name: '魔术师', number: 1, type: 'major', keywords: ['创造', '自信', '技能'], meanings: { upright: '象征创造力和自信，暗示你拥有实现目标所需的全部技能和资源。', reversed: '可能表示创造力受阻或缺乏自信，提醒你重新审视自己的能力。' } },
      { id: 'major-2', name: '女祭司', number: 2, type: 'major', keywords: ['直觉', '内在智慧', '神秘'], meanings: { upright: '象征直觉和内在智慧，提醒你倾听内心的声音，相信你的直觉。', reversed: '可能表示忽视直觉或缺乏自我反思，提醒你要关注内心世界。' } },
      { id: 'major-3', name: '皇后', number: 3, type: 'major', keywords: ['丰饶', '母性', '创造力'], meanings: { upright: '代表丰饶和创造力，暗示你正处于一个充满生产力的时期。', reversed: '可能表示创造力受阻或过度依赖他人，提醒你要独立和自信。' } },
      { id: 'major-4', name: '皇帝', number: 4, type: 'major', keywords: ['权威', '结构', '控制'], meanings: { upright: '象征权威和结构，暗示需要明确的领导和组织。', reversed: '可能表示独裁或缺乏自律，提醒你要平衡权威和灵活性。' } },
      { id: 'major-5', name: '教皇', number: 5, type: 'major', keywords: ['传统', '指导', '价值观'], meanings: { upright: '代表传统和精神指导，暗示寻求指导或遵循既定的道路。', reversed: '可能表示盲目追随或质疑传统，提醒你要形成自己的价值观。' } },
    ];
    
    const minorArcana = [
      // 权杖牌组
      { id: 'wands-1', name: '权杖Ace', number: 1, type: 'minor', suit: 'wands', keywords: ['新开始', '热情', '创造力'], meanings: { upright: '代表新的开始和创造力的爆发，是一个充满活力的起点。', reversed: '可能表示能量受阻或缺乏动力，提醒你寻找激情和动力。' } },
      { id: 'wands-2', name: '权杖二', number: 2, type: 'minor', suit: 'wands', keywords: ['计划', '选择', '平衡'], meanings: { upright: '象征计划和选择，暗示你有能力平衡不同的选择和机会。', reversed: '可能表示犹豫不决或计划不周，提醒你需要明确目标。' } },
      // 圣杯牌组
      { id: 'cups-1', name: '圣杯Ace', number: 1, type: 'minor', suit: 'cups', keywords: ['爱', '情感', '新关系'], meanings: { upright: '代表新的情感开始和爱的流露，是一个充满情感的起点。', reversed: '可能表示情感障碍或失望，提醒你要开放心灵。' } },
      { id: 'cups-2', name: '圣杯二', number: 2, type: 'minor', suit: 'cups', keywords: ['伙伴关系', '合作', '和谐'], meanings: { upright: '象征和谐的关系和合作，暗示良好的互动和沟通。', reversed: '可能表示关系紧张或合作困难，提醒你要增进理解。' } },
      // 宝剑牌组
      { id: 'swords-1', name: '宝剑Ace', number: 1, type: 'minor', suit: 'swords', keywords: ['思想', '突破', '清晰'], meanings: { upright: '代表清晰的思维和新的想法，暗示突破性的思维和洞察力。', reversed: '可能表示思维混乱或误解，提醒你需要清晰思考。' } },
      { id: 'swords-2', name: '宝剑二', number: 2, type: 'minor', suit: 'swords', keywords: ['决策', '僵局', '平衡'], meanings: { upright: '象征需要做出决策和突破僵局，暗示平衡不同观点的能力。', reversed: '可能表示逃避决策或陷入困境，提醒你要面对问题。' } },
      // 星币牌组
      { id: 'pentacles-1', name: '星币Ace', number: 1, type: 'minor', suit: 'pentacles', keywords: ['财富', '机会', '物质'], meanings: { upright: '代表新的财务机会和物质基础的建立，暗示财富的积累。', reversed: '可能表示财务困难或机会错失，提醒你要谨慎理财。' } },
      { id: 'pentacles-2', name: '星币二', number: 2, type: 'minor', suit: 'pentacles', keywords: ['平衡', '调整', '管理'], meanings: { upright: '象征财务平衡和资源管理，暗示有能力处理多重责任。', reversed: '可能表示财务压力或资源分配不均，提醒你要合理规划。' } },
    ];
    
    return [...majorArcana, ...minorArcana];
  };
  
  // 过滤卡片
  useEffect(() => {
    let result = [...cards];
    
    if (filterType !== 'all') {
      result = result.filter(card => card.type === filterType);
    }
    
    if (filterSuit !== 'all' && filterType === 'minor') {
      result = result.filter(card => card.suit === filterSuit);
    }
    
    setFilteredCards(result);
  }, [filterType, filterSuit, cards]);
  
  // 打开卡片详情
  const handleCardPress = (card) => {
    setSelectedCard(card);
    setShowCardDetail(true);
  };
  
  // 关闭卡片详情
  const handleCloseDetail = () => {
    setShowCardDetail(false);
    setSelectedCard(null);
  };
  
  // 获取牌组显示文本
  const getSuitText = (suit) => {
    const suitMap = {
      wands: '权杖',
      cups: '圣杯',
      swords: '宝剑',
      pentacles: '星币'
    };
    return suitMap[suit] || suit;
  };
  
  // 获取牌组图标
  const getSuitIcon = (suit) => {
    const iconMap = {
      wands: '🔥',
      cups: '💧',
      swords: '🗡️',
      pentacles: '💰'
    };
    return iconMap[suit] || '🃏';
  };
  
  // 渲染过滤器
  const renderFilters = () => (
    <View style={styles.filterContainer}>
      <View style={styles.filterSection}>
        <Text style={styles.filterTitle}>类型</Text>
        <View style={styles.filterButtons}>
          <TouchableOpacity 
            style={[styles.filterButton, filterType === 'all' && styles.activeFilterButton]}
            onPress={() => setFilterType('all')}
          >
            <Text style={[styles.filterButtonText, filterType === 'all' && styles.activeFilterButtonText]}>全部</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filterType === 'major' && styles.activeFilterButton]}
            onPress={() => setFilterType('major')}
          >
            <Text style={[styles.filterButtonText, filterType === 'major' && styles.activeFilterButtonText]}>大阿卡那</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filterType === 'minor' && styles.activeFilterButton]}
            onPress={() => setFilterType('minor')}
          >
            <Text style={[styles.filterButtonText, filterType === 'minor' && styles.activeFilterButtonText]}>小阿卡那</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {filterType === 'minor' && (
        <View style={styles.filterSection}>
          <Text style={styles.filterTitle}>牌组</Text>
          <View style={styles.filterButtons}>
            <TouchableOpacity 
              style={[styles.filterButton, filterSuit === 'all' && styles.activeFilterButton]}
              onPress={() => setFilterSuit('all')}
            >
              <Text style={[styles.filterButtonText, filterSuit === 'all' && styles.activeFilterButtonText]}>全部</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterButton, filterSuit === 'wands' && styles.activeFilterButton]}
              onPress={() => setFilterSuit('wands')}
            >
              <Text style={[styles.filterButtonText, filterSuit === 'wands' && styles.activeFilterButtonText]}>权杖</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterButton, filterSuit === 'cups' && styles.activeFilterButton]}
              onPress={() => setFilterSuit('cups')}
            >
              <Text style={[styles.filterButtonText, filterSuit === 'cups' && styles.activeFilterButtonText]}>圣杯</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterButton, filterSuit === 'swords' && styles.activeFilterButton]}
              onPress={() => setFilterSuit('swords')}
            >
              <Text style={[styles.filterButtonText, filterSuit === 'swords' && styles.activeFilterButtonText]}>宝剑</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterButton, filterSuit === 'pentacles' && styles.activeFilterButton]}
              onPress={() => setFilterSuit('pentacles')}
            >
              <Text style={[styles.filterButtonText, filterSuit === 'pentacles' && styles.activeFilterButtonText]}>星币</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
  
  // 渲染卡片项
  const renderCardItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.cardItem}
      onPress={() => handleCardPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.cardIconContainer}>
        <Text style={styles.cardIcon}>{getSuitIcon(item.suit)}</Text>
      </View>
      <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
      {item.number && (
        <Text style={styles.cardNumber}>#{item.number}</Text>
      )}
      {item.suit && (
        <Text style={styles.cardSuit}>{getSuitText(item.suit)}</Text>
      )}
    </TouchableOpacity>
  );
  
  // 渲染卡片详情模态框
  const renderCardDetail = () => (
    <Modal
      visible={showCardDetail}
      animationType="slide"
      transparent={true}
      onRequestClose={handleCloseDetail}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={handleCloseDetail}
          >
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
          
          {selectedCard && (
            <ScrollView contentContainerStyle={styles.detailContent}>
              <View style={styles.detailHeader}>
                <Text style={styles.detailIcon}>{getSuitIcon(selectedCard.suit)}</Text>
                <Text style={styles.detailName}>{selectedCard.name}</Text>
                {selectedCard.number && (
                  <Text style={styles.detailNumber}>#{selectedCard.number}</Text>
                )}
                {selectedCard.suit && (
                  <Text style={styles.detailSuit}>{getSuitText(selectedCard.suit)}</Text>
                )}
                <Text style={styles.detailType}>
                  {selectedCard.type === 'major' ? '大阿卡那' : '小阿卡那'}
                </Text>
              </View>
              
              <View style={styles.meaningSection}>
                <Text style={styles.sectionTitle}>正位含义</Text>
                <Text style={styles.meaningText}>{selectedCard.meanings?.upright || '暂无描述'}</Text>
              </View>
              
              <View style={styles.meaningSection}>
                <Text style={styles.sectionTitle}>逆位含义</Text>
                <Text style={styles.meaningText}>{selectedCard.meanings?.reversed || '暂无描述'}</Text>
              </View>
              
              {selectedCard.keywords && (
                <View style={styles.keywordsSection}>
                  <Text style={styles.sectionTitle}>关键词</Text>
                  <View style={styles.keywordsContainer}>
                    {selectedCard.keywords.map((keyword, index) => (
                      <View key={index} style={styles.keywordTag}>
                        <Text style={styles.keywordText}>{keyword}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>塔罗牌图鉴</Text>
      </View>
      
      {renderFilters()}
      
      <FlatList
        data={filteredCards}
        renderItem={renderCardItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />
      
      {renderCardDetail()}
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
  filterContainer: {
    backgroundColor: '#1a1a3a', // 深色背景
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  filterSection: {
    marginBottom: 10,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 8,
  },
  filterButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  filterButton: {
    backgroundColor: '#2a2a4a', // 深色按钮背景
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#4a4a6a',
  },
  activeFilterButton: {
    backgroundColor: '#9c27b0',
    borderColor: '#ba68c8',
  },
  filterButtonText: {
    fontSize: 12,
    color: '#cccccc', // 浅灰色文字
  },
  activeFilterButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  listContent: {
    padding: 10,
  },
  row: {
    justifyContent: 'space-between',
  },
  cardItem: {
    width: '48%',
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  cardIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2a2a4a', // 深色图标背景
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#4a4a6a',
  },
  cardIcon: {
    fontSize: 30,
  },
  cardName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 5,
    textAlign: 'center',
  },
  cardNumber: {
    fontSize: 12,
    color: '#b0b0d0', // 浅灰色文字
    marginBottom: 3,
  },
  cardSuit: {
    fontSize: 12,
    color: '#b0b0d0', // 浅灰色文字
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)', // 更深的半透明背景
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    backgroundColor: '#1a1a3a', // 深色模态框背景
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: '#4a4a6a',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    backgroundColor: '#2a2a4a',
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: '#ffffff', // 白色关闭按钮
  },
  detailContent: {
    paddingTop: 20,
  },
  detailHeader: {
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4a', // 深色边框
  },
  detailIcon: {
    fontSize: 80,
    marginBottom: 15,
  },
  detailName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 8,
    textShadowColor: 'rgba(138, 43, 226, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  detailNumber: {
    fontSize: 16,
    color: '#b0b0d0', // 浅灰色文字
    marginBottom: 5,
  },
  detailSuit: {
    fontSize: 16,
    color: '#b0b0d0', // 浅灰色文字
    marginBottom: 5,
  },
  detailType: {
    fontSize: 14,
    color: '#ffffff', // 白色文字
    backgroundColor: '#9c27b0', // 紫色背景
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ba68c8',
  },
  meaningSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 10,
    textShadowColor: 'rgba(138, 43, 226, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  meaningText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#e0e0ff', // 浅色文字
  },
  keywordsSection: {
    marginBottom: 20,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  keywordTag: {
    backgroundColor: '#2a2a4a', // 深色标签背景
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#4a4a6a',
  },
  keywordText: {
    fontSize: 12,
    color: '#9c27b0', // 紫色文字
    fontWeight: 'bold',
  },
});

export default TarotCards;