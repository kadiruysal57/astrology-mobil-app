import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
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
const tarotBackImage = require('../assets/images/tarot-bg.png');

const CARD_WIDTH = 80;
const CARD_HEIGHT = 130;

const TarotDragScreen = () => {
  const { t } = useTranslation();
  
  const [selectedCards, setSelectedCards] = useState({ past: null, present: null, future: null });
  const [deck, setDeck] = useState(
    Array.from({ length: 72 }, (_, i) => ({
      id: `${i + 1}-${Date.now()}-${Math.random()}`, // eşsiz id
      image: tarotBackImage,
    }))
  );
  const [selectionOrder, setSelectionOrder] = useState(['past', 'present', 'future']);

  const handleCardPress = (card) => {
    const alreadySelected = Object.values(selectedCards).some(c => c?.id === card.id);
    if (alreadySelected) return;

    const nextKey = selectionOrder.find((key) => !selectedCards[key]);
    if (nextKey) {
      setSelectedCards((prev) => ({ ...prev, [nextKey]: card }));
    }
  };

  const handleSlotPress = (key) => {
    if (selectedCards[key]) {
      const removedCard = selectedCards[key];
      setDeck((prev) => [...prev, removedCard]);
      setSelectedCards((prev) => ({ ...prev, [key]: null }));
    }
  };

  const renderSlot = (label, key) => (
    <TouchableOpacity onPress={() => handleSlotPress(key)} style={styles.slot}>
      {selectedCards[key] ? (
        <Image source={selectedCards[key].image} style={styles.cardLarge} />
      ) : (
        <View style={styles.cardLargeEmpty} />
      )}
      <Text style={styles.slotLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <CustomHeader title="FAL-AI" />

      <View style={styles.content}>
        <View style={styles.slotContainer}>
          {renderSlot(t('past'), 'past')}
          {renderSlot(t('present'), 'present')}
          {renderSlot(t('future'), 'future')}
        </View>

        <Text style={styles.instruction}>{t('select_to_card')}</Text>

        <ScrollView horizontal contentContainerStyle={styles.deckContainer}>
          {deck.map((card) => {
            const isSelected = Object.values(selectedCards).some((c) => c?.id === card.id);
            return (
              <TouchableOpacity
                key={card.id}
                onPress={() => handleCardPress(card)}
                style={[styles.deckCardWrapper, isSelected && styles.selectedCardWrapper]}
              >
                <Image source={card.image} style={styles.deckCard} />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        <View style={styles.ButtonContainer}>
          <TouchableOpacity
                style={styles.captureButton}
                onPress={() => {
                  console.log('Yüklenen görseller:', images);
                }}
              >
              <Text style={styles.captureText}>{t('tarot_send')}</Text>
            </TouchableOpacity>
        </View>
      </View>
      
      <FooterMenu activeTab="home" />
    </ImageBackground>
  );
};

export default TarotDragScreen;

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#181834' },
  content: { flex: 1, paddingBottom: 90 },
  slotContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 30,
    marginBottom: 20,
  },
  slot: { alignItems: 'center' },
  slotLabel: { color: '#fff', fontSize: 14, marginTop: 8 },
  cardLargeEmpty: {
    width: CARD_WIDTH + 10,
    height: CARD_HEIGHT + 10,
    backgroundColor: '#333',
    borderRadius: 12,
  },
  cardLarge: {
    width: CARD_WIDTH ,
    height: CARD_HEIGHT + 10,
    borderRadius: 12,
  },
  instruction: {
    textAlign: 'center',
    color: '#ccc',
    marginVertical: 10,
  },
  deckContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  deckCardWrapper: {
    marginLeft: -35,
    marginRight: 10,
  },
  selectedCardWrapper: {
    transform: [{ translateY: -10 }],
  },
  deckCard: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 10,
    
  },
  captureButton: {
    backgroundColor: '#FFD366',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    verticalAlign: 'top',
    marginBottom: 50,
  },
  ButtonContainer: {
    padding: 20,
  },
});
