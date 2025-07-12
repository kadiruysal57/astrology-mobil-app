import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const homeIcon = require('../assets/images/home.png');
const notificationIcon = require('../assets/images/bell.png');
const inboxIcon = require('../assets/images/inbox.png');
const backgroundImage = require('../assets/images/bg-screen-1.png');

export default function FooterMenu({ activeTab }) {
  const { t } = useTranslation();
  const navigation = useNavigation();

  return (
    <ImageBackground source={backgroundImage} style={styles.container}>
      {/* Home */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Main')}
        style={styles.tab}
      >
        <View style={styles.tabInner}>
          <Image
            source={homeIcon}
            style={[styles.icon, activeTab === 'home' && styles.activeIcon]}
            resizeMode="contain"
          />
          <Text style={[styles.label, activeTab === 'home' && styles.activeLabel]}>
            {t('home')}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Inbox */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Inbox')}
        style={styles.tab}
      >
        <View style={styles.tabInner}>
          <Image
            source={inboxIcon}
            style={[styles.icon, activeTab === 'inbox' && styles.activeIcon]}
            resizeMode="contain"
          />
          <Text style={[styles.label, activeTab === 'inbox' && styles.activeLabel]}>
            {t('inbox')}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Notification */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Notification')}
        style={styles.tab}
      >
        <View style={styles.tabInner}>
          <Image
            source={notificationIcon}
            style={[styles.icon, activeTab === 'notification' && styles.activeIcon]}
            resizeMode="contain"
          />
          <Text style={[styles.label, activeTab === 'notification' && styles.activeLabel]}>
            {t('notification')}
          </Text>
        </View>
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#0F0F0F',
    justifyContent: 'space-around',
    paddingVertical: 10,
    paddingBottom: 30,
    borderTopColor: '#333',
    borderTopWidth: 1,
    backgroundColor:'#332d55',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: '#888',
    marginBottom: 4,
  },
  activeIcon: {
    tintColor: '#FFD366',
  },
  label: {
    fontSize: 11,
    color: '#888',
  },
  activeLabel: {
    color: '#FFD366',
    fontWeight: 'bold',
  },
});
