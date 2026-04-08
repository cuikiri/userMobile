import { useRouter } from 'expo-router'; // Padrão Expo Router
import { useEffect } from 'react';
import { Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import styles from './estado-civil-styles';
import { EstadoCivilActions } from './estado-civil.reducer';

function EstadoCivilDeleteModal({ visible, setVisible, entity, testID }) {
  const dispatch = useDispatch();
  const router = useRouter();

  // Seletores RTK
  const { deleting, updateSuccess, errorDeleting } = useSelector(
    (state) => state.estadoCivil
  );

  // Efeito para fechar o modal e navegar após a exclusão bem-sucedida
  useEffect(() => {
    if (updateSuccess && !deleting) {
      setVisible(false);
      // No Expo Router, voltamos para a lista de entidades
      router.replace('/entities/estado-civil');
    }
  }, [updateSuccess, deleting, setVisible, router]);

  const deleteEntity = () => {
    // RTK: Enviamos o ID dentro do objeto de payload
    dispatch(EstadoCivilActions.estadoCivilDeleteRequest({ 
      estadoCivilId: entity.id 
    }));
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>Delete EstadoCivil {entity.id}?</Text>
          </View>
          
          {!!errorDeleting && (
            <Text style={styles.errorText}>Erro ao excluir registro.</Text>
          )}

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
              disabled={deleting} // Evita múltiplos cliques
            >
              <Text style={styles.textStyle}>
                {deleting ? 'Deleting...' : 'Delete'}
              </Text>
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default EstadoCivilDeleteModal;
