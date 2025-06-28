import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import CustomHeader from '../components/CustomHeader';
import FooterMenu from '../components/FooterMenu';

const backgroundImage = require('../assets/images/bg-screen-1.png');
const liveIcon = require('../assets/images/live_icon.png'); // Canli ibaresi icin ikon eklersen

export default function DailyMotivationScreen() {
  const { t } = useTranslation();
  const [conversation, setConversation] = useState([
    { from: 'system', text: 'Merhaba! Bugün senin için çok güzel bir gün olacak. Ne yapmak istersin?' },
  ]);

  const [options, setOptions] = useState([
    'Kendimi daha iyi hissetmek istiyorum.',
    'Bugün biraz kararsızım.',
    'Hayallerime nasıl ulaşabilirim?'
  ]);

  const handleOptionPress = (option) => {
    const updated = [...conversation, { from: 'user', text: option }];
    setConversation(updated);

    // Simülasyon: ChatGPT cevabı gibi
    setTimeout(() => {
      setConversation(prev => ([
        ...prev,
        { from: 'bot', text: 'Her şey bir adımla başlar. Kendine güvenmeye devam et!' }
      ]));
    }, 1000);
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <CustomHeader title={t('daily_motivation')} />

      <View style={styles.liveTag}><Text style={styles.liveText}>{t('live')}</Text></View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {conversation.map((msg, index) => (
          <View key={index} style={[styles.message, msg.from === 'user' ? styles.userMsg : styles.botMsg]}>
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
        ))}

        <View style={styles.optionsContainer}>
          {options.map((opt, index) => (
            <TouchableOpacity key={index} style={styles.optionButton} onPress={() => handleOptionPress(opt)}>
              <Text style={styles.optionText}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <FooterMenu activeTab="home" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#181834',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  message: {
    padding: 12,
    marginVertical: 6,
    borderRadius: 12,
    maxWidth: '80%',
  },
  userMsg: {
    backgroundColor: '#FFD366',
    alignSelf: 'flex-end',
  },
  botMsg: {
    backgroundColor: '#2D2A4A',
    alignSelf: 'flex-start',
  },
  messageText: {
    color: '#fff',
    fontSize: 14,
  },
  optionsContainer: {
    marginTop: 20,
  },
  optionButton: {
    backgroundColor: '#3A2E58',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginVertical: 6,
  },
  optionText: {
    color: '#FFD366',
    fontSize: 15,
    textAlign: 'center',
  },
  liveTag: {
    backgroundColor: '#FF4C4C',
    alignSelf: 'flex-start',
    margin: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  liveText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
