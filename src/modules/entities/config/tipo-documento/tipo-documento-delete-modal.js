import { Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

// Supondo que você renomeou suas actions no slice do RTK
import styles from './tipo-documento-styles';
import { deleteTipoDocumentoRequest } from './tipo-documento.reducer';

function TipoDocumentoDeleteModal(props) {
  const { visible, setVisible, entity, navigation, testID } = props;
  const dispatch = useDispatch();

  // Acessando o estado do Redux de forma moderna
  const { deleting, errorDeleting } = useSelector(state => state.tipoDocumentos);

  const deleteEntity = () => {
    // Dispara a action usando dispatch
    dispatch(deleteTipoDocumentoRequest(entity.id));
    
    // Navegação
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('TipoDocumento');
    }
    
    // Fecha o modal após a ação
    setVisible(false);
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>
              Delete TipoDocumento {entity?.id}?
            </Text>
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
              disabled={deleting} // Evita cliques duplos durante o delete
            >
              <Text style={styles.textStyle}>
                {deleting ? 'Deleting...' : 'Delete'}
              </Text>
            </TouchableHighlight>
          </View>
          
          {errorDeleting && (
            <Text style={{ color: 'red', marginTop: 10 }}>Error deleting entity.</Text>
          )}
        </View>
      </View>
    </Modal>
  );
}

export default TipoDocumentoDeleteModal;
