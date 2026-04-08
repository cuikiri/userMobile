import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import styles from './raca-styles';
import { RacaActions } from './raca.reducer';

function RacaDeleteModal({ visible, setVisible, entity, testID }) {
  const dispatch = useDispatch();
  const router = useRouter();

  // Seletores do Redux Toolkit
  const { deleting, updateSuccess, errorDeleting } = useSelector((state) => state.raca);

  // Efeito para fechar o modal e navegar após a exclusão com sucesso
  useEffect(() => {
    if (updateSuccess && !deleting) {
      setVisible(false);
      // No Expo Router, redirecionamos para a lista de Raças
      router.replace('/entities/raca');
    }
  }, [updateSuccess, deleting, setVisible, router]);

  const confirmDelete = () => {
    // RTK: Passamos o ID dentro do objeto de payload
    dispatch(RacaActions.racaDeleteRequest({ racaId: entity.id }));
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>Delete Raca {entity.id}?</Text>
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
              onPress={confirmDelete} 
              testID="deleteButton"
              disabled={deleting}
            >
              {deleting ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.textStyle}>Delete</Text>
              )}
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default RacaDeleteModal;
