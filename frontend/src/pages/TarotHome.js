import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TarotHome = () => {
  const navigation = useNavigation();

  // 塔罗牌解读类型
  const readingTypes = [
    {
      id: 'single',
      title: '单张牌解读',
      description: '简单直接的问题解答',
      icon: '🔮',
      color: '#9c27b0'
    },
    {
      id: 'three',
      title: '三张牌解读',
      description: '过去、现在、未来分析',
      icon: '📜',
      color: '#2196f3'
    },
    {
      id: 'saved',
      title: '保存的解读',
      description: '查看历史解读记录',
      icon: '💾',
      color: '#4caf50'
    },
    {
      id: 'cards',
      title: '塔罗牌图鉴',
      description: '浏览所有塔罗牌',
      icon: '🃏',
      color: '#ff9800'
    }
  ];

  const handleReadingTypeSelect = (type) => {
    switch (type) {
      case 'single':
        navigation.navigate('TarotReading', { readingType: 'single' });
        break;
      case 'three':
        navigation.navigate('TarotReading', { readingType: 'three' });
        break;
      case 'saved':
        navigation.navigate('TarotSaved');
        break;
      case 'cards':
        navigation.navigate('TarotCards');
        break;
      default:
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>塔罗牌解读</Text>
          <Text style={styles.subtitle}>探索内心的智慧，寻找生活的指引</Text>
        </View>

        <View style={styles.introSection}>
          <Text style={styles.introText}>
            塔罗牌是一种古老的占卜工具，通过牌面的象征和解读，帮助你探索内心世界，获得生活的指引和启示。
            无论你是在寻求答案、探索可能性，还是希望获得心灵的平静，塔罗牌都能为你提供独特的视角。
          </Text>
        </View>

        <View style={styles.readingTypesContainer}>
          <Text style={styles.sectionTitle}>选择解读方式</Text>
          {readingTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[styles.readingTypeCard, { backgroundColor: `${type.color}15` }]}
              onPress={() => handleReadingTypeSelect(type.id)}
              activeOpacity={0.7}
            >
              <View style={styles.cardContent}>
                <View style={[styles.iconContainer, { backgroundColor: type.color }]}>
                  <Text style={styles.icon}>{type.icon}</Text>
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.cardTitle}>{type.title}</Text>
                  <Text style={styles.cardDescription}>{type.description}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>使用小贴士</Text>
          <View style={styles.tipItem}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipText}>提问时尽量具体，但保持开放性，让答案有探索的空间。</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipIcon}>🧘</Text>
            <Text style={styles.tipText}>抽牌前深呼吸，保持专注和平静的心态。</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipIcon}>📝</Text>
            <Text style={styles.tipText}>保存重要的解读结果，观察其中的模式和变化。</Text>
          </View>
          <View style={styles.tipItem}>
            <Text style={styles.tipIcon}>🌟</Text>
            <Text style={styles.tipText}>塔罗牌是指引而非决定，最终的选择和行动取决于你自己。</Text>
          </View>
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
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#1a1a3a', // 深色标题栏
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a4a', // 深色边框
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 8,
    textShadowColor: 'rgba(138, 43, 226, 0.5)', // 紫色文字阴影
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#b0b0d0', // 浅灰色文字
  },
  introSection: {
    padding: 20,
    backgroundColor: '#1a1a3a', // 深色卡片背景
    marginVertical: 10,
    marginHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
  },
  introText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#e0e0ff', // 浅色文字
  },
  readingTypesContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#ffffff', // 白色标题
    textAlign: 'center',
  },
  readingTypeCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#1a1a3a', // 深色卡片背景
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  icon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff', // 白色文字
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#b0b0d0', // 浅灰色文字
  },
  tipsSection: {
    padding: 20,
    backgroundColor: '#1a1a3a', // 深色卡片背景
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2a2a4a', // 深色边框
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#ffffff', // 白色标题
    textAlign: 'center',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)', // 半透明背景
    padding: 12,
    borderRadius: 8,
  },
  tipIcon: {
    fontSize: 18,
    marginRight: 10,
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#e0e0ff', // 浅色文字
  },
});

export default TarotHome;