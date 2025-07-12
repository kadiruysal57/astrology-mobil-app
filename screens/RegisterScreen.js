import i18n from 'i18next';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useEffect } from 'react';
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
import { setCredentials } from '../redux/authSlice';
import api from '../utils/api';

import { useDispatch, useSelector } from 'react-redux';
import FullScreenLoader from '../components/FullScreenLoader';

const backgroundImage = require('../assets/images/bg-screen-1.png');

export default function RegisterScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');
  const [langOpen, setLangOpen] = useState(false);
  
  const fullnameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef(); 
  
  const handleRegister = async () => {
    setLoading(true);
    setErrors({});
    setGeneralError('');

    try {
      const response = await api.post('/register', {
        fullname,
        email,
        password,
      });

      const { data, token,gold } = response.data;

      // Redux'a at
      dispatch(setCredentials({
        user: data,        
        token: token,
        gold: gold,
      }));

      // AsyncStorage'a kaydet
      await AsyncStorage.setItem('auth', JSON.stringify({
        token: token,
        user: data,
        gold: gold,
      }));

      navigation.navigate('Information'); 
    } catch (error) {
      console.log(error);
      const backendErrors = error.response?.data?.errors || {};
      const message = error.response?.data?.message || '';

      setErrors(backendErrors);
      setGeneralError(message);
      setLoading(false);
    }
  };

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

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1,paddingTop:150, }}
        keyboardVerticalOffset={80}
      >
        <ScrollView contentContainerStyle={styles.overlay} keyboardShouldPersistTaps="handled">
    <Text style={styles.title}>{t('register')}</Text>
    {generalError !== '' && (
                <Text style={styles.generalError}>{generalError}</Text>
              )}


  {/* Full Name */}
  <TextInput
    ref={fullnameRef}
    style={styles.input}
    placeholder={t('fullname')}
    placeholderTextColor="#ccc"
    returnKeyType="next"
    blurOnSubmit={false}
    onSubmitEditing={() => emailRef.current.focus()}
    value={fullname}
    onChangeText={setFullname}
  />
  {errors.fullname && <Text style={styles.errorText}>{errors.fullname[0]}</Text>}
  {/* Email */}
  <TextInput
    ref={emailRef}
    style={styles.input}
    placeholder={t('email')}
    placeholderTextColor="#ccc"
    keyboardType="email-address"
    returnKeyType="done"
    blurOnSubmit={true}
    
    value={email}
    onChangeText={setEmail}
  />
  {errors.email && <Text style={styles.errorText}>{errors.email[0]}</Text>}
  {/* Password */}
  <TextInput
    ref={passwordRef}
    style={styles.input}
    placeholder={t('password')}
    placeholderTextColor="#ccc"
    secureTextEntry
    returnKeyType="done"
    value={password}
    onChangeText={setPassword}
    onSubmitEditing={() => {
      // buraya submit işlemi eklenebilir
    }}
  />
  {errors.password && <Text style={styles.errorText}>{errors.password[0]}</Text>}


  {/* Register Button */}
  <TouchableOpacity style={styles.loginButton} onPress={handleRegister}>
    <Text style={styles.loginText}>{t('register')}</Text>
  </TouchableOpacity>

  {/* Back */}
  <TouchableOpacity onPress={() => navigation.goBack()}>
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
    marginBottom: 50,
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
    fontSize: 13,
    marginBottom: 8,
    marginTop: -10,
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
