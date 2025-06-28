import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ImageBackground,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import CustomHeader from '../components/CustomHeader';
import FooterMenu from '../components/FooterMenu';

const backgroundImage = require('../assets/images/bg-screen-1.png');

const zodiacList = [
  { label: 'Koç', value: 'aries' },
  { label: 'Boğa', value: 'taurus' },
  { label: 'İkizler', value: 'gemini' },
  { label: 'Yengeç', value: 'cancer' },
  { label: 'Aslan', value: 'leo' },
  { label: 'Başak', value: 'virgo' },
  { label: 'Terazi', value: 'libra' },
  { label: 'Akrep', value: 'scorpio' },
  { label: 'Yay', value: 'sagittarius' },
  { label: 'Oğlak', value: 'capricorn' },
  { label: 'Kova', value: 'aquarius' },
  { label: 'Balık', value: 'pisces' },
];

export default function DailyLoveCompatibilityScreen() {
  const { t } = useTranslation();

  const [myZodiac, setMyZodiac] = useState('aries');
  const [partnerZodiac, setPartnerZodiac] = useState('leo');
  const [partnerName, setPartnerName] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');
  const [tempValue, setTempValue] = useState('');

  const openModal = (type) => {
    setModalType(type);
    setTempValue(type === 'my' ? myZodiac : partnerZodiac);
    setModalVisible(true);
  };

  const confirmModal = () => {
    if (modalType === 'my') {
      setMyZodiac(tempValue);
    } else {
      setPartnerZodiac(tempValue);
    }
    setModalVisible(false);
  };

  const handleComment = () => {
    console.log('Yorumla:', myZodiac, partnerZodiac, partnerName);
  };

  const getModalTitle = () => modalType === 'my' ? 'Senin Burcun' : 'Onun Burcu';

  const renderSelectModal = () => (
    <Modal visible={modalVisible} transparent animationType="slide">
      <View style={styles.bottomModalOverlay}>
        <View style={styles.bottomModalContainer}>
          <Text style={styles.bottomModalTitle}>{getModalTitle()}</Text>
          <ScrollView style={{ width: '100%' }}>
            {zodiacList.map((item) => (
              <Pressable
                key={item.value}
                onPress={() => setTempValue(item.value)}
                style={[
                  styles.modalItem,
                  tempValue === item.value && { backgroundColor: '#C084FC22' }
                ]}
              >
                <Text
                  style={[
                    styles.modalText,
                    tempValue === item.value && { color: '#C084FC', fontWeight: 'bold' }
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          <View style={styles.modalBtnRow}>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={[styles.bottomModalBtn, { backgroundColor: '#eee' }]}
            >
              <Text style={[styles.bottomModalBtnText, { color: '#000' }]}>{t('cancel')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={confirmModal}
              style={styles.bottomModalBtn}
            >
              <Text style={styles.bottomModalBtnText}>{t('ok')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <ImageBackground source={backgroundImage} style={styles.container}>
      <CustomHeader title="Günlük Aşk Uyumu" />

      <View style={styles.form}>
            <Text style={styles.label}>{t('your_zodiac')}</Text>
            <TouchableOpacity style={styles.pickerWrapper} onPress={() => openModal('my')}>
                <Text style={styles.pickerText}>
                {zodiacList.find((z) => z.value === myZodiac)?.label}
                </Text>
            </TouchableOpacity>

            <Text style={styles.label}>{t('partner_zodiac')}</Text>
            <TouchableOpacity style={styles.pickerWrapper} onPress={() => openModal('partner')}>
                <Text style={styles.pickerText}>
                {zodiacList.find((z) => z.value === partnerZodiac)?.label}
                </Text>
            </TouchableOpacity>

            <Text style={styles.label}>{t('partner_name')}</Text>
            <TextInput
                style={styles.input}
                placeholder={t('enter_name')}
                placeholderTextColor="#999"
                value={partnerName}
                onChangeText={setPartnerName}
            />

            <TouchableOpacity style={styles.button} onPress={handleComment}>
                <Text style={styles.buttonText}>{t('comment')}</Text>
            </TouchableOpacity>
     </View>


      {renderSelectModal()}
      <FooterMenu activeTab="Love" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181834',
  },
  form: {
    padding: 20,
    flex: 1,
  },
  label: {
    color: '#FFD366',
    fontSize: 16,
    marginBottom: 6,
  },
  pickerWrapper: {
    backgroundColor: '#2D2A4A',
    borderRadius: 10,
    marginBottom: 20,
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  pickerText: {
    color: '#fff',
    fontSize: 16,
  },
  input: {
    backgroundColor: '#2D2A4A',
    color: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#FFD366',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#181834',
    fontWeight: 'bold',
    fontSize: 16,
  },
  // Modal stilleri
  bottomModalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  bottomModalContainer: {
    backgroundColor: '#1E1B37',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  bottomModalTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  modalText: {
    color: '#fff',
    fontSize: 16,
  },
  modalBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  bottomModalBtn: {
    backgroundColor: '#C084FC',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
  },
  bottomModalBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
