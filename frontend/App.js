import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './src/store';
import MainNavigator from './src/navigation/MainNavigator';
import { NativeBaseProvider } from 'native-base';
import { theme } from './src/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <NativeBaseProvider theme={theme}>
          <NavigationContainer>
            <StatusBar style="auto" />
            <MainNavigator />
          </NavigationContainer>
        </NativeBaseProvider>
      </ReduxProvider>
    </SafeAreaProvider>
  );
}