import AsyncStorage from '@react-native-async-storage/async-storage';
import { logout } from './authSlice';

export const logoutThunk = () => async (dispatch) => {
  try {
    await AsyncStorage.removeItem('auth'); // burada token değil, auth tümü silinir
    dispatch(logout());
  } catch (error) {
    console.log('Logout sırasında hata:', error);
  }
};