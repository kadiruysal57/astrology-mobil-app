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

export default function ForgotPasswordVerifyScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const { email } = route.params || {};

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    if (token) {
      navigation.replace('Main'); // token varsa Main'e yönlendir
    }
  }, [token]);

  const handleSelect = (lang) => {
    i18n.changeLanguage(lang);
    setLangOpen(false);
  };
  useEffect(() => {
    if (route.params?.updated) {
        Toast.show({
        type: 'success',
        text1: t('forgot_code_send'), 
        });
    }
 }, [route]);

  const handleVerify = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    setErrors({});


    try {
      const response = await api.post('/tokenCheck', {
        email,
        token:code,
      });

      if (response.data?.status) {
        setSuccess(response.data.message);
        navigation.navigate('ResetPassword', { email:email,token:code });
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
          <Text style={styles.title}>{t('verify_code')}</Text>

          {error && <Text style={styles.generalError}>{error}</Text>}
          {success && <Text style={styles.successText}>{success}</Text>}

          <Text style={styles.label}>{t('enter_verification_code')}</Text>
          <TextInput
            style={styles.input}
            placeholder="123456"
            placeholderTextColor="#ccc"
            keyboardType="numeric"
            maxLength={6}
            value={code}
            onChangeText={setCode}
          />
           {errors.token && <Text style={styles.errorText}>{errors.token[0]}</Text>}

          <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyText}>{t('verify')}</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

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
    textAlign: 'center',
    fontSize: 20,
    letterSpacing: 8,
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
    color: '#006600',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 14,
  },
});
