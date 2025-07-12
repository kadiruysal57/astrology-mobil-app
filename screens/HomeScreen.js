import * as TrackingTransparency from 'expo-tracking-transparency';
import i18n from 'i18next';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Dimensions,
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { useSelector } from 'react-redux';

const backgroundImage = require('../assets/images/bg-screen.png');

export default function HomeScreen({ navigation }) {
const { t } = useTranslation();
const [open, setOpen] = useState(false);

const handleSelect = (lang) => {
i18n.changeLanguage(lang);
setOpen(false);
};

const token = useSelector((state) => state.auth.token);

useEffect(() => {
  (async () => {
    const status = await TrackingTransparency.getTrackingPermissionsAsync();
    console.log(status);
    if (status.granted === false) {
      await TrackingTransparency.requestTrackingPermissionsAsync();
    }
  })();
}, []);

 useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      if (token) {
navigation.replace('Main');
}
    });
   return unsubscribe;
  }, [ token]);

return (
<ImageBackground source={backgroundImage} style={styles.background}>
    <View style={styles.languageContainer}>
        <TouchableOpacity onPress={()=> setOpen(!open)} style={styles.selector}>
            <Text style={styles.text}>🌐 {t('select_lang')}</Text>
        </TouchableOpacity>

        {open && (
        <View style={styles.dropdown}>
            <TouchableOpacity onPress={()=> handleSelect('tr')}>
                <Text style={styles.option}>🇹🇷 {t('tr')}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=> handleSelect('en')}>
                <Text style={styles.option}>🇺🇸 {t('en')}</Text>
            </TouchableOpacity>
        </View>
        )}
    </View>

    {/* Giriş / Kayıt alanı */}
    <View style={styles.content}>
        <Text style={styles.welcomeText}>{t('welcome')}</Text>

        <TouchableOpacity style={styles.button} onPress={()=> navigation.navigate('Login')}
            >
            <Text style={styles.buttonText}>{t('login')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { marginTop: 12 }]} onPress={()=> navigation.navigate('Register')}
            >
            <Text style={styles.buttonText}>{t('register')}</Text>
        </TouchableOpacity>

    </View>
</ImageBackground>
);
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
background: {
flex: 1,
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
text: {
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
content: {
flex: 1,
justifyContent: 'flex-end',
alignItems: 'center',
paddingBottom: 200,
},
welcomeText: {
fontSize: 20,
fontWeight: '600',
textAlign:'center',
color: '#fff',
marginBottom: 20,
},
button: {
width: width * 0.6,
backgroundColor: '#C084FC',
paddingVertical: 12,
borderRadius: 30,
alignItems: 'center',
shadowColor: '#000',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.2,
shadowRadius: 5,
elevation: 4,
},
buttonText: {
color: '#fff',
fontSize: 16,
fontWeight: '600',
},
});
