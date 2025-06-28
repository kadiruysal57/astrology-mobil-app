import i18n from 'i18next';
import { useRef, useState } from 'react';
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

const backgroundImage = require('../assets/images/bg-screen-1.png');

export default function RegisterScreen({ navigation }) {
  const { t } = useTranslation();

  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');
  const [langOpen, setLangOpen] = useState(false);
  
  const fullnameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();  

  const handleSelect = (lang) => {
    i18n.changeLanguage(lang);
    setLangOpen(false);
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      {/* Dil seçici */}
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

  {/* Register Button */}
  <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Information')}>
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
});
