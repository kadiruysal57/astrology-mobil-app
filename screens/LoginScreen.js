import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute } from '@react-navigation/native';
import i18n from 'i18next';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Dimensions,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import FullScreenLoader from '../components/FullScreenLoader';
import { setCredentials } from '../redux/authSlice';
import api from '../utils/api';
const backgroundImage = require('../assets/images/bg-screen-1.png');

import { useDispatch } from 'react-redux';

export default function LoginScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [langOpen, setLangOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const route = useRoute();


  useEffect(() => {
  if (route.params?.error_login) {
    Toast.show({
      type: 'error',
      text1: t('session_expired'), // örnek: 'Oturum süresi doldu, lütfen tekrar giriş yapın'
    });
  }
}, [route.params]);

  const handleSelect = (lang) => {
    i18n.changeLanguage(lang);
    setLangOpen(false);
  };

  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    if (token) {
      navigation.replace('Main'); // token varsa Main'e yönlendir
    }
  }, [token]); 


  const handleLogin = async () => {
    setLoading(true);
    setGeneralError('');
    setErrors({});

    try {
      const response = await api.post('/login', {
        email,
        password,
      });

      const data = response.data;

      dispatch(setCredentials({
        user: data.data,        
        token: data.token,
        gold: data.gold,
      }));
      await AsyncStorage.setItem('auth', JSON.stringify({
        token: data.token,
        gold: data.gold,
        user: data.data,
      }));


      navigation.replace('Main');

    } catch (err) {
      const backendErrors = err.response?.data?.errors || {};
      const message = err.response?.data?.message;

      setErrors(backendErrors);
      if(message != "Hata"){
        setGeneralError(message || '');
      }
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      {/* Dil seçici */}
      {loading && <FullScreenLoader />}

      <View style={styles.languageContainer}>
        <TouchableOpacity onPress={() => setLangOpen(!langOpen)} style={styles.selector}>
          <Text style={styles.selectorText}>🌐 {t('select_lang')}</Text>
        </TouchableOpacity>

        {langOpen && (
          <View style={styles.dropdown}>
            <TouchableOpacity onPress={() => handleSelect('tr')}>
              <Text style={styles.option}>🇹🇷 {t('tr')}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleSelect('en')}>
              <Text style={styles.option}>🇺🇸 {t('en')}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* İçerik */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1,paddingTop:150, }}
        keyboardVerticalOffset={80}
      >
        <ScrollView contentContainerStyle={styles.overlay} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>{t('login')}</Text>
          {generalError && generalError !== 'Hata' && (
            <Text style={styles.generalError}>{generalError}</Text>
          )}

          <TextInput
            style={[
              styles.input,
              errors.email && { borderColor: 'red', borderWidth: 1 },
            ]}
            placeholder={t('email')}
            placeholderTextColor="#ccc"
            keyboardType="email-address"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setErrors({ ...errors, email: null }); 
            }}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email[0]}</Text>}

          <TextInput
            style={[
              styles.input,
              errors.password && { borderColor: 'red', borderWidth: 1 },
            ]}
            placeholder={t('password')}
            placeholderTextColor="#ccc"
            secureTextEntry
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setErrors({ ...errors, password: null });
            }}
          />
          
          {errors.password && <Text style={styles.errorText}>{errors.password[0]}</Text>}

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginText}>{t('login')}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.backText}> {t('forgot_password')}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Text style={styles.backText}>← {t('back')}</Text>
          </TouchableOpacity>

          
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingBottom: 50,
  },
  languageContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  selector: {
    backgroundColor: '#ffffff33',
    padding: 10,
    borderRadius: 10,
  },
  selectorText: {
    color: '#fff',
    fontWeight: '600',
  },
  dropdown: {
    backgroundColor: '#222',
    marginTop: 8,
    borderRadius: 10,
    padding: 10,
  },
  option: {
    color: '#fff',
    paddingVertical: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#ffffff22',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    color: '#fff',
  },
  loginButton: {
    backgroundColor: '#C084FC',
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  loginText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  backText: {
    marginTop: 20,
    color: '#ccc',
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    marginBottom: 8,
    marginTop: -12,
    fontSize: 13,
  },
  generalError: {
    backgroundColor: '#ffdddd',
    color: '#cc0000',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 14,
  }
});
