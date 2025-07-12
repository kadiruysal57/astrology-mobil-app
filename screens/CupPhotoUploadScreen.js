import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import CustomHeader from '../components/CustomHeader';
import FooterMenu from '../components/FooterMenu';

const backgroundImage = require('../assets/images/bg-screen-1.png');
const cameraIcon = require('../assets/images/camera_icon.png');

export default function CupPhotoUploadScreen() {
  const [images, setImages] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          t('permission'),
          t('permission_text'),
        );
      }
    })();
  }, []);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsMultipleSelection: false,
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setImages((prev) => [...prev, result.assets[0].uri]);
      }
    } catch (error) {
      console.error('Resim seçme hatası:', error);
    }
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <CustomHeader />
      <View style={styles.container}>
        <Text style={styles.title}>{t('cupPhotoText')}</Text>
        <Text style={styles.subtitle}>{t('cupPhotoMiniText')}</Text>

        <View style={styles.imageRow}>
          {[...Array(3)].map((_, index) => (
            <TouchableOpacity
              key={index}
              onPress={pickImage}
              style={[
                styles.imageBox,
                images[index] && styles.imageSelected,
              ]}
              disabled={images.length > index}
            >
              {images[index] ? (
                <Image
                  source={{ uri: images[index] }}
                  style={styles.uploadedImage}
                />
              ) : (
                <Image source={cameraIcon} style={styles.cameraIcon} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.captureButton,
            images.length < 3 && { opacity: 0.5 },
          ]}
          disabled={images.length < 3}
          onPress={() => {
            console.log('Yüklenen görseller:', images);
          }}
        >
        <Text style={styles.captureText}>{t('send_cup_photo')}</Text>
      </TouchableOpacity>
      </View>

      <FooterMenu activeTab="CupPhotoUpload" />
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
    borderColor: '#555',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F0F0F',
  },
  imageSelected: {
    borderColor: '#FFD366',
  },
  cameraIcon: {
    width: 36,
    height: 36,
    tintColor: '#888',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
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
