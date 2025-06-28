import { useState } from 'react';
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
  View,
} from 'react-native';
import CustomHeader from '../components/CustomHeader';
import FooterMenu from '../components/FooterMenu';

const backgroundImage = require('../assets/images/bg-screen-1.png');

export default function DreamInterpretationScreen() {
  const { t } = useTranslation();
  const [dreamText, setDreamText] = useState('');

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <CustomHeader />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.container}>
            <Text style={styles.title}>{t('dream_interpretation')}</Text>
            <Text style={styles.subtitle}>{t('tell_me_your_dream')}</Text>

            <TextInput
              style={styles.textInput}
              multiline
              maxLength={500}
              placeholder={t('tell_dream_placeholder')}
              placeholderTextColor="#999"
              value={dreamText}
              onChangeText={setDreamText}
            />

            <Text style={styles.charCount}>{dreamText.length} / 500</Text>

            <TouchableOpacity style={styles.button} onPress={() => console.log(dreamText)}>
              <Text style={styles.buttonText}>{t('continue')}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <FooterMenu activeTab="DreamInterpretation" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#181834',
  },
  scroll: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    color: '#FFE396',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subtitle: {
    color: '#DDD',
    fontSize: 16,
    marginBottom: 24,
  },
  textInput: {
    backgroundColor: '#0F0F0F',
    borderRadius: 12,
    borderColor: '#3A2E58',
    borderWidth: 1,
    padding: 16,
    height: 180,
    color: '#FFF',
    textAlignVertical: 'top',
    fontSize: 14,
  },
  charCount: {
    alignSelf: 'flex-end',
    color: '#666',
    marginTop: 8,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#FFD366',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#181834',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
