import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { AuthStack } from './AuthStack';
import { MainStack } from './MainStack';

const LoadingScreen = () => (
  <View style={styles.loadingContainer}>
    <ActivityIndicator size="large" color="#2563EB" />
    <Text style={styles.loadingText}>Loading...</Text>
  </View>
);

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 16,
    fontFamily: 'Poppins-Medium',
  },
});

export const AppNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  const theme = {
    dark: true,
    colors: {
      primary: '#2563EB',
      background: '#000000',
      card: '#000000',
      text: '#FFFFFF',
      border: '#374151',
      notification: '#2563EB',
    },
    fonts: {
      regular: {
        fontFamily: 'Poppins-Regular',
      },
      medium: {
        fontFamily: 'Poppins-Medium',
      },
      bold: {
        fontFamily: 'Poppins-Bold',
      },
      heavy: {
        fontFamily: 'Poppins-Bold',
      },
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={theme}>
        {isAuthenticated ? <MainStack /> : <AuthStack />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
};
