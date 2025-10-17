/**
 * KalkiSenaDrive - Driver Vehicle Registration App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { AuthProvider } from './src/context/AuthContext';
import { AppNavigator } from './src/navigation/AppNavigator';

function App() {
  return (
    <AuthProvider>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <AppNavigator />
    </AuthProvider>
  );
}

export default App;
