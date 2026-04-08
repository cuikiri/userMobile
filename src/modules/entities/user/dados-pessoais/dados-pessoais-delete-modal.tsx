import { useRouter } from 'expo-router'; // Substitui o navigation do props
import { Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch } from 'react-redux';

import styles from './dados-pessoais-styles';
import { dadosPessoaisDeleteRequest } from './dados-pessoais.reducer';

const DadosPessoaisDeleteModal = (props: any) => {
  const { visible, setVisible, entity, testID } = props;
  
  const router = useRouter(); // Hook de navegação do Expo Router
  const dispatch = useDispatch(); // Hook para disparar ações do Redux

  const deleteEntity = () => {
    // Dispara a deleção via Redux
    dispatch(dadosPessoaisDeleteRequest(entity.id));
    
    // Fecha o modal antes de navegar
    setVisible(false);

    // Navegação no Expo Router
    if (router.canGoBack()) {
      router.back();
    } else {
      // Substitua pelo caminho correto da sua pasta app/
      router.push('/dados-pessoais'); 
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>Delete DadosPessoais {entity?.id}?</Text>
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
};

export default DadosPessoaisDeleteModal;
