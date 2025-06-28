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

export default function InboxScreen() {
  const { t } = useTranslation();

  const messages = [
    { id: '1', title: 'Yeni bir falınız var!', time: '1 saat önce', read: false },
    { id: '2', title: 'Doğum haritanız hazırlandı.', time: 'Dün', read: true },
  ];

  return (
    <ImageBackground source={backgroundImage} style={styles.container}>
      <CustomHeader />

      <Text style={styles.header}>{t('inbox') || 'Gelen Kutusu'}</Text>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.messageCard}>
            <View style={styles.messageRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.messageTitle}>{item.title}</Text>
                <Text style={styles.messageTime}>{item.time}</Text>
              </View>
              {!item.read && (
                <Image source={notificationIcon} style={styles.iconUnread} />
              )}
            </View>
          </View>
        )}
      />

      <FooterMenu activeTab="inbox" />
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
  messageCard: {
    backgroundColor: '#221C3A',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#3A2E58',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messageTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  messageTime: {
    color: '#999',
    fontSize: 12,
    marginTop: 4,
  },
  iconUnread: {
    width: 20,
    height: 20,
    tintColor: 'red', // ikon kırmızı olacak
    marginLeft: 10,
  },
});
