import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { Text } from 'react-native';

// 导入页面组件（这些组件将在后续创建）
// 认证相关页面
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import星座SelectScreen from '../screens/星座SelectScreen';

// 主应用页面
import HomeScreen from '../screens/HomeScreen';
import ConstellationDetailScreen from '../screens/ConstellationDetailScreen';
import FortuneScreen from '../screens/FortuneScreen';
import DivinationScreen from '../screens/DivinationScreen';
import ProfileScreen from '../screens/ProfileScreen';

// 占卜相关页面
import TarotReadingScreen from '../screens/TarotReadingScreen';
import ConstellationMatchScreen from '../screens/ConstellationMatchScreen';
import PsychologyTestScreen from '../screens/PsychologyTestScreen';
import DreamAnalysisScreen from '../screens/DreamAnalysisScreen';
import DivinationResultScreen from '../screens/DivinationResultScreen';

// 用户相关页面
import EditProfileScreen from '../screens/EditProfileScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import HistoryScreen from '../screens/HistoryScreen';
import FeedbackScreen from '../screens/FeedbackScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// 主页底部标签导航器
function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === '首页') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === '星座') {
            iconName = focused ? 'star' : 'star-outline';
          } else if (route.name === '塔罗牌') {
            iconName = focused ? 'moon' : 'moon-outline';
          } else if (route.name === '配对') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === '我的') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0000ff', // 主色调
        tabBarInactiveTintColor: '#b0b0b0',
        tabBarStyle: {
          backgroundColor: '#0a0a2a', // 背景色
          borderTopColor: '#1a1a3a',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
        headerStyle: {
          backgroundColor: '#0a0a2a',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="首页" 
        component={HomeScreen}
        options={{ 
          headerTitle: '占星大师',
          tabBarLabel: '首页'
        }} 
      />
      <Tab.Screen 
        name="星座" 
        component={ConstellationNavigator}
        options={{ 
          headerShown: false,
          tabBarLabel: '星座'
        }} 
      />
      <Tab.Screen 
        name="塔罗牌" 
        component={TarotNavigator}
        options={{ 
          headerShown: false,
          tabBarLabel: '塔罗牌'
        }} 
      />
      <Tab.Screen 
        name="配对" 
        component={CompatibilityNavigator}
        options={{ 
          headerShown: false,
          tabBarLabel: '配对'
        }} 
      />
      <Tab.Screen 
        name="我的" 
        component={ProfileNavigator}
        options={{ 
          headerShown: false,
          tabBarLabel: '我的'
        }} 
      />
    </Tab.Navigator>
  );
}

// 导入我们新创建的星座和运势页面
import ConstellationList from '../pages/ConstellationList';
import ConstellationDetail from '../pages/ConstellationDetail';
import DateToConstellation from '../pages/DateToConstellation';
import FortuneList from '../pages/FortuneList';

// 星座相关页面导航器
function ConstellationNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0a0a2a',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="ConstellationList" 
        component={ConstellationList}
        options={{ title: '星座列表' }}
      />
      <Stack.Screen 
        name="FortuneList" 
        component={FortuneList}
        options={{ title: '今日运势' }}
      />
      <Stack.Screen 
        name="ConstellationDetail" 
        component={ConstellationDetail}
        options={{ title: '星座详情' }}
      />
      <Stack.Screen 
        name="DateToConstellation" 
        component={DateToConstellation}
        options={{ title: '出生日期查星座' }}
      />
      <Stack.Screen 
        name="Fortune" 
        component={FortuneScreen}
        options={{ title: '每日运势' }}
      />
    </Stack.Navigator>
  );
}

// 导入塔罗牌相关页面
import TarotHome from '../pages/TarotHome';
import TarotReading from '../pages/TarotReading';
import TarotSaved from '../pages/TarotSaved';
import TarotCards from '../pages/TarotCards';
import TarotReadingDetail from '../pages/TarotReadingDetail';

// 导入星座配对相关页面
import CompatibilityHome from '../pages/CompatibilityHome';
import CompatibilityAnalysis from '../pages/CompatibilityAnalysis';
import CompatibilityHistory from '../pages/CompatibilityHistory';
import BirthdayCompatibility from '../pages/BirthdayCompatibility';
import CompatibilityOverview from '../pages/CompatibilityOverview';

// 塔罗牌专用导航器
function TarotNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0a0a2a',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="TarotHomePage" 
        component={TarotHome}
        options={{ title: '塔罗牌解读' }}
      />
      <Stack.Screen 
        name="TarotReadingPage" 
        component={TarotReading}
        options={{ title: '塔罗牌解读' }}
      />
      <Stack.Screen 
        name="TarotSavedPage" 
        component={TarotSaved}
        options={{ title: '保存的解读' }}
      />
      <Stack.Screen 
        name="TarotCardsPage" 
        component={TarotCards}
        options={{ title: '塔罗牌图鉴' }}
      />
      <Stack.Screen 
        name="TarotReadingDetail" 
        component={TarotReadingDetail}
        options={{ 
          headerShown: false, // 使用自定义头部
        }} 
      />
    </Stack.Navigator>
  );
}

// 星座配对专用导航器
function CompatibilityNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0a0a2a',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="CompatibilityHomePage" 
        component={CompatibilityHome}
        options={{ title: '星座配对' }}
      />
      <Stack.Screen 
        name="CompatibilityAnalysisPage" 
        component={CompatibilityAnalysis}
        options={{ title: '配对分析' }}
      />
      <Stack.Screen 
        name="CompatibilityHistoryPage" 
        component={CompatibilityHistory}
        options={{ title: '配对历史' }}
      />
      <Stack.Screen 
        name="BirthdayCompatibilityPage" 
        component={BirthdayCompatibility}
        options={{ title: '出生日期配对' }}
      />
      <Stack.Screen 
        name="CompatibilityOverviewPage" 
        component={CompatibilityOverview}
        options={{ title: '配对概览' }}
      />
    </Stack.Navigator>
  );
}

// 其他占卜相关页面导航器
function DivinationNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0a0a2a',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="DivinationHome" 
        component={DivinationScreen}
        options={{ title: '占卜工具' }}
      />
      <Stack.Screen 
        name="TarotReading" 
        component={TarotReadingScreen}
        options={{ title: '塔罗占卜' }}
      />
      <Stack.Screen 
        name="ConstellationMatch" 
        component={ConstellationMatchScreen}
        options={{ title: '星座配对' }}
      />
      <Stack.Screen 
        name="PsychologyTest" 
        component={PsychologyTestScreen}
        options={{ title: '心理测试' }}
      />
      <Stack.Screen 
        name="DreamAnalysis" 
        component={DreamAnalysisScreen}
        options={{ title: '解梦分析' }}
      />
      <Stack.Screen 
        name="DivinationResult" 
        component={DivinationResultScreen}
        options={{ title: '占卜结果' }}
      />
    </Stack.Navigator>
  );
}

// 个人中心相关页面导航器
function ProfileNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0a0a2a',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="ProfileHome" 
        component={ProfileScreen}
        options={{ title: '个人中心' }}
      />
      <Stack.Screen 
        name="EditProfile" 
        component={EditProfileScreen}
        options={{ title: '编辑资料' }}
      />
      <Stack.Screen 
        name="Favorites" 
        component={FavoritesScreen}
        options={{ title: '我的收藏' }}
      />
      <Stack.Screen 
        name="History" 
        component={HistoryScreen}
        options={{ title: '占卜历史' }}
      />
      <Stack.Screen 
        name="Feedback" 
        component={FeedbackScreen}
        options={{ title: '意见反馈' }}
      />
      <Stack.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ title: '设置' }}
      />
    </Stack.Navigator>
  );
}

// 认证相关页面导航器
function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0a0a2a',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="Welcome" 
        component={WelcomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Login" 
        component={LoginScreen}
        options={{ title: '登录' }}
      />
      <Stack.Screen 
        name="Register" 
        component={RegisterScreen}
        options={{ title: '注册' }}
      />
      <Stack.Screen 
        name="ConstellationSelect" 
        component={星座SelectScreen}
        options={{ title: '选择星座' }}
      />
    </Stack.Navigator>
  );
}

import { NavigationContainer } from '@react-navigation/native';

// 主导航器 - 根据用户认证状态切换
function MainNavigator() {
  const { isAuthenticated } = useSelector((state) => state.user);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default MainNavigator;