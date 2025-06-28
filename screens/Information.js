import DateTimePicker from '@react-native-community/datetimepicker';
import i18n from 'i18next';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ImageBackground,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const backgroundImage = require('../assets/images/bg-screen-1.png');

const zodiacOptions = [
  { label: 'aries', value: 'aries' },
  { label: 'taurus', value: 'taurus' },
  { label: 'gemini', value: 'gemini' },
  { label: 'cancer', value: 'cancer' },
  { label: 'leo', value: 'leo' },
  { label: 'virgo', value: 'virgo' },
  { label: 'libra', value: 'libra' },
  { label: 'scorpio', value: 'scorpio' },
  { label: 'sagittarius', value: 'sagittarius' },
  { label: 'capricorn', value: 'capricorn' },
  { label: 'aquarius', value: 'aquarius' },
  { label: 'pisces', value: 'pisces' },
];

const genderOptions = [
  { label: 'male', value: 'male' },
  { label: 'female', value: 'female' },
  { label: 'lgbtq', value: 'lgbtq' },
];

const relationshipOptions = [
  { label: 'no_relationship', value: 'no_relationship' },
  { label: 'platonic', value: 'platonic' },
  { label: 'complicated', value: 'complicated' },
  { label: 'flirting', value: 'flirting' },
  { label: 'in_relationship', value: 'in_relationship' },
  { label: 'recent_breakup', value: 'recent_breakup' },
  { label: 'engaged', value: 'engaged' },
  { label: 'married', value: 'married' },
  { label: 'divorced', value: 'divorced' },
  { label: 'widowed', value: 'widowed' },
  { label: 'living_apart', value: 'living_apart' },
];

const professionOptions = [
  { label: 'housewife', value: 'housewife' },
  { label: 'unemployed', value: 'unemployed' },
  { label: 'job_seeking', value: 'job_seeking' },
  { label: 'student', value: 'student' },
  { label: 'academic', value: 'academic' },
  { label: 'self_employed', value: 'self_employed' },
  { label: 'public_sector', value: 'public_sector' },
  { label: 'private_sector', value: 'private_sector' },
  { label: 'retired', value: 'retired' },
];

export default function Information({ navigation }) {
  const { t } = useTranslation();

  // Main values
  const [gender, setGender] = useState('');
  const [relationship, setRelationship] = useState('');
  const [profession, setProfession] = useState('');
  const [zodiac, setZodiac] = useState('');
  const [birthDate, setBirthDate] = useState(null);
  const [birthTime, setBirthTime] = useState(null);

  // Modal controllers
  const [langOpen, setLangOpen] = useState(false);

  // Select Modal Controllers
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(''); // 'zodiac', 'gender', 'relationship', 'profession'
  const [tempValue, setTempValue] = useState('');
  
  // Date/Time picker modals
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

  // Modal içeriği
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
              {birthDate ? birthDate.toLocaleDateString() : t('select')}
            </Text>
          </TouchableOpacity>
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
          {renderTimeModal()}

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

          <View style={{ height: 40 }} />

          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('Main')}>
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
