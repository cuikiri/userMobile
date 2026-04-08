import { useRouter } from 'expo-router'; // Hook de navegação do Expo Router
import { Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch } from 'react-redux';

// Importe a action do seu slice de Redux Toolkit
import styles from './documento-styles';
import { documentoDeleteRequest } from './documento.reducer';

export default function DocumentoDeleteModal(props) {
  const { visible, setVisible, entity, testID } = props;
  
  const dispatch = useDispatch();
  const router = useRouter();

  const deleteEntity = () => {
    // 1. Dispara a ação de deleção no Redux
    dispatch(documentoDeleteRequest(entity.id));
    
    // 2. Fecha o modal
    setVisible(false);

    // 3. Lógica de navegação do Expo Router
    if (router.canGoBack()) {
      router.back();
    } else {
      // Certifique-se de que este caminho corresponde ao seu arquivo em app/documento/index.js
      router.replace('/documento'); 
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>Delete Documento {entity?.id}?</Text>
          </View>
          
          <View style={[styles.flexRow]}>
            <TouchableHighlight
              style={[styles.openButton, styles.cancelButton]}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.textStyle}>Cancel</Text>
            </TouchableHighlight>

            <TouchableHighlight 
              style={[styles.openButton, styles.submitButton]} 
              onPress={deleteEntity} 
              testID="deleteButton"
            >
              <Text style={styles.textStyle}>Delete</Text>
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
}
