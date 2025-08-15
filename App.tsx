import {
  SafeAreaProvider, } from 'react-native-safe-area-context';
import { persistStore } from 'redux-persist';
import { store } from './src/redux/store/store.ts';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PersistGate } from 'redux-persist/integration/react';
import React from 'react';
import { Provider } from 'react-redux';
import RootNavigator from './src/navigation/RootNavigator.tsx';

function App() {
  const persistor = persistStore(store);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{flex: 1}}>
          <SafeAreaProvider>
            <AppContent />
          </SafeAreaProvider>
        </GestureHandlerRootView>
      </PersistGate>
    </Provider>
  );
}

function AppContent() {
  return (
    <RootNavigator></RootNavigator>
  );
}

export default App;
