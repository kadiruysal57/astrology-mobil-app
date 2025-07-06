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
  View
} from 'react-native';
import { useSelector } from 'react-redux';
import FullScreenLoader from '../components/FullScreenLoader';
import api from '../utils/api';

const backgroundImage = require('../assets/images/bg-screen-1.png');

export default function ForgotPasswordScreen({ navigation }) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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

  const handleSubmit = async () => {
    setErrors({});
    setSuccess('');
    setLoading(true);

    try {
        const response = await api.post('/forgotPassword', { email });

        if (response.data?.status) {
            navigation.navigate('ForgotPasswordVerify', {
                email: email, 
                updated: true
            });
        } else {
            setError({ general: response.data.message });
        }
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
          <Text style={styles.title}>{t('forgot_password')}</Text>

          {error && <Text style={styles.generalError}>{error}</Text>}
          {success && <Text style={styles.successText}>{success}</Text>}

          <TextInput
            style={styles.input}
            placeholder={t('email')}
            placeholderTextColor="#ccc"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
           {errors.email && <Text style={styles.errorText}>{errors.email[0]}</Text>}
          <TouchableOpacity style={styles.loginButton} onPress={handleSubmit}>
            <Text style={styles.loginText}>{t('send_code')}</Text>
          </TouchableOpacity>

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
});