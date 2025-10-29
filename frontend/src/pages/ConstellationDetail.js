import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  ActivityIndicator,
  Image
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { fetchConstellationById } from '../services/api';
import { COLORS, FONTS } from '../constants/theme';
import ConstellationFortuneSection from '../components/ConstellationFortuneSection';

const ConstellationDetail = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { id, name } = route.params;
  const [constellation, setConstellation] = useState(null);
  const [loading, setLoading] = useState(true);

  // 星座元素对应的颜色
  const elementColors = {
    fire: '#FF6B6B',
    earth: '#4CAF50',
    air: '#2196F3',
    water: '#03A9F4'
  };

  // 星座模式的中文翻译
  const modalityTranslate = {
    cardinal: '本位',
    fixed: '固定',
    mutable: '变动'
  };

  // 加载星座详情
  useEffect(() => {
    const loadConstellationDetail = async () => {
      try {
        setLoading(true);
        const data = await fetchConstellationById(id);
        setConstellation(data);
      } catch (error) {
        console.error('Failed to load constellation detail:', error);
      } finally {
        setLoading(false);
      }
    };

    loadConstellationDetail();
  }, [id]);

  // 渲染标签组件
  const renderTag = (text, color = COLORS.primary) => (
    <View style={[styles.tag, { backgroundColor: color + '20' }]}>
      <Text style={[styles.tagText, { color }]}>{text}</Text>
    </View>
  );

  // 渲染特性列表
  const renderFeatureList = (title, features) => {
    if (!features || features.length === 0) return null;
    
    return (
      <View style={styles.featureSection}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.featureList}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <MaterialIcons name="check-circle" size={16} color={COLORS.success} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  // 渲染加载状态
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.title}>{name || '星座详情'}</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>加载中...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!constellation) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.title}>星座详情</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>星座信息加载失败</Text>
        </View>
      </SafeAreaView>
    );
  }

  const elementColor = elementColors[constellation.element] || COLORS.primary;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>{constellation.name}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('FortuneList', { constellationId: id })}>
          <MaterialIcons name="trending-up" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 基本信息区域 */}
        <View style={[styles.heroSection, { backgroundColor: elementColor + '10' }]}>
          <View style={styles.heroContent}>
            <Text style={styles.symbol}>{constellation.symbol || '☆'}</Text>
            <View style={styles.nameContainer}>
              <Text style={styles.chineseName}>{constellation.name}</Text>
              <Text style={styles.englishName}>{constellation.englishName}</Text>
            </View>
            <View style={styles.dateRange}>
              <MaterialIcons name="event" size={16} color={COLORS.textSecondary} />
              <Text style={styles.dateRangeText}>
                {constellation.dateRange || `${constellation.startMonth}月${constellation.startDay}日 - ${constellation.endMonth}月${constellation.endDay}日`}
              </Text>
            </View>
          </View>
          
          {constellation.imageUrl && (
            <Image 
              source={{ uri: constellation.imageUrl }} 
              style={styles.heroImage} 
              resizeMode="contain"
            />
          )}
        </View>

        {/* 标签区域 */}
        <View style={styles.tagContainer}>
          {renderTag(constellation.element === 'fire' ? '火象' :
                     constellation.element === 'earth' ? '土象' :
                     constellation.element === 'air' ? '风象' : '水象', elementColor)}
          {renderTag(modalityTranslate[constellation.modality] || constellation.modality)}
          {renderTag(constellation.rulingPlanet || '未知守护星')}
        </View>

        {/* 描述区域 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>星座描述</Text>
          <Text style={styles.description}>{constellation.description}</Text>
        </View>

        {/* 性格特质 */}
        {renderFeatureList('性格特质', constellation.personalityTraits)}
        
        {/* 优点 */}
        {renderFeatureList('优点', constellation.strengths)}
        
        {/* 缺点 */}
        {renderFeatureList('缺点', constellation.weaknesses)}

        {/* 爱情建议 */}
        {constellation.loveAdvice && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>爱情建议</Text>
            <Text style={styles.adviceText}>{constellation.loveAdvice}</Text>
          </View>
        )}

        {/* 事业建议 */}
        {constellation.careerAdvice && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>事业建议</Text>
            <Text style={styles.adviceText}>{constellation.careerAdvice}</Text>
          </View>
        )}

        {/* 健康建议 */}
        {constellation.healthAdvice && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>健康建议</Text>
            <Text style={styles.adviceText}>{constellation.healthAdvice}</Text>
          </View>
        )}

        {/* 星座运势 */}
        <ConstellationFortuneSection constellationId={id} />

        {/* 喜好与不喜好 */}
        <View style={styles.likesContainer}>
          <View style={styles.likesSection}>
            <Text style={styles.sectionTitle}>喜好</Text>
            {constellation.likes && constellation.likes.map((like, index) => (
              <Text key={index} style={styles.likeItem}>• {like}</Text>
            ))}
          </View>
          <View style={styles.likesSection}>
            <Text style={styles.sectionTitle}>不喜好</Text>
            {constellation.dislikes && constellation.dislikes.map((dislike, index) => (
              <Text key={index} style={styles.likeItem}>• {dislike}</Text>
            ))}
          </View>
        </View>

        {/* 操作按钮 */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.primaryButton]}
            onPress={() => navigation.navigate('Compatibility', { constellationId: id })}
          >
            <MaterialIcons name="favorite" size={20} color={COLORS.white} />
            <Text style={styles.primaryButtonText}>星座配对</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionButton, styles.secondaryButton]}
            onPress={() => navigation.navigate('FortuneList', { constellationId: id })}
          >
            <MaterialIcons name="trending-up" size={20} color={COLORS.primary} />
            <Text style={styles.secondaryButtonText}>今日运势</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    fontFamily: FONTS.bold,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  heroSection: {
    flexDirection: 'row',
    padding: 20,
    gap: 20,
    alignItems: 'center',
  },
  heroContent: {
    flex: 1,
  },
  heroImage: {
    width: 80,
    height: 80,
  },
  symbol: {
    fontSize: 40,
    marginBottom: 8,
  },
  nameContainer: {
    marginBottom: 8,
  },
  chineseName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    fontFamily: FONTS.bold,
  },
  englishName: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  dateRange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateRangeText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    paddingTop: 16,
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: FONTS.medium,
  },
  section: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
    fontFamily: FONTS.bold,
  },
  description: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
    fontFamily: FONTS.regular,
  },
  adviceText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
    fontFamily: FONTS.regular,
  },
  featureSection: {
    padding: 20,
    paddingTop: 0,
  },
  featureList: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  featureText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
    fontFamily: FONTS.regular,
  },
  likesContainer: {
    flexDirection: 'row',
    padding: 20,
    paddingTop: 0,
    gap: 20,
  },
  likesSection: {
    flex: 1,
  },
  likeItem: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    fontFamily: FONTS.regular,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
    fontFamily: FONTS.bold,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
    fontFamily: FONTS.bold,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
});

export default ConstellationDetail;