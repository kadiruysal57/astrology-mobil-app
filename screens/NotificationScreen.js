import { useTranslation } from 'react-i18next';
import {
    FlatList,
    Image,
    ImageBackground,
    StyleSheet,
    Text,
    View
} from 'react-native';

import CustomHeader from '../components/CustomHeader';
import FooterMenu from '../components/FooterMenu';

const backgroundImage = require('../assets/images/bg-screen-1.png');
const notificationIcon = require('../assets/images/bell.png');

export default function NotificationScreen() {
  const { t } = useTranslation();

  const notifications = [
    { id: '1', text: 'Bugün seni neler bekliyor, merak ediyor musun?', date: 'Bugün', read: false },
    { id: '2', text: 'Kahveni içtin mi? Falın seni bekliyor!', date: 'Bugün', read: false },
    { id: '3', text: 'Dün gönderdiğin fal yorumlandı.', date: 'Dün', read: true },
  ];

  return (
    <ImageBackground source={backgroundImage} style={styles.container}>
      <CustomHeader />

      <Text style={styles.header}>{t('notification') || 'Bildirimler'}</Text>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.notificationCard}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.notificationText}>{item.text}</Text>
                <Text style={styles.notificationDate}>{item.date}</Text>
              </View>
              {!item.read && (
                <Image source={notificationIcon} style={styles.iconUnread} />
              )}
            </View>
          </View>
        )}
      />

      <FooterMenu activeTab="notification" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#181834',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD366',
    marginBottom: 20,
  },
  notificationCard: {
    backgroundColor: '#221C3A',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#3A2E58',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationText: {
    color: '#FFF',
    fontSize: 15,
  },
  notificationDate: {
    color: '#999',
    fontSize: 12,
    marginTop: 6,
  },
  iconUnread: {
    width: 20,
    height: 20,
    tintColor: 'red',
    marginLeft: 10,
  },
});
