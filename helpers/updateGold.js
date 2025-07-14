import AsyncStorage from '@react-native-async-storage/async-storage';
import { setCredentials } from '../redux/authSlice';
import { logoutThunk } from '../redux/authThunks';
import { store } from '../redux/store';
import api from '../utils/api';

export const updateGold = async () => {
  try {
    const response = await api.post('/gold_balance');
    
    const gold = response.data?.gold;
    const user = response.data?.data;

    if (typeof gold === 'number' && user) {
      const currentState = store.getState().auth;
      store.dispatch(setCredentials({
        ...currentState,
        user,
        gold,
      }));
      await AsyncStorage.setItem('auth', JSON.stringify({
        token: currentState.token,
        gold,
        user,
      }));
    }
  } catch (err) {
    store.dispatch(logoutThunk());
  }
};
