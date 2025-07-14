import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { updateGold } from '../helpers/updateGold';

import CustomHeader from '../components/CustomHeader';
import FooterMenu from '../components/FooterMenu';
import FullScreenLoader from '../components/FullScreenLoader';
import api from '../utils/api';
const backgroundImage = require('../assets/images/bg-screen-1.png');
const imageAssets = [
  require('../assets/images/turkish-coffee.png'),
  require('../assets/images/turkish-coffee.png'),
  require('../assets/images/turkish-coffee.png'),
];

export default function IntentionFortuneScreen({navigation}) {
  const { t } = useTranslation();
  const [loadedStates, setLoadedStates] = useState([false, false, false]);
  const [loading, setLoading] = useState(false);

  const sendFortuna = async (setLoading) => {
    try {
     setLoading(true);
     const response = await api.post('/coffee-fortune-me');
     console.log(response)
      Toast.show({
        type: 'success',
        text1: response.data.message,
      });
      
      await updateGold();
      setTimeout(() => {
        navigation.replace('Inbox');
      }, 1500);
    } catch (error) {
      console.log(error.data)
      await updateGold();
      navigation.replace('Main');
      Toast.show({
        type: 'error',
        text1: error.response.data.message,
      });
      setLoading(false);
    } 
  };
  useEffect(() => {
    const timers = imageAssets.map((_, index) =>
      setTimeout(() => {
        setLoadedStates((prev) => {
          const updated = [...prev];
          updated[index] = true;
          return updated;
        });
      }, (index + 1) * 1000) // sırayla her birini 1sn aralıkla yükle
    );

    return () => timers.forEach((t) => clearTimeout(t));
  }, []);

  const allLoaded = loadedStates.every(Boolean);

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      {loading && <FullScreenLoader />}
      <CustomHeader />

      <View style={styles.container}>
        <Text style={styles.title}>{t('intention_fortune_title')}</Text>
        <Text style={styles.subtitle}>{t('intention_fortune_text')}</Text>

        <View style={styles.imageRow}>
          {imageAssets.map((img, index) => (
            <View key={index} style={styles.imageBox}>
              {loadedStates[index] ? (
                <Image source={img} style={styles.uploadedImage} />
              ) : (
                <ActivityIndicator size="small" color="#FFD366" />
              )}
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.captureButton,
            !allLoaded && { opacity: 0.5 },
          ]}
          disabled={!allLoaded}
          onPress={() => {
            sendFortuna(setLoading)
          }}
        >
          <Text style={styles.captureText}>{t('read_intention')}</Text>
        </TouchableOpacity>
      </View>

      <FooterMenu activeTab="IntentionFortune" />
    </ImageBackground>
  );
}


const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#181834',
  },
  container: {
    padding: 20,
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#AAA',
    fontSize: 14,
    marginBottom: 20,
  },
  imageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  imageBox: {
    width: 90,
    height: 90,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FFD366',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F0F0F33',
  },
  uploadedImage: {
    width: 32,
    height: 32,
    borderRadius: 14,
  },
  captureButton: {
    backgroundColor: '#FFD366',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 'auto',
  },
  captureText: {
    color: '#181834',
    fontWeight: 'bold',
    fontSize: 16,
  },
});