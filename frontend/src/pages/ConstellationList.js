import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { fetchAllConstellations } from '../services/api';

const ConstellationList = () => {
  const navigation = useNavigation();
  const [constellations, setConstellations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredConstellations, setFilteredConstellations] = useState([]);

  // 星座元素对应的颜色和图标
  const elementInfo = {
    fire: { color: '#FF6B6B', icon: 'whatshot' },
    earth: { color: '#4CAF50', icon: 'landscape' },
    air: { color: '#2196F3', icon: 'air' },
    water: { color: '#03A9F4', icon: 'waves' }
  };

  // 生成模拟星座数据
  const generateMockConstellations = () => {
    return [
      {
        _id: '1',
        name: '白羊座',
        englishName: 'Aries',
        element: 'fire',
        modality: '基本',
        viewCount: 12345,
        shortDescription: '热情、充满活力、勇敢且富有冒险精神',
        description: '白羊座是黄道带的第一个星座，代表着新的开始和领导力。出生于这个星座的人通常充满热情和活力，勇敢且富有冒险精神。他们是天生的领导者，喜欢接受挑战并开创先河。'
      },
      {
        _id: '2',
        name: '金牛座',
        englishName: 'Taurus',
        element: 'earth',
        modality: '固定',
        viewCount: 9876,
        shortDescription: '务实、稳定、有耐心且注重物质享受',
        description: '金牛座是黄道带的第二个星座，代表着稳定和耐心。出生于这个星座的人通常务实可靠，有着非凡的耐心，同时也注重物质享受和安全感。他们对生活品质有着较高的要求。'
      },
      {
        _id: '3',
        name: '双子座',
        englishName: 'Gemini',
        element: 'air',
        modality: '变动',
        viewCount: 8765,
        shortDescription: '聪明、好奇、善于沟通且适应性强',
        description: '双子座是黄道带的第三个星座，代表着沟通和思维。出生于这个星座的人通常聪明好奇，善于表达和沟通，思维敏捷且适应性强。他们喜欢学习新知识，追求新鲜感和多样性。'
      },
      {
        _id: '4',
        name: '巨蟹座',
        englishName: 'Cancer',
        element: 'water',
        modality: '基本',
        viewCount: 7654,
        shortDescription: '情感丰富、善解人意、有爱心且顾家',
        description: '巨蟹座是黄道带的第四个星座，代表着情感和家庭。出生于这个星座的人通常情感丰富，善解人意，有着强烈的家庭观念和保护欲。他们重视情感连接和归属感。'
      },
      {
        _id: '5',
        name: '狮子座',
        englishName: 'Leo',
        element: 'fire',
        modality: '固定',
        viewCount: 6543,
        shortDescription: '自信、热情、慷慨且具有领导力',
        description: '狮子座是黄道带的第五个星座，代表着自我表达和创造力。出生于这个星座的人通常自信热情，慷慨大方，具有强烈的领导欲望和表演天赋。他们喜欢成为关注的焦点。'
      },
      {
        _id: '6',
        name: '处女座',
        englishName: 'Virgo',
        element: 'earth',
        modality: '变动',
        viewCount: 5432,
        shortDescription: '细心、务实、追求完美且有条理',
        description: '处女座是黄道带的第六个星座，代表着服务和分析。出生于这个星座的人通常细心谨慎，务实可靠，追求完美且有条理。他们善于分析问题，注重细节，乐于助人。'
      },
      {
        _id: '7',
        name: '天秤座',
        englishName: 'Libra',
        element: 'air',
        modality: '基本',
        viewCount: 4321,
        shortDescription: '优雅、公正、善于协调且追求和谐',
        description: '天秤座是黄道带的第七个星座，代表着平衡和关系。出生于这个星座的人通常优雅迷人，注重公正和公平，善于协调和外交，追求和谐与平衡。他们重视人际关系和美学。'
      },
      {
        _id: '8',
        name: '天蝎座',
        englishName: 'Scorpio',
        element: 'water',
        modality: '固定',
        viewCount: 3210,
        shortDescription: '深沉、神秘、有洞察力且意志力强',
        description: '天蝎座是黄道带的第八个星座，代表着转变和深度。出生于这个星座的人通常深沉神秘，具有敏锐的洞察力和强烈的意志力，情感丰富且热情似火。他们善于隐藏真实情感，喜欢探索深层次的事物。'
      },
      {
        _id: '9',
        name: '射手座',
        englishName: 'Sagittarius',
        element: 'fire',
        modality: '变动',
        viewCount: 2109,
        shortDescription: '乐观、自由、热爱冒险且哲学思考',
        description: '射手座是黄道带的第九个星座，代表着探索和扩张。出生于这个星座的人通常乐观开朗，热爱自由，喜欢冒险和旅行，有着开阔的视野和哲学思考。他们追求真理和智慧。'
      },
      {
        _id: '10',
        name: '摩羯座',
        englishName: 'Capricorn',
        element: 'earth',
        modality: '基本',
        viewCount: 1098,
        shortDescription: '务实、有责任感、有野心且自律',
        description: '摩羯座是黄道带的第十个星座，代表着成就和结构。出生于这个星座的人通常务实稳重，有强烈的责任感和野心，非常自律且有耐心。他们重视传统和实际成果，是可靠的长期规划者。'
      },
      {
        _id: '11',
        name: '水瓶座',
        englishName: 'Aquarius',
        element: 'air',
        modality: '固定',
        viewCount: 987,
        shortDescription: '创新、独立、理性且人道主义',
        description: '水瓶座是黄道带的第十一个星座，代表着革新和群体。出生于这个星座的人通常创新思维，独立自主，理性客观，有着强烈的人道主义精神。他们重视个人自由和社会进步。'
      },
      {
        _id: '12',
        name: '双鱼座',
        englishName: 'Pisces',
        element: 'water',
        modality: '变动',
        viewCount: 876,
        shortDescription: '敏感、富有想象力、慈悲且直觉敏锐',
        description: '双鱼座是黄道带的第十二个星座，代表着灵感和超越。出生于这个星座的人通常敏感细腻，富有想象力和创造力，慈悲为怀且直觉敏锐。他们情感丰富，善于理解他人的感受。'
      }
    ];
  };

  // 加载星座数据
  const loadConstellations = async () => {
    try {
      setLoading(true);
      let data;
      try {
        data = await fetchAllConstellations();
      } catch (apiError) {
        console.log('API调用失败，使用模拟数据');
        // 使用模拟数据
        data = generateMockConstellations();
        Alert.alert('提示', '正在使用模拟数据，星座信息仅供参考');
      }
      setConstellations(data);
      setFilteredConstellations(data);
    } catch (error) {
      console.error('Failed to load constellations:', error);
      // 即使发生错误也提供基本的模拟数据
      const fallbackData = generateMockConstellations();
      setConstellations(fallbackData);
      setFilteredConstellations(fallbackData);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // 初始加载和刷新
  useEffect(() => {
    loadConstellations();
  }, []);

  // 处理刷新
  const onRefresh = () => {
    setRefreshing(true);
    loadConstellations();
  };

  // 过滤星座
  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredConstellations(constellations);
    } else {
      setFilteredConstellations(
        constellations.filter(c => c.element === activeFilter)
      );
    }
  }, [activeFilter, constellations]);

  // 渲染星座卡片
  const renderConstellationCard = ({ item }) => {
    const element = elementInfo[item.element] || { color: '#666', icon: 'star' };
    
    return (
      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('ConstellationDetail', { id: item._id, name: item.name })}
        activeOpacity={0.7}
      >
        <View style={[styles.iconContainer, { backgroundColor: element.color + '20' }]}>
          <MaterialIcons name={element.icon} size={28} color={element.color} />
        </View>
        
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <Text style={styles.cardSubtitle}>{item.englishName}</Text>
          <Text style={styles.cardDescription} numberOfLines={2}>
            {item.shortDescription || item.description?.substring(0, 60) + '...'}
          </Text>
          
          <View style={styles.cardFooter}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.modality}</Text>
            </View>
            <Text style={styles.viewCount}>浏览 {item.viewCount || 0}</Text>
          </View>
        </View>
        
        <MaterialIcons name="chevron-right" size={24} color="#999" />
      </TouchableOpacity>
    );
  };

  // 渲染加载状态
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#9c27b0" />
          <Text style={styles.loadingText}>加载中...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>星座列表</Text>
        <TouchableOpacity onPress={() => navigation.navigate('DateToConstellation')}>
          <MaterialIcons name="calendar-today" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        <TouchableOpacity 
          style={[
            styles.filterButton, 
            activeFilter === 'all' && styles.activeFilterButton
          ]}
          onPress={() => setActiveFilter('all')}
        >
          <Text style={[
            styles.filterButtonText,
            activeFilter === 'all' && styles.activeFilterButtonText
          ]}>全部</Text>
        </TouchableOpacity>
        
        {Object.keys(elementInfo).map(element => (
          <TouchableOpacity 
            key={element}
            style={[
              styles.filterButton, 
              activeFilter === element && [
                styles.activeFilterButton, 
                { backgroundColor: elementInfo[element].color + '20' }
              ]
            ]}
            onPress={() => setActiveFilter(element)}
          >
            <MaterialIcons 
              name={elementInfo[element].icon} 
              size={16} 
              color={activeFilter === element ? elementInfo[element].color : '#666'} 
            />
            <Text style={[
              styles.filterButtonText,
              activeFilter === element && [
                styles.activeFilterButtonText,
                { color: elementInfo[element].color }
              ]
            ]}>
              {element === 'fire' ? '火象' :
               element === 'earth' ? '土象' :
               element === 'air' ? '风象' : '水象'}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredConstellations}
        renderItem={renderConstellationCard}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="star-border" size={64} color="#ccc" />
            <Text style={styles.emptyText}>暂无星座数据</Text>
          </View>
        }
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#1a1a3a', // 深色标题栏
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4a', // 深色边框
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
  },
  filterContainer: {
    backgroundColor: '#1a1a3a', // 深色背景
    maxHeight: 50,
    paddingHorizontal: 10,
  },
  filterContent: {
    paddingVertical: 10,
    gap: 10,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#2a2a4a', // 深色背景
    gap: 6,
  },
  activeFilterButton: {
    backgroundColor: '#9c27b020', // 紫色半透明背景
  },
  filterButtonText: {
    fontSize: 14,
    color: '#b0b0d0', // 浅灰色文字
  },
  activeFilterButtonText: {
    color: '#9c27b0', // 紫色文字
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#b0b0d0', // 浅灰色文字
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#e0e0ff', // 浅色文字
    marginBottom: 12,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tag: {
    backgroundColor: '#2a2a4a', // 深色背景
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
    color: '#b0b0d0', // 浅灰色文字
  },
  viewCount: {
    fontSize: 12,
    color: '#b0b0d0', // 浅灰色文字
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#b0b0d0', // 浅灰色文字
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#b0b0d0', // 浅灰色文字
  },
});

export default ConstellationList;