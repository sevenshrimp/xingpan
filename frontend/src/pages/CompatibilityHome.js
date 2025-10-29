import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Modal, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const CompatibilityHome = () => {
  const navigation = useNavigation();
  const [selectedConstellation1, setSelectedConstellation1] = useState(null);
  const [selectedConstellation2, setSelectedConstellation2] = useState(null);
  
  // 星座数据
  const constellations = [
    { id: 'aries', name: '白羊座', date: '3.21-4.19', emoji: '♈' },
    { id: 'taurus', name: '金牛座', date: '4.20-5.20', emoji: '♉' },
    { id: 'gemini', name: '双子座', date: '5.21-6.21', emoji: '♊' },
    { id: 'cancer', name: '巨蟹座', date: '6.22-7.22', emoji: '♋' },
    { id: 'leo', name: '狮子座', date: '7.23-8.22', emoji: '♌' },
    { id: 'virgo', name: '处女座', date: '8.23-9.22', emoji: '♍' },
    { id: 'libra', name: '天秤座', date: '9.23-10.23', emoji: '♎' },
    { id: 'scorpio', name: '天蝎座', date: '10.24-11.22', emoji: '♏' },
    { id: 'sagittarius', name: '射手座', date: '11.23-12.21', emoji: '♐' },
    { id: 'capricorn', name: '摩羯座', date: '12.22-1.19', emoji: '♑' },
    { id: 'aquarius', name: '水瓶座', date: '1.20-2.18', emoji: '♒' },
    { id: 'pisces', name: '双鱼座', date: '2.19-3.20', emoji: '♓' },
  ];
  
  // 处理星座选择
  const handleConstellationSelect = (constellation, isFirst) => {
    if (isFirst) {
      setSelectedConstellation1(constellation);
    } else {
      setSelectedConstellation2(constellation);
    }
  };
  
  // 交换两个星座
  const handleSwapConstellations = () => {
    if (selectedConstellation1 && selectedConstellation2) {
      const temp = selectedConstellation1;
      setSelectedConstellation1(selectedConstellation2);
      setSelectedConstellation2(temp);
    }
  };
  
  // 开始配对分析
  const handleStartAnalysis = () => {
    if (!selectedConstellation1) {
      Alert.alert('提示', '请选择第一个星座');
      return;
    }
    if (!selectedConstellation2) {
      Alert.alert('提示', '请选择第二个星座');
      return;
    }
    
    navigation.navigate('CompatibilityAnalysis', {
      constellation1: selectedConstellation1.id,
      constellation2: selectedConstellation2.id,
      name1: selectedConstellation1.name,
      name2: selectedConstellation2.name,
    });
  };
  
  // 打开星座选择模态框
  const [showConstellationModal, setShowConstellationModal] = useState(false);
  const [selectingFor, setSelectingFor] = useState('first'); // 'first' 或 'second'
  
  const openConstellationSelector = (forWhich) => {
    setSelectingFor(forWhich);
    setShowConstellationModal(true);
  };
  
  const selectConstellation = (constellation) => {
    if (selectingFor === 'first') {
      setSelectedConstellation1(constellation);
    } else {
      setSelectedConstellation2(constellation);
    }
    setShowConstellationModal(false);
  };
  
  // 渲染星座选择器
  const renderConstellationSelector = (title, selected, isFirst) => (
    <View style={styles.selectorSection}>
      <Text style={styles.selectorTitle}>{title}</Text>
      <TouchableOpacity 
        style={[styles.selectedContainer, selected && styles.selectedContainerActive]}
        onPress={() => openConstellationSelector(isFirst ? 'first' : 'second')}
      >
        {selected ? (
          <View style={styles.selectedContent}>
            <Text style={styles.selectedEmoji}>{selected.emoji}</Text>
            <View style={styles.selectedInfo}>
              <Text style={styles.selectedName}>{selected.name}</Text>
              <Text style={styles.selectedDate}>{selected.date}</Text>
            </View>
            <Ionicons name="chevron-down" size={20} color="#b0b0b0" />
          </View>
        ) : (
          <View style={styles.selectedContent}>
            <Text style={styles.placeholderText}>点击选择星座</Text>
            <Ionicons name="chevron-down" size={20} color="#b0b0b0" />
          </View>
        )}
      </TouchableOpacity>
      
      {/* 保留原来的网格布局，作为快速选择的补充方式 */}
      <View style={styles.constellationsGrid}>
        {constellations.map((constellation) => (
          <TouchableOpacity
            key={constellation.id}
            style={[
              styles.constellationItem,
              selected?.id === constellation.id && styles.selectedConstellationItem
            ]}
            onPress={() => handleConstellationSelect(constellation, isFirst)}
            activeOpacity={0.7}
          >
            <Text style={styles.constellationEmoji}>{constellation.emoji}</Text>
            <Text style={[
              styles.constellationName,
              selected?.id === constellation.id && styles.selectedConstellationName
            ]}>
              {constellation.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>星座配对</Text>
          <Text style={styles.subtitle}>探索星座之间的匹配关系</Text>
        </View>
        
        <View style={styles.introSection}>
          <Text style={styles.introText}>
            星座配对分析可以帮助你了解不同星座之间的性格特点、相处模式和潜在的关系发展。
            选择两个星座，探索它们之间的匹配程度和相处建议。
          </Text>
        </View>
        
        <View style={styles.pairingContainer}>
          {renderConstellationSelector('选择第一个星座', selectedConstellation1, true)}
          
          <TouchableOpacity 
            style={[styles.swapButton, (!selectedConstellation1 || !selectedConstellation2) && styles.disabledButton]}
            onPress={handleSwapConstellations}
            disabled={!selectedConstellation1 || !selectedConstellation2}
          >
            <Text style={styles.swapButtonText}>⇄</Text>
          </TouchableOpacity>
          
          {renderConstellationSelector('选择第二个星座', selectedConstellation2, false)}
        </View>
        
        <TouchableOpacity 
          style={[styles.analysisButton, (!selectedConstellation1 || !selectedConstellation2) && styles.disabledButton]}
          onPress={handleStartAnalysis}
          disabled={!selectedConstellation1 || !selectedConstellation2}
        >
          <Text style={styles.analysisButtonText}>开始配对分析</Text>
        </TouchableOpacity>
        
        <View style={styles.quickLinks}>
          <TouchableOpacity 
            style={styles.quickLinkButton}
            onPress={() => navigation.navigate('CompatibilityHistoryPage')}
            activeOpacity={0.8}
          >
            <Ionicons name="time-outline" size={24} color="#4caf50" />
            <Text style={styles.quickLinkText}>配对历史</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickLinkButton}
            onPress={() => navigation.navigate('BirthdayCompatibilityPage')}
            activeOpacity={0.8}
          >
            <Ionicons name="calendar-outline" size={24} color="#ff9800" />
            <Text style={styles.quickLinkText}>出生日期配对</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickLinkButton}
            onPress={() => navigation.navigate('CompatibilityOverviewPage', {
              constellation: selectedConstellation1?.id || 'aries'
            })}
            activeOpacity={0.8}
          >
            <Ionicons name="grid-outline" size={24} color="#2196f3" />
            <Text style={styles.quickLinkText}>配对概览</Text>
          </TouchableOpacity>
        </View>
        
        {/* 星座选择模态框 */}
        <Modal
          visible={showConstellationModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowConstellationModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>选择星座</Text>
                <TouchableOpacity 
                  onPress={() => setShowConstellationModal(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>
              <FlatList
                data={constellations}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.constellationItem,
                      (selectingFor === 'first' && selectedConstellation1?.id === item.id) ||
                      (selectingFor === 'second' && selectedConstellation2?.id === item.id)
                        ? styles.selectedConstellationItem
                        : null
                    ]}
                    onPress={() => selectConstellation(item)}
                  >
                    <Text style={styles.constellationEmoji}>{item.emoji}</Text>
                    <Text style={[
                      styles.constellationItemText,
                      (selectingFor === 'first' && selectedConstellation1?.id === item.id) ||
                      (selectingFor === 'second' && selectedConstellation2?.id === item.id)
                        ? styles.selectedConstellationItemText
                        : null
                    ]}>
                      {item.name}
                    </Text>
                    {(selectingFor === 'first' && selectedConstellation1?.id === item.id) ||
                    (selectingFor === 'second' && selectedConstellation2?.id === item.id) && (
                      <Ionicons name="checkmark" size={20} color="#fff" />
                    )}
                  </TouchableOpacity>
                )}
                contentContainerStyle={styles.constellationList}
              />
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  introSection: {
    padding: 20,
    backgroundColor: '#fff',
    marginVertical: 10,
  },
  introText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
  },
  pairingContainer: {
    padding: 20,
  },
  selectorSection: {
    marginBottom: 20,
  },
  selectorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  selectedContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    backgroundColor: '#f5f5f5',
    minHeight: 60,
    justifyContent: 'center',
  },
  selectedContainerActive: {
    backgroundColor: '#fff',
    borderColor: '#2196f3',
  },
  selectedContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  selectedInfo: {
    flex: 1,
  },
  selectedName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  selectedDate: {
    fontSize: 14,
    color: '#666',
  },
  placeholderText: {
    fontSize: 16,
    color: '#999',
  },
  constellationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  constellationItem: {
    width: '25%',
    padding: 5,
  },
  constellationItemInner: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  selectedConstellationItem: {
    backgroundColor: '#e3f2fd',
  },
  constellationEmoji: {
    fontSize: 28,
    marginBottom: 4,
    textAlign: 'center',
  },
  constellationName: {
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
  },
  selectedConstellationName: {
    color: '#1976d2',
    fontWeight: 'bold',
  },
  swapButton: {
    alignSelf: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2196f3',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  swapButtonText: {
    fontSize: 24,
    color: '#fff',
  },
  disabledButton: {
    opacity: 0.5,
  },
  analysisButton: {
    backgroundColor: '#9c27b0',
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  analysisButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
  },
  quickLinkButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  quickLinkIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickLinkText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },
  // 星座选择模态框样式
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  constellationList: {
    paddingVertical: 8,
  },
  constellationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedConstellationItem: {
    backgroundColor: '#2196f3',
  },
  constellationItemText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  selectedConstellationItemText: {
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default CompatibilityHome;