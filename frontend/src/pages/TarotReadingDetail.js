import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TarotReadingDetail = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { reading } = route.params || {};

  // 格式化日期
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // 获取解读类型文本
  const getReadingTypeText = (type) => {
    return type === 'single' ? '单张牌解读' : '三张牌解读';
  };

  // 返回上一页
  const handleBack = () => {
    navigation.goBack();
  };

  // 如果没有解读数据，显示错误信息
  if (!reading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>解读数据不存在</Text>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>返回</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* 头部 */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backIcon} onPress={handleBack}>
            <Text style={styles.backIconText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>解读详情</Text>
          <View style={styles.placeholder} />
        </View>

        {/* 基本信息 */}
        <View style={styles.infoSection}>
          <View style={styles.typeContainer}>
            <Text style={styles.readingType}>{getReadingTypeText(reading.readingType)}</Text>
            <Text style={styles.date}>{formatDate(reading.createdAt)}</Text>
          </View>
          
          <View style={styles.questionContainer}>
            <Text style={styles.sectionTitle}>问题</Text>
            <Text style={styles.questionText}>{reading.question || '暂无问题'}</Text>
          </View>
        </View>

        {/* 卡片展示 */}
        <View style={styles.cardsSection}>
          <Text style={styles.sectionTitle}>塔罗牌</Text>
          
          {reading.readingType === 'single' && reading.cards && reading.cards[0] && (
            <View style={styles.singleCardContainer}>
              <View style={styles.cardItem}>
                <Text style={styles.cardIcon}>🃏</Text>
                <Text style={styles.cardName}>
                  {reading.cards[0].name} {reading.cards[0].position === 'upright' ? '(正位)' : '(逆位)'}
                </Text>
              </View>
            </View>
          )}
          
          {reading.readingType === 'three' && reading.cards && reading.cards.length > 0 && (
            <View style={styles.threeCardsContainer}>
              {reading.cards.map((card, index) => {
                const positions = ['过去', '现在', '未来'];
                return (
                  <View key={index} style={styles.cardItem}>
                    <Text style={styles.positionLabel}>{positions[index]}</Text>
                    <Text style={styles.cardIcon}>🃏</Text>
                    <Text style={styles.cardName}>
                      {card.name} {card.position === 'upright' ? '(正位)' : '(逆位)'}
                    </Text>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        {/* 综合解读 */}
        <View style={styles.interpretationSection}>
          <Text style={styles.sectionTitle}>综合解读</Text>
          <View style={styles.interpretationContent}>
            <Text style={styles.interpretationText}>
              {reading.interpretation || '暂无解读内容'}
            </Text>
          </View>
        </View>

        {/* 页脚提示 */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>✨ 解读仅供参考，最终的选择和行动取决于你自己 ✨</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a2a', // 深色背景
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1a1a3a', // 深色标题栏
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4a', // 深色边框
  },
  backIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIconText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    textShadowColor: 'rgba(138, 43, 226, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  placeholder: {
    width: 40,
  },
  infoSection: {
    padding: 20,
  },
  typeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  readingType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    backgroundColor: '#9c27b0', // 紫色背景
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ba68c8',
  },
  date: {
    fontSize: 14,
    color: '#b0b0d0', // 浅灰色文字
  },
  questionContainer: {
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 12,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 12,
    textShadowColor: 'rgba(138, 43, 226, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  questionText: {
    fontSize: 16,
    color: '#e0e0ff', // 浅色文字
    lineHeight: 24,
    fontStyle: 'italic',
  },
  cardsSection: {
    padding: 20,
    paddingTop: 0,
  },
  singleCardContainer: {
    alignItems: 'center',
  },
  threeCardsContainer: {
    gap: 16,
  },
  cardItem: {
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  positionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#9c27b0',
    marginBottom: 10,
  },
  cardIcon: {
    fontSize: 80,
    marginBottom: 15,
  },
  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    textAlign: 'center',
  },
  interpretationSection: {
    padding: 20,
    paddingTop: 0,
  },
  interpretationContent: {
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  interpretationText: {
    fontSize: 16,
    color: '#e0e0ff', // 浅色文字
    lineHeight: 26,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#9c27b0', // 紫色文字
    textAlign: 'center',
    fontStyle: 'italic',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#ffffff',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#2196f3',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#64b5f6',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TarotReadingDetail;