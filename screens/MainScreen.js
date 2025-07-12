import { useTranslation } from 'react-i18next';
import {
    Dimensions,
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

import { useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import GoldModal from '../components/GoldModal';

export default function MainScreen({ navigation }) {


    
const gold = useSelector((state) => state.auth.gold || '0');
const [isGoldModalVisible, setGoldModalVisible] = useState(false);

const { t } = useTranslation();
const user = useSelector((state) => state.auth.user);

const route = useRoute();

useEffect(() => {
console.log('params : ', route.params);
if (route.params?.updated) {
console.log('params : ', route.params.updated);
Toast.show({
type: 'success',
text1: t('success_update'),
});
}
}, [route]);

useEffect(() => {
if (user?.first_update === 2) {
navigation.replace('Information');
}
}, []);
const screenWidth = Dimensions.get('window').width;
const cardSize = (screenWidth - 60) / 2;

const FORTUNE_CARDS = [

{
key: 'astro_daily',
label: 'astro_daily',
live:2,
image: require('../assets/images/astro-daily-2.png'),
onPress: () => navigation.navigate('AstroDaily'),

},
{
key: 'coffee',
label: 'coffee_fortune',
live:2,
image: require('../assets/images/coffee_fortune_2.png'),
onPress: () => navigation.navigate('CupPhotoUpload'),


},
{
key: 'intention',
label: 'intention_fortune',
live:2,
image: require('../assets/images/intention_fortune.png'),
onPress: () => navigation.navigate('IntentionFortune'),

},
{
key: 'tarot',
label: 'tarot',
live:2,
image: require('../assets/images/tarot-icon.png'),
onPress: () => navigation.navigate('Tarot'),

},
{
key: 'dream',
label: 'dream_interpretation',
live:2,
image: require('../assets/images/dream_interpretation.png'),
onPress: () => navigation.navigate('DreamInterpretation'),
},

{
key: 'birthchart',
label: 'birth_chart',
live:2,
image: require('../assets/images/birth_chart.png'),
onPress: () => navigation.navigate('NatalChart'),

},
{
key: 'dailylovecompatibility',
label: 'daily_love_compatibility',
live:2,
image: require('../assets/images/daily_love_compatibility.png'),
onPress: () => navigation.navigate('DailyLoveCompatibility'),
},

];

return (
<ImageBackground source={backgroundImage} style={styles.background}>
    <CustomHeader />
    
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
            {FORTUNE_CARDS.map((card) => (
            <TouchableOpacity
                key={card.key}
                style={[styles.cardWrapper, { width: cardSize, height: cardSize * 1.25 }]}
                onPress={() => {
                if (gold == 0) {
                    setGoldModalVisible(true);
                } else {
                    card.onPress();
                }
                }}
                activeOpacity={0.85}
            >
                <View style={styles.card}>
                {card.live === 1 && (
                    <View style={styles.liveBadge}>
                    <Text style={styles.liveBadgeText}>{t('live')}</Text>
                    </View>
                )}
                <Image source={card.image} style={styles.cardImage} />
                <Text style={styles.cardLabel}>{t(card.label)}</Text>
                </View>
            </TouchableOpacity>
            ))}
        </View>
    </ScrollView>
    <GoldModal
      isVisible={isGoldModalVisible}
      onClose={() => setGoldModalVisible(false)}
      onWatchAd={() => {
        setGoldModalVisible(false);
        // Buraya reklam izleme aksiyonunu ekle
        console.log("Reklam izleniyor...");
      }}
    />
   
    <FooterMenu activeTab="home" />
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
paddingTop: 40,
},
grid: {
flexDirection: 'row',
flexWrap: 'wrap',
justifyContent: 'space-between',
},
cardWrapper: {
marginBottom: 20,
},
card: {
flex: 1,
backgroundColor: '#221C3A',
borderRadius: 24,
borderWidth: 1.2,
borderColor: '#3A2E58',
justifyContent: 'center',
alignItems: 'center',
padding: 18,
shadowColor: '#000',
shadowOffset: { width: 0, height: 6 },
shadowOpacity: 0.1,
shadowRadius: 12,
elevation: 6,
},
cardImage: {
width: 120,
height: 120,
resizeMode: 'contain',
marginBottom: 12,
},
cardLabel: {
color: '#FFE396',
fontSize: 14,
fontWeight: '600',
textAlign: 'center',
},
liveBadge: {
position: 'absolute',
top: 15,
right: 15,
backgroundColor: '#FF4C4C',
paddingHorizontal: 8,
paddingVertical: 2,
borderRadius: 6,
zIndex: 2,
},
liveBadgeText: {
color: '#fff',
fontWeight: 'bold',
fontSize: 12,
},
});
