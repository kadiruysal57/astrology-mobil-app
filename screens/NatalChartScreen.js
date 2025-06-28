import { useTranslation } from 'react-i18next';
import {
    Image,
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
const natalChartImage = require('../assets/images/natal.png');

const demoData = [
  { id: '1', key: 'asc', zodiac_key: 'capricorn', description: 'Gerçekçi, tedbirli, ayakları yere basan, pratik ve ciddi bir yapıda. Kontrollü ve öz disiplini çok yüksek.', icon: require('../assets/images/natal/asc.png') },
  { id: '2', key: 'sun', zodiac_key: 'capricorn', description: 'Sorumluluk sahibi, hedef odaklı ve istikrarlı bir yapı.', icon: require('../assets/images/natal/sun.png') },
  { id: '3', key: 'moon', zodiac_key: 'sagittarius', description: 'Keşfetmeye açık, enerjik ve iyimser bir ruh hali.', icon: require('../assets/images/natal/moon.png') },
  { id: '4', key: 'mercury', zodiac_key: 'aquarius', description: 'Orijinal fikirler üreten, bağımsız düşünen bir iletişim tarzı.', icon: require('../assets/images/natal/mercury.png') },
  { id: '5', key: 'venus', zodiac_key: 'pisces', description: 'Romantik, sezgisel ve fedakar ilişkiler anlayışı.', icon: require('../assets/images/natal/venus.png') },
  { id: '6', key: 'mars', zodiac_key: 'aries', description: 'Atılgan, enerjik ve doğrudan bir mücadele gücü.', icon: require('../assets/images/natal/mars.png') },
  { id: '7', key: 'jupiter', zodiac_key: 'scorpio', description: 'Derin, güçlü sezgiler ve krizleri fırsata çevirebilme yeteneği.', icon: require('../assets/images/natal/jupiter.png') },
  { id: '8', key: 'saturn', zodiac_key: 'taurus', description: 'Sabırlı, kararlı ve sağlam adımlarla ilerleyen yapı.', icon: require('../assets/images/natal/saturn.png') },
  { id: '9', key: 'uranus', zodiac_key: 'aquarius', description: 'İsyankar, özgürlükçü ve teknolojik yeniliklere açık.', icon: require('../assets/images/natal/uranus.png') },
  { id: '10', key: 'neptune', zodiac_key: 'capricorn', description: 'Hayallerini somut hedeflere dönüştürme potansiyeli.', icon: require('../assets/images/natal/neptune.png') },
  { id: '11', key: 'pluto', zodiac_key: 'sagittarius', description: 'Felsefi dönüşüm, inanç sistemlerinde köklü değişimler.', icon: require('../assets/images/natal/pluto.png') },
  { id: '12', key: 'north_node', zodiac_key: 'gemini', description: 'Karma yolculuğunda iletişim, bilgi ve öğrenme önemli.', icon: require('../assets/images/natal/north_node.png') },
  { id: '13', key: 'south_node', zodiac_key: 'sagittarius', description: 'Geçmiş yaşamdan gelen inanç kalıplarını dönüştürme ihtiyacı.', icon: require('../assets/images/natal/south_node.png') },
  { id: '14', key: 'chiron', zodiac_key: 'libra', description: 'İlişkilerde dengesizliklerle yüzleşme ve şifalanma.', icon: require('../assets/images/natal/chiron.png') }
];

export default function NatalChartScreen() {
  const { t } = useTranslation();

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <CustomHeader title="Astroloji" />
       <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Image source={natalChartImage} style={styles.chart} resizeMode="contain" />
          <Text style={styles.heading}>{t('natal')}</Text>
          <Text style={styles.text}>{t('birth_date')}: 13/01/1999</Text>
          <Text style={styles.text}>{t('birth_time')}: 05:47</Text>
          <Text style={styles.text}>{t('birth_space')}: Şişli</Text>

          <TouchableOpacity style={styles.analyzeButton} onPress={() => {}}>
            <Text style={styles.analyzeButtonText}>{t('analyze_natal')}</Text>
          </TouchableOpacity>

          <View style={styles.flatList}>
            {demoData.map((item) => (
              <View key={item.id} style={styles.card}>
                <Image source={item.icon} style={styles.icon} />
                <View style={styles.cardText}>
                  <Text style={styles.cardTitle}>{t(item.key)} - {t(item.zodiac_key)}</Text>
                  <Text style={styles.cardDescription}>{item.description}</Text>
                </View>
              </View>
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
  contentWrapper: {
    // flex: 1,
  },
  scrollContent: {
    // flex:1,
    paddingBottom: 120,
  },
  chart: {
    width: '100%',
    height: 220,
    marginTop: 10,
  },
  heading: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  text: {
    color: '#ccc',
    fontSize: 14,
    textAlign: 'center',
  },
  flatList: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  card: {
    backgroundColor: '#2D2A4A',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
  },
  icon: {
    width: 36,
    height: 36,
    marginRight: 15,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cardDescription: {
    color: '#ccc',
    fontSize: 14,
    marginTop: 4,
  },
  analyzeButton: {
    backgroundColor: '#FFD366',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  analyzeButtonText: {
    color: '#181834',
    fontWeight: '700',
    fontSize: 16,
  },
});
