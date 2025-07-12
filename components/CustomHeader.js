import { useNavigation } from '@react-navigation/native';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import {
  Animated,
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { logoutThunk } from '../redux/authThunks';

import { useDispatch } from 'react-redux';
const logo = require('../assets/images/falia-logo.png');
const backgroundImage = require('../assets/images/bg-screen-1.png');
const coinImage = require('../assets/images/coin.png');
const iconProfile = require('../assets/images/profile-new.png');
const iconPlay = require('../assets/images/play-new.png');
const iconLogout = require('../assets/images/logout.png');
const iconFollow = require('../assets/images/follow-new.png');

const screenWidth = Dimensions.get('window').width;

export default function CustomHeader() {
  const fullname = useSelector((state) => state.auth.user?.fullname || '');
  const gold = useSelector((state) => state.auth.gold || '0');
  const initial = fullname.charAt(0).toUpperCase();
  const dispatch = useDispatch();

  const [menuOpen, setMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(screenWidth)).current;
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState(i18n.language || 'tr');
  const navigation = useNavigation();
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: menuOpen ? screenWidth * 0.4 : screenWidth,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [menuOpen]);

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  return (
    <>
      <ImageBackground source={backgroundImage} style={styles.header}>
        <View style={styles.left}>
          <Image source={coinImage} style={styles.coin} resizeMode="contain" />
          <Text style={styles.coinText}>{gold}</Text>
        </View>

        <Image source={logo} style={styles.logo} resizeMode="contain" />

        <TouchableOpacity style={styles.right} onPress={() => setMenuOpen(true)}>
          <Text style={styles.initial}>{initial}</Text>
        </TouchableOpacity>
      </ImageBackground>

      {menuOpen && (
        <>
          <Pressable style={styles.overlay} onPress={() => setMenuOpen(false)} />
          <Animated.View style={[styles.menu, { left: slideAnim }]}>
            <View style={styles.logoWrapper}>
              <Image source={logo} style={styles.logoRight} resizeMode="contain" />
            </View>

            <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Information')}>
              <Image source={iconProfile} style={styles.menuIcon} resizeMode="contain" />
              <Text style={styles.menuText}>{t('profile')}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Image source={iconPlay} style={styles.menuIcon} resizeMode="contain" />
              <Text style={styles.menuText}>{t('watch_win')}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Image source={iconFollow} style={styles.menuIcon} resizeMode="contain" />
              <Text style={styles.menuText}>{t('fallow_win')}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => dispatch(logoutThunk())}>
              <Image source={iconLogout} style={styles.menuIcon} resizeMode="contain" />
              <Text style={styles.menuText}>{t('logout')}</Text>
            </TouchableOpacity>

            {/* Dil Değiştirici Switch */}
            <View style={styles.languageSwitchWrapper}>
              <Text style={[styles.langText, language === 'tr' && styles.activeLang]}>🇹🇷</Text>

              <TouchableOpacity
                style={styles.languageSwitch}
                onPress={() => setLanguage(language === 'tr' ? 'en' : 'tr')}
              >
                <Animated.View
                  style={[
                    styles.switchThumb,
                    { transform: [{ translateX: language === 'tr' ? 2 : 22 }] },
                  ]}
                />
              </TouchableOpacity>

              <Text style={[styles.langText, language === 'en' && styles.activeLang]}>🇺🇸</Text>
            </View>
          </Animated.View>
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 120,
    paddingHorizontal: 20,
    paddingTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#181834',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coin: {
    width: 18,
    height: 18,
    marginRight: 4,
  },
  coinText: {
    color: '#FFD366',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logo: {
    height: 150,
    width: 150,
  },
  right: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFD366',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initial: {
    color: '#181834',
    fontSize: 18,
    fontWeight: 'bold',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    top: 0,
    left: 0,
    zIndex: 99,
  },
  menu: {
    position: 'absolute',
    top: 0,
    width: screenWidth * 0.6,
    height: '100%',
    backgroundColor: '#221C3A',
    padding: 20,
    paddingTop: 60,
    zIndex: 100,
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoRight: {
    width: 100,
    height: 50,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  menuIcon: {
    width: 32,
    height: 32,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#bda56e',
    borderRadius: 5,
    padding: 5,
  },
  menuText: {
    fontSize: 16,
    color: '#fff',
  },
  languageSwitchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  languageSwitch: {
    width: 44,
    height: 24,
    backgroundColor: '#FFD366',
    borderRadius: 12,
    marginHorizontal: 10,
    justifyContent: 'center',
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#181834',
    position: 'absolute',
    top: 2,
    left: 2,
  },
  langText: {
    color: '#ffffffaa',
    fontWeight: 'bold',
  },
  activeLang: {
    color: '#ffffff',
  },
});
