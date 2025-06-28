import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dimensions, Image, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import CustomHeader from '../components/CustomHeader';
import FooterMenu from '../components/FooterMenu';

const backgroundImage = require('../assets/images/bg-screen-1.png');
const { width: screenWidth } = Dimensions.get('window');

const zodiacSigns = [
  { name: 'Koç', key: 'aries', image: require('../assets/images/zodiac_signs/aries.png'), comment: 'Bugün enerjiniz yüksek, yeni başlangıçlar için ideal bir gün.' },
  { name: 'Boğa', key: 'taurus', image: require('../assets/images/zodiac_signs/taurus.png'), comment: 'Finansal konularda dikkatli olmalı, harcamalarını gözden geçirmelisin.' },
  { name: 'İkizler', key: 'gemini', image: require('../assets/images/zodiac_signs/gemini.png'), comment: 'İletişim becerilerin sayesinde çevrendekilerle bağlarını güçlendirebilirsin.' },
  { name: 'Yengeç', key: 'cancer', image: require('../assets/images/zodiac_signs/cancer.png'), comment: 'Duygusal zekan sayesinde sevdiklerinle derin bağlar kurabilirsin.' },
  { name: 'Aslan', key: 'leo', image: require('../assets/images/zodiac_signs/leo.png'), comment: 'Liderlik özelliklerin ön plana çıkıyor, kendine güven!' },
  { name: 'Başak', key: 'virgo', image: require('../assets/images/zodiac_signs/virgo.png'), comment: 'Detaylara olan dikkatin işlerinde başarı getirebilir.' },
  { name: 'Terazi', key: 'libra', image: require('../assets/images/zodiac_signs/libra.png'), comment: 'İlişkilerinde dengeyi sağlamak için doğru zamandasın.' },
  { name: 'Akrep', key: 'scorpio', image: require('../assets/images/zodiac_signs/scorpio.png'), comment: 'Tutkulu yapın bugün seni hedeflerine bir adım daha yaklaştırabilir.' },
  { name: 'Yay', key: 'sagittarius', image: require('../assets/images/zodiac_signs/sagittarius.png'), comment: 'Keşfetmeye açık ol, yeni fırsatlar seni bekliyor.' },
  { name: 'Oğlak', key: 'capricorn', image: require('../assets/images/zodiac_signs/capricorn.png'), comment: 'Disiplinli çalışmaların meyvesini vermeye başlıyor.' },
  { name: 'Kova', key: 'aquarius', image: require('../assets/images/zodiac_signs/aquarius.png'), comment: 'Farklı düşünce yapınla çevrendekilere ilham olabilirsin.' },
  { name: 'Balık', key: 'pisces', image: require('../assets/images/zodiac_signs/pisces.png'), comment: 'Hayal gücün ve sezgilerin bugün seni yönlendirecek.' }
];

export default function AstroDailyScreen() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { t } = useTranslation();

  return (
    <ImageBackground source={backgroundImage} style={styles.container}>
      <CustomHeader />

      <View style={styles.carouselWrapper}>
       <Carousel
        loop
        width={screenWidth}
        height={180}
        autoPlay={false}
        data={zodiacSigns}
        mode="horizontal-stack"
        modeConfig={{
            snapDirection: 'left',
            stackInterval: 100,
        }}
        scrollAnimationDuration={500}
        onSnapToItem={index => setSelectedIndex(index)}
        renderItem={({ item }) => (
            <View style={styles.card}> 
              <View style={styles.circle}>
                <Image source={item.image} style={styles.image} resizeMode="contain" />
              </View>
              <Text style={styles.signText}>{t(item.key)}</Text>
            </View>
        )}
        />

      </View>
      <View style={styles.commentBoxText}>
        <Text style={styles.commentTitle}>{t('daily_comment')}</Text>
      </View>
      <ScrollView style={styles.commentBox}>
        
        <Text style={styles.commentText}>{zodiacSigns[selectedIndex].comment}</Text>
      </ScrollView>

      <FooterMenu activeTab="AstroDaily" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C2E', // Daha yumuşak gece teması
  },
  carouselWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  card: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  circle: {
    width: 72,
    height: 72,
    borderRadius: 50,
    backgroundColor: '#FFD366',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  signText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#181834',
  },
  dateText: {
    color: '#fff',
    fontSize: 13,
  },
  commentBox: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 80, // Footer'a çarpmasın
  },
  commentBoxText: {
    paddingHorizontal: 20,
    marginBottom: 0, // Footer'a çarpmasın
  },
  commentTitle: {
    fontSize: 18,
    color: '#FFD366',
    marginBottom: 10,
  },
  commentText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 24,
    backgroundColor: '#221C3A',
    padding:10,
    minHeight:300,
    borderRadius:15
  },
  image: {
    width: 40,
    height: 40,
    marginBottom: 10,
  },
  signText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  }
});
