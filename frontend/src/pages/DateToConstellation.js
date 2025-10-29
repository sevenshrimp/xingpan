import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ActivityIndicator,
  ScrollView,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { fetchConstellationByDate } from '../services/api';
import { COLORS, FONTS } from '../constants/theme';

const DateToConstellation = () => {
  const navigation = useNavigation();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const [constellation, setConstellation] = useState(null);
  const [loading, setLoading] = useState(false);

  // 月份列表
  const months = [
    { value: 1, label: '1月' },
    { value: 2, label: '2月' },
    { value: 3, label: '3月' },
    { value: 4, label: '4月' },
    { value: 5, label: '5月' },
    { value: 6, label: '6月' },
    { value: 7, label: '7月' },
    { value: 8, label: '8月' },
    { value: 9, label: '9月' },
    { value: 10, label: '10月' },
    { value: 11, label: '11月' },
    { value: 12, label: '12月' }
  ];

  // 获取指定月份的天数
  const getDaysInMonth = (month) => {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return daysInMonth[month - 1];
  };

  // 生成天数列表
  const generateDays = () => {
    const days = [];
    const maxDays = getDaysInMonth(selectedMonth);
    
    // 确保选中的日期不超过当月的天数
    if (selectedDay > maxDays) {
      setSelectedDay(maxDays);
    }
    
    for (let i = 1; i <= maxDays; i++) {
      days.push({ value: i, label: i.toString() });
    }
    return days;
  };

  // 处理月份变化
  const handleMonthChange = (month) => {
    setSelectedMonth(month);
    setConstellation(null);
  };

  // 处理日期变化
  const handleDayChange = (day) => {
    setSelectedDay(day);
    setConstellation(null);
  };

  // 查询星座
  const handleQuery = async () => {
    try {
      setLoading(true);
      const data = await fetchConstellationByDate(selectedMonth, selectedDay);
      setConstellation(data);
    } catch (error) {
      console.error('Failed to fetch constellation:', error);
      Alert.alert('错误', '查询失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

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

  // 渲染标签
  const renderTag = (text, color = COLORS.primary) => (
    <View style={[styles.tag, { backgroundColor: color + '20' }]}>
      <Text style={[styles.tagText, { color }]}>{text}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>出生日期查星座</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.calendarSection}>
          <Text style={styles.sectionTitle}>选择月份</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.monthScroll}
            contentContainerStyle={styles.monthContainer}
          >
            {months.map(month => (
              <TouchableOpacity
                key={month.value}
                style={[
                  styles.monthButton,
                  selectedMonth === month.value && styles.selectedMonthButton
                ]}
                onPress={() => handleMonthChange(month.value)}
              >
                <Text style={[
                  styles.monthButtonText,
                  selectedMonth === month.value && styles.selectedMonthButtonText
                ]}>
                  {month.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.sectionTitle}>选择日期</Text>
          <View style={styles.dayGrid}>
            {generateDays().map(day => (
              <TouchableOpacity
                key={day.value}
                style={[
                  styles.dayButton,
                  selectedDay === day.value && styles.selectedDayButton
                ]}
                onPress={() => handleDayChange(day.value)}
              >
                <Text style={[
                  styles.dayButtonText,
                  selectedDay === day.value && styles.selectedDayButtonText
                ]}>
                  {day.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity 
            style={[styles.queryButton, loading && styles.disabledButton]}
            onPress={handleQuery}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
              <>
                <MaterialIcons name="search" size={20} color={COLORS.white} />
                <Text style={styles.queryButtonText}>查询星座</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {constellation && (
          <View style={styles.resultSection}>
            <Text style={styles.resultTitle}>查询结果</Text>
            
            <View style={styles.constellationCard}>
              <Text style={styles.constellationSymbol}>{constellation.symbol || '☆'}</Text>
              <Text style={styles.constellationName}>{constellation.name}</Text>
              <Text style={styles.constellationEnglishName}>{constellation.englishName}</Text>
              
              <View style={styles.tagRow}>
                {renderTag(
                  constellation.element === 'fire' ? '火象' :
                  constellation.element === 'earth' ? '土象' :
                  constellation.element === 'air' ? '风象' : '水象',
                  elementColors[constellation.element]
                )}
                {renderTag(modalityTranslate[constellation.modality] || constellation.modality)}
              </View>
              
              <Text style={styles.dateRange}>
                {constellation.dateRange || `${constellation.startMonth}月${constellation.startDay}日 - ${constellation.endMonth}月${constellation.endDay}日`}
              </Text>
              
              <Text style={styles.briefDescription} numberOfLines={3}>
                {constellation.shortDescription || constellation.description?.substring(0, 100) + '...'}
              </Text>
              
              <TouchableOpacity 
                style={styles.detailButton}
                onPress={() => navigation.navigate('ConstellationDetail', { id: constellation._id, name: constellation.name })}
              >
                <Text style={styles.detailButtonText}>查看详情</Text>
                <MaterialIcons name="chevron-right" size={20} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
          </View>
        )}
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
  calendarSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
    fontFamily: FONTS.medium,
  },
  monthScroll: {
    marginBottom: 24,
  },
  monthContainer: {
    paddingRight: 20,
    gap: 10,
  },
  monthButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedMonthButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  monthButtonText: {
    fontSize: 15,
    color: COLORS.text,
    fontFamily: FONTS.medium,
  },
  selectedMonthButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  dayGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    gap: 10,
  },
  dayButton: {
    width: '14%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedDayButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  dayButtonText: {
    fontSize: 15,
    color: COLORS.text,
    fontFamily: FONTS.medium,
  },
  selectedDayButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  queryButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  disabledButton: {
    backgroundColor: COLORS.disabled,
  },
  queryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
    fontFamily: FONTS.bold,
  },
  resultSection: {
    padding: 20,
    paddingTop: 0,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
    fontFamily: FONTS.bold,
  },
  constellationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  constellationSymbol: {
    fontSize: 60,
    marginBottom: 12,
  },
  constellationName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
    fontFamily: FONTS.bold,
  },
  constellationEnglishName: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 16,
    fontFamily: FONTS.regular,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: FONTS.medium,
  },
  dateRange: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 16,
    fontFamily: FONTS.regular,
  },
  briefDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
    fontFamily: FONTS.regular,
  },
  detailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailButtonText: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: '600',
    fontFamily: FONTS.medium,
  },
});

export default DateToConstellation;