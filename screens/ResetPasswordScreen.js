import { useNavigation, useRoute } from '@react-navigation/native';
import i18n from 'i18next';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import FullScreenLoader from '../components/FullScreenLoader';
import api from '../utils/api';

const backgroundImage = require('../assets/images/bg-screen-1.png');

export default function ResetPasswordScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const { email, token } = route.params || {};

  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [langOpen, setLangOpen] = useState(false);

  const token_auth = useSelector((state) => state.auth.token);

  // useEffect(() => {
  //   if (token_auth) {
  //     navigation.replace('Main'); 
  //   }
  // }, [token_auth]);

  const handleSelect = (lang) => {
    i18n.changeLanguage(lang);
    setLangOpen(false);
  };
  useEffect(() => {
    Toast.show({
            type: 'success',
            text1: t('forgot_code_send'), 
    });
 }, [route]);
  const handleReset = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    setErrors({});


    if (password !== passwordConfirmation) {
      setError(t('passwords_not_match'));
      setLoading(false);
      return;
    }

    try {
      const response = await api.post('/resetPassword', {
        email,
        token,
        password,
        password_confirmation: passwordConfirmation
      });
      if (response.data?.status) {
        setPassword('');
        setPasswordConfirmation('');
        Toast.show({
                type: 'success',
                text1: t('success_reset_password'), 
        });
        setTimeout(() => {
          navigation.replace('Login', { updated: true });
        }, 1500);
      } else {
        
        setError(response.data.message);
      }
    } catch (err) {
        const backendErrors = err.response?.data?.errors || {};
        const message = err.response?.data?.message;
        setErrors(backendErrors);
        if(message != "Hata"){
            setError(message || '');
        }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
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
        style={{ flex: 1, paddingTop: 150 }}
        keyboardVerticalOffset={80}
      >
        <ScrollView contentContainerStyle={styles.overlay} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>{t('reset_password')}</Text>

          {error && <Text style={styles.generalError}>{error}</Text>}
          {success && <Text style={styles.successText}>{success}</Text>}

          <Text style={styles.label}>{t('password')}</Text>
          <TextInput
            style={styles.input}
            placeholder={t('password')}
            placeholderTextColor="#ccc"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
           {errors.password && <Text style={styles.errorText}>{errors.password[0]}</Text>}

          <Text style={styles.label}>{t('password_repeat')}</Text>
          <TextInput
            style={styles.input}
            placeholder={t('password_repeat')}
            placeholderTextColor="#ccc"
            secureTextEntry
            value={passwordConfirmation}
            onChangeText={setPasswordConfirmation}
          />
          {errors.password_confirmation && <Text style={styles.errorText}>{errors.password_confirmation[0]}</Text>}
          <TouchableOpacity style={styles.verifyButton} onPress={handleReset}>
            <Text style={styles.verifyText}>{t('reset')}</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    color: '#ccc',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff22',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    color: '#fff',
  },
  verifyButton: {
    backgroundColor: '#C084FC',
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  verifyText: {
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
  },
  successText: {
    backgroundColor: '#ddffdd',
    color: '#007700',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 14,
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
});
