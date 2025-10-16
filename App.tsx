/**
 * KalkiSenaDrive - Driver Vehicle Registration App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { AppNavigator } from './src/navigation/AppNavigator';

function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <AppNavigator />
    </>
  );
}

export default App;
