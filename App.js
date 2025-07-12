import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Provider, useDispatch } from 'react-redux';
import AuthWrapper from './AuthWrapper';
import './i18n';
import { store } from './redux/store';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import Toast from 'react-native-toast-message';
import { loadFromStorage } from './redux/authSlice';

import { navigationRef } from './navigation/RootNavigation';


function RootApp() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const stored = await AsyncStorage.getItem('auth');
        if (stored) {
          const parsed = JSON.parse(stored);
          dispatch(loadFromStorage(parsed));
        }
      } catch (err) {
        console.log('AsyncStorage Hatası:', err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  if (loading) return null; // İstersen burada Splash koyabilirsin

  return <AuthWrapper />;
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer  ref={navigationRef}>
       
        <StatusBar style="light" translucent backgroundColor="transparent" />
        <RootApp />
         <Toast />
      </NavigationContainer>
    </Provider>
  );
}
