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
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import CustomHeader from '../components/CustomHeader';
import FooterMenu from '../components/FooterMenu';
import FullScreenLoader from '../components/FullScreenLoader';
import { updateGold } from '../helpers/updateGold';
import api from '../utils/api';

const backgroundImage = require('../assets/images/bg-screen-1.png');

const zodiacList = [
  { id: 1, label: 'aries', value: 'aries' },
  { id: 2, label: 'taurus', value: 'taurus' },
  { id: 3, label: 'gemini', value: 'gemini' },
  { id: 4, label: 'cancer', value: 'cancer' },
  { id: 5, label: 'leo', value: 'leo' },
  { id: 6, label: 'virgo', value: 'virgo' },
  { id: 7, label: 'libra', value: 'libra' },
  { id: 8, label: 'scorpio', value: 'scorpio' },
  { id: 9, label: 'sagittarius', value: 'sagittarius' },
  { id: 10, label: 'capricorn', value: 'capricorn' },
  { id: 11, label: 'aquarius', value: 'aquarius' },
  { id: 12, label: 'pisces', value: 'pisces' },
];

export default function DailyLoveCompatibilityScreen({ navigation }) {
  const { t } = useTranslation();

  const [partnerZodiac, setPartnerZodiac] = useState('');
  const [partnerZodiacError, setpartnerZodiacError] = useState('');

  const [partnerName, setPartnerName] = useState('');
  const [partnerNameError, setPartnerNameError] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('');
  const [tempValue, setTempValue] = useState('');
  const user = useSelector((state) => state.auth.user);
  const zodiacLabel = zodiacList.find(z => z.id === user?.zodiac_sign)?.label || null;
  const [myZodiac, setMyZodiac] = useState(zodiacLabel);
  const [myZodiacError, setmyZodiacError] = useState('');
  const [loading, setLoading] = useState(false);


  const sendLoveComment = async (setLoading) => {
    if (!myZodiac.trim()) {
      setmyZodiacError(true); 
      return;
    }
    if (!partnerZodiac.trim()) {
      setpartnerZodiacError(true); 
      return;
    }
    if (!partnerName.trim()) {
      setPartnerNameError(true); 
      return;
    }
    
    

    try {
     setPartnerNameError(false);
     setpartnerZodiacError(false);
     setmyZodiacError(false);
     setLoading(true);
     const response = await api.post('/love_comment',{
      partner_name:partnerName,
      partner_zodiac:zodiacList.find(z => z.value === partnerZodiac)?.id,
      my_zodiac:zodiacList.find(z => z.value === myZodiac)?.id,
     });
      Toast.show({
        type: 'success',
        text1: response.data.message,
      });
      console.log(response)
      await updateGold();
      setTimeout(() => {
        navigation.replace('Inbox');
      }, 1500);
    } catch (error) {
      console.log(error)
      await updateGold();
      navigation.replace('Main');
      Toast.show({
        type: 'error',
        text1: error.response.data.message,
      });
      setLoading(false);
    } 
  };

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
                    {t(item.label)}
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
      {loading && <FullScreenLoader />}
      <CustomHeader />

      <View style={styles.form}>
            <Text style={styles.label}>{t('your_zodiac')}</Text>
            <TouchableOpacity 
            style={[
                  styles.pickerWrapper,
                  myZodiacError && { borderColor: 'red', borderWidth: 1 },
                ]}
            onPress={() => openModal('my')}>
                <Text style={styles.pickerText}>
                {t(zodiacList.find((z) => z.value === myZodiac)?.label || 'please_select')}
                </Text>
            </TouchableOpacity>
            {myZodiacError && (
                        <Text style={styles.errorText}>{t('required_text')}</Text>
                      )}

            <Text style={styles.label}>{t('partner_zodiac')}</Text>
            <TouchableOpacity 
            style={[
                  styles.pickerWrapper,
                  partnerZodiacError && { borderColor: 'red', borderWidth: 1 },
                ]}
            onPress={() => openModal('partner')}>
                <Text style={styles.pickerText}>
                {t(zodiacList.find((z) => z.value === partnerZodiac)?.label || 'please_select')}
                </Text>
            </TouchableOpacity>
            {partnerZodiacError && (
                        <Text style={styles.errorText}>{t('required_text')}</Text>
                      )}

            <Text style={styles.label}>{t('partner_name')}</Text>
            <TextInput
                style={[
                  styles.input,
                  partnerNameError && { borderColor: 'red', borderWidth: 1 },
                ]}
                placeholder={t('enter_name')}
                placeholderTextColor="#999"
                value={partnerName}
                onChangeText={setPartnerName}
            />
            {partnerNameError && (
                        <Text style={styles.errorText}>{t('required_text')}</Text>
                      )}
            <TouchableOpacity style={styles.button} onPress={() => sendLoveComment(setLoading)}>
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
    marginTop:10,
  },
  pickerWrapper: {
    backgroundColor: '#2D2A4A',
    borderRadius: 10,
    marginBottom: 0,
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
    marginBottom: 0,
  },
  button: {
    backgroundColor: '#FFD366',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop:30,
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
   errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
    marginLeft: 4,
  }
});
