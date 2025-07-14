import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { updateGold } from '../helpers/updateGold';

const GoldModal = ({ isVisible, onClose, onWatchAd }) => {
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      style={styles.modal}
      backdropOpacity={0.6}
    >
      <View style={styles.container}>
        <Text style={styles.title}>🎁 Altın Kazan</Text>
        <Text style={styles.description}>Reklam izleyerek 1 altın kazanabilirsin!</Text>

        <TouchableOpacity style={styles.button} onPress={function(){
          updateGold();
        }}>
          <Text style={styles.buttonText}>Reklam İzle Altın Kazan</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onClose}>
          <Text style={styles.closeText}>Kapat</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default GoldModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  

  container: {
    backgroundColor: '#181834',
    padding: 24,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    justifyContent:'center',
    height: '30%',
  },
  title: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#f0c14b',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 12,
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  closeText: {
    color: '#ccc',
    fontSize: 14,
    marginTop: 8,
  },
});
