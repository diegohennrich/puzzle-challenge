/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useColorScheme } from 'react-native';
import Router from './Routes/index.router';
import './Styles/global.css';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ToastProvider } from './Components/Toast';

function App() {
  

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <ToastProvider>
        <Router />
      </ToastProvider>
    </GestureHandlerRootView>
  );
}



export default App;
