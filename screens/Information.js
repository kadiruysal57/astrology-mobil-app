import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import i18n from 'i18next';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../redux/authSlice';

import api from '../utils/api';

const backgroundImage = require('../assets/images/bg-screen-1.png');

const zodiacOptions = [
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

const genderOptions = [
  { id: 1, label: 'male', value: 'male' },
  { id: 2, label: 'female', value: 'female' },
  { id: 3, label: 'lgbtq', value: 'lgbtq' },
];

const relationshipOptions = [
  { id: 1, label: 'no_relationship', value: 'no_relationship' },
  { id: 2, label: 'platonic', value: 'platonic' },
  { id: 3, label: 'complicated', value: 'complicated' },
  { id: 4, label: 'flirting', value: 'flirting' },
  { id: 5, label: 'in_relationship', value: 'in_relationship' },
  { id: 6, label: 'recent_breakup', value: 'recent_breakup' },
  { id: 7, label: 'engaged', value: 'engaged' },
  { id: 8, label: 'married', value: 'married' },
  { id: 9, label: 'divorced', value: 'divorced' },
  { id: 10, label: 'widowed', value: 'widowed' },
  { id: 11, label: 'living_apart', value: 'living_apart' },
];

const professionOptions = [
  { id: 1, label: 'housewife', value: 'housewife' },
  { id: 2, label: 'unemployed', value: 'unemployed' },
  { id: 3, label: 'job_seeking', value: 'job_seeking' },
  { id: 4, label: 'student', value: 'student' },
  { id: 5, label: 'academic', value: 'academic' },
  { id: 6, label: 'self_employed', value: 'self_employed' },
  { id: 7, label: 'public_sector', value: 'public_sector' },
  { id: 8, label: 'private_sector', value: 'private_sector' },
  { id: 9, label: 'retired', value: 'retired' },
];

export default function Information({ navigation }) {
   

  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);
  const gold = useSelector((state) => state.auth.gold);

  const { t } = useTranslation();
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const dispatch = useDispatch();
  

  // Main values
  const [gender, setGender] = useState(''); user
  const [relationship, setRelationship] = useState('');
  const [profession, setProfession] = useState('');
  const [zodiac, setZodiac] = useState('');
  const [birthDate, setBirthDate] = useState(null);
  const [birthTime, setBirthTime] = useState(null);
  const [birthPlace, setBirthPlace] = useState('');
  const [City, setCity] = useState('');
  const [Fullname, setFullname] = useState('');
  const birthPlaceRef = useRef(null);
  const cityRef = useRef(null);
  const fullnameRef = useRef(null);

  useEffect(() => {
    if (user?.gender) {
      const selectedOption = genderOptions.find(option => option.id === user.gender);
      if (selectedOption) {
        setGender(selectedOption.value); // örnek: 'female'
      }
    }
   if (user?.birth_date) {
      setBirthDate(new Date(user.birth_date));
   }
   if (user?.fullname) {
      setFullname(user.fullname);
   }
   if (user?.birth_time) {
      const [hours, minutes] = user.birth_time.split(':');
      const timeAsDate = new Date();
      timeAsDate.setHours(parseInt(hours));
      timeAsDate.setMinutes(parseInt(minutes));
      timeAsDate.setSeconds(0);
      setBirthTime(timeAsDate);
    }
    if (user?.birth_place) {
      setBirthPlace(user.birth_place);
    }
    if (user?.city) {
      setCity(user.city);
    }
     if (user?.zodiac_sign) {
      const selectedOption = zodiacOptions.find(option => option.id === user.zodiac_sign);
      if (selectedOption) {
        setZodiac(selectedOption.value); 
      }
    }
    if (user?.relationship_status) {
      const selectedOption = relationshipOptions.find(option => option.id === user.relationship_status);
      if (selectedOption) {
        setRelationship(selectedOption.value); 
      }
    }
    if (user?.profession) {
      const selectedOption = professionOptions.find(option => option.id === user.profession);
      if (selectedOption) {
        setProfession(selectedOption.value); 
      }
    }

  }, [user]);

  const [langOpen, setLangOpen] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(''); // 'zodiac', 'gender', 'relationship', 'profession'
  const [tempValue, setTempValue] = useState('');
  
  const [dateModalOpen, setDateModalOpen] = useState(false);
  const [timeModalOpen, setTimeModalOpen] = useState(false);
  const [tempDate, setTempDate] = useState(birthDate || new Date(2000,0,1));
  const [tempTime, setTempTime] = useState(birthTime || new Date(2000,0,1,12,0));

  
   

  const handleSelect = (lang) => {
    i18n.changeLanguage(lang);
    setLangOpen(false);
  };

  // Genel modal açıcı (tek fonksiyonla tüm select modalı açılır)
  const openSelectModal = (type, value) => {
    setModalType(type);
    setTempValue(value);
    setModalVisible(true);
  };

  // Seçenekler
  const getModalOptions = () => {
    if (modalType === 'zodiac') return zodiacOptions;
    if (modalType === 'gender') return genderOptions;
    if (modalType === 'relationship') return relationshipOptions;
    if (modalType === 'profession') return professionOptions;
    return [];
  };

  const getModalTitle = () => {
    if (modalType === 'zodiac') return t('zodiac_sign');
    if (modalType === 'gender') return t('gender');
    if (modalType === 'relationship') return t('relationship_status');
    if (modalType === 'profession') return t('profession');
    return '';
  };

  // Değeri asıl state'e aktaran fonksiyon
  const confirmModal = () => {
    if (modalType === 'zodiac') setZodiac(tempValue);
    else if (modalType === 'gender') setGender(tempValue);
    else if (modalType === 'relationship') setRelationship(tempValue);
    else if (modalType === 'profession') setProfession(tempValue);
    setModalVisible(false);
  };

  

  const handleSave = async () => {
    setErrors({});
    setGeneralError('');

    try {
      const selectedGender = genderOptions.find(item => item.value === gender);
      const selectedRelationship = relationshipOptions.find(item => item.value === relationship);
      const selectedProfession = professionOptions.find(item => item.value === profession);
      const selectedZodiac = zodiacOptions.find(item => item.value === zodiac);

      const payload = {
        fullname: Fullname ? Fullname : null,
        gender: selectedGender ? selectedGender.id : null,
        relationship: selectedRelationship ? selectedRelationship.id : null,
        job: selectedProfession ? selectedProfession.id : null,
        birth_place: birthPlace || null,
        city: City || null,
        horoscope: selectedZodiac ? selectedZodiac.id : null,
        birth_date: birthDate ? birthDate.toISOString().split('T')[0] : null,
        birth_time: birthTime ? birthTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : null,
      };
      console.log(payload);

      const response = await api.post('/profileUpdate', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const updatedUser = response.data?.data;

      dispatch(setCredentials({
        user: updatedUser,
        token, 
        gold, 
      }));

      await AsyncStorage.setItem('auth', JSON.stringify({
        user: updatedUser,
        token,
        gold,
      }));

      navigation.replace('Main',{ updated: true });

    } catch (err) {
      console.log(err);
      const backendErrors = err.response?.data?.errors || {};
      const message = err.response?.data?.message;
      setErrors(backendErrors);
      setGeneralError(message || '');
    }
  };



  const renderSelectModal = () => (
    <Modal visible={modalVisible} transparent animationType="slide">
      <View style={styles.bottomModalOverlay}>
        <View style={styles.bottomModalContainer}>
          <Text style={styles.bottomModalTitle}>{getModalTitle()}</Text>
          <ScrollView style={{ width: '100%' }}>
            {getModalOptions().map((item) => (
              <Pressable
                key={item.value}
                onPress={() => setTempValue(item.value)}
                style={[styles.modalItem, tempValue === item.value && { backgroundColor: '#C084FC22' }]}
              >
                <Text
                  style={[styles.modalText, tempValue === item.value && { color: '#C084FC', fontWeight: 'bold' }]}
                >
                  {t(item.label)}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          <View style={styles.modalBtnRow}>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={[styles.bottomModalBtn, { backgroundColor: '#eee' }]}>
              <Text style={[styles.bottomModalBtnText, { color: '#000' }]}>{t('cancel')}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={confirmModal} style={styles.bottomModalBtn}>
              <Text style={styles.bottomModalBtnText}>{t('ok')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  // Date Modal
  const renderDateModal = () => (
    <Modal visible={dateModalOpen} transparent animationType="slide">
      <View style={styles.bottomModalOverlay}>
        <View style={styles.bottomModalContainer}>
          <Text style={styles.bottomModalTitle}>{t('birth_date')}</Text>
          <DateTimePicker
            value={tempDate}
            mode="date"
            locale={i18n.language}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_, selected) => {
              if (selected) setTempDate(selected);
            }}
            maximumDate={new Date()}
            textColor="#fff"
            themeVariant="dark"
            style={{ backgroundColor: '#1E1B37' }}
          />
          <View style={styles.modalBtnRow}>
            <TouchableOpacity
              onPress={() => setDateModalOpen(false)}
              style={[styles.bottomModalBtn, { backgroundColor: '#eee' }]}
            >
              <Text style={[styles.bottomModalBtnText, { color: '#000' }]}>{t('cancel')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setBirthDate(tempDate);
                setDateModalOpen(false);
              }}
              style={styles.bottomModalBtn}
            >
              <Text style={styles.bottomModalBtnText}>{t('ok')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  // Time Modal
  const renderTimeModal = () => (
    <Modal visible={timeModalOpen} transparent animationType="slide">
      <View style={styles.bottomModalOverlay}>
        <View style={styles.bottomModalContainer}>
          <Text style={styles.bottomModalTitle}>{t('birth_time')}</Text>
          <DateTimePicker
            value={tempTime}
            mode="time"
            locale={i18n.language}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_, selected) => {
              if (selected) setTempTime(selected);
            }}
            textColor="#fff"
            themeVariant="dark"
            style={{ backgroundColor: '#1E1B37' }}
          />
          <View style={styles.modalBtnRow}>
            <TouchableOpacity
              onPress={() => setTimeModalOpen(false)}
              style={[styles.bottomModalBtn, { backgroundColor: '#eee' }]}
            >
              <Text style={[styles.bottomModalBtnText, { color: '#000' }]}>{t('cancel')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setBirthTime(tempTime);
                setTimeModalOpen(false);
              }}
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
    <ImageBackground source={backgroundImage} style={styles.background}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={80}
      >
        <ScrollView
          contentContainerStyle={styles.overlay}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Dil Seçici */}
          <View style={styles.languageContainer}>
            <TouchableOpacity onPress={() => setLangOpen(!langOpen)} style={styles.selector}>
              <Text style={styles.selectorText}>🌐 {t('select_lang')}</Text>
            </TouchableOpacity>
            {langOpen && (
              <View style={styles.dropdown}>
                <TouchableOpacity onPress={() => handleSelect('tr')}>
                  <Text style={styles.option}>🇹🇷 {t('tr')}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleSelect('en')}>
                  <Text style={styles.option}>🇺🇸 {t('en')}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Başlık */}
          <Text style={styles.title}>{t('personal_info')}</Text>
          <View>
            <Text style={styles.label}>{t('fullname')}</Text>
            <TextInput
              ref={fullnameRef}
              style={styles.input}
              placeholder={t('fullname')}
              placeholderTextColor="#ccc"
              returnKeyType="next"
              blurOnSubmit={false}
              value={Fullname}
              onChangeText={setFullname}
              onSubmitEditing={() => Keyboard.dismiss()}
            />
            {errors.city && <Text style={{ color: 'red' }}>{errors.city[0]}</Text>}
          </View> 
          {/* Doğum Tarihi */}
          <Text style={styles.label}>{t('birth_date')}</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => {
              setTempDate(birthDate || new Date(2000, 0, 1));
              setDateModalOpen(true);
            }}
          >
            <Text style={styles.selectBoxText}>
             {birthDate ? birthDate.toLocaleDateString('tr-TR') : t('select')}
            </Text>
           
          </TouchableOpacity>
           {errors.birth_date && <Text style={{ color: 'red' }}>{errors.birth_date[0]}</Text>}
          {renderDateModal()}

           
          {/* Doğum Saati */}
          <Text style={styles.label}>{t('birth_time')}</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => {
              setTempTime(birthTime || new Date(0,0));
              setTimeModalOpen(true);
            }}
          >
            <Text style={styles.selectBoxText}>
              {birthTime
                ? birthTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : t('select')}
            </Text>
          </TouchableOpacity>
          {errors.birth_time && <Text style={{ color: 'red' }}>{errors.birth_time[0]}</Text>}
          {renderTimeModal()}

          <View>
            <Text style={styles.label}>{t('birthPlace')}</Text>
            <TextInput
              ref={birthPlaceRef}
              style={styles.input}
              placeholder={t('birthPlace')}
              placeholderTextColor="#ccc"
              returnKeyType="next"
              blurOnSubmit={false}
              value={birthPlace}
              onChangeText={setBirthPlace}
              onSubmitEditing={() => cityRef.current?.focus()} // ⬅️ Burada city'e geçiyoruz
            />
            {errors.birth_place && <Text style={{ color: 'red' }}>{errors.birth_place[0]}</Text>}
          </View>

          <View>
            <Text style={styles.label}>{t('city')}</Text>
            <TextInput
              ref={cityRef}
              style={styles.input}
              placeholder={t('city')}
              placeholderTextColor="#ccc"
              returnKeyType="next"
              blurOnSubmit={false}
              value={City}
              onChangeText={setCity}
              onSubmitEditing={() => Keyboard.dismiss()}
            />
            {errors.city && <Text style={{ color: 'red' }}>{errors.city[0]}</Text>}
          </View>

          {/* Burç */}
          <Text style={styles.label}>{t('zodiac_sign')}</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => openSelectModal('zodiac', zodiac)}
          >
            <Text style={styles.selectBoxText}>
              {zodiac ? t(zodiac) : t('select')}
            </Text>
          </TouchableOpacity>
          {errors.horoscope && <Text style={{ color: 'red' }}>{errors.horoscope[0]}</Text>}

          {/* Gender */}
          <Text style={styles.label}>{t('gender')}</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => openSelectModal('gender', gender)}
          >
            <Text style={styles.selectBoxText}>
              {gender ? t(gender) : t('select')}
            </Text>
          </TouchableOpacity>
          {errors.gender && <Text style={{ color: 'red' }}>{errors.gender[0]}</Text>}

          {/* Relationship Status */}
          <Text style={styles.label}>{t('relationship_status')}</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => openSelectModal('relationship', relationship)}
          >
            <Text style={styles.selectBoxText}>
              {relationship ? t(relationship) : t('select')}
            </Text>
          </TouchableOpacity>
           {errors.relationship && <Text style={{ color: 'red' }}>{errors.relationship[0]}</Text>}

          {/* Profession */}
          <Text style={styles.label}>{t('profession')}</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => openSelectModal('profession', profession)}
          >
            <Text style={styles.selectBoxText}>
              {profession ? t(profession) : t('select')}
            </Text>
          </TouchableOpacity>
          {errors.job && <Text style={{ color: 'red' }}>{errors.job[0]}</Text>}

          <View style={{ height: 40 }} />

          <TouchableOpacity style={styles.loginButton} onPress={handleSave}>
            <Text style={styles.loginText}>{t('save_continue')}</Text>
          </TouchableOpacity>

          
        </ScrollView>
        {renderSelectModal()}
        {renderDateModal()}
        {renderTimeModal()}
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  input: {
    backgroundColor: '#ffffff22',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    color :'#fff'
  },
  overlay: {
    paddingHorizontal: 30,
    paddingTop: 40,    // <<--- BAŞLIK YUKARIYA ALINDI
    paddingBottom: 50,
  },
  languageContainer: {
    marginBottom: 10, // Absolute DEĞİL, scroll ile kayar
    alignSelf: 'flex-end',
  },
  selector: {
    backgroundColor: '#ffffff33',
    padding: 10,
    borderRadius: 10,
  },
  selectorText: {
    color: '#fff',
    fontWeight: '600',
  },
  dropdown: {
    backgroundColor: '#222',
    marginTop: 6,
    borderRadius: 10,
    padding: 10,
    alignSelf: 'flex-end',
  },
  option: {
    color: '#fff',
    paddingVertical: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 6,
    marginTop: 12,
  },
  selectBox: {
    backgroundColor: '#ffffff22',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  selectBoxText: {
    color: '#fff',
  },
  loginButton: {
    backgroundColor: '#C084FC',
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  loginText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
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
