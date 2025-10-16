/**
 * KalkiSenaDrive - Driver Vehicle Registration App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { HomePage } from './src/screens/HomePage';

function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#1a237e" />
      <HomePage />
    </>
  );
}

export default App;
