import axios from 'axios';
import i18next from 'i18next';
import { navigate } from '../navigation/RootNavigation';
import { logoutThunk } from '../redux/authThunks';
import { store } from '../redux/store';
const api = axios.create({
  baseURL: 'https://falai.blog/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Dil ayarı
api.interceptors.request.use((config) => {
  config.headers['Accept-Language'] = i18next.language || 'tr';

  // Token varsa ekle
  const token = store.getState().auth.token;
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.request.use((config) => {
  config.headers['Accept-Language'] = i18next.language || 'tr';

  const token = store.getState().auth.token;
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      store.dispatch(logoutThunk());
      navigate('Login', { error_login: true });
    }

    return Promise.reject(error);
  }
);

export default api;
