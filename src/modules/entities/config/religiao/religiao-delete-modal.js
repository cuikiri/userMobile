import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import styles from './religiao-styles';
import { ReligiaoActions } from './religiao.reducer';

function ReligiaoDeleteModal({ visible, setVisible, entity, testID }) {
  const dispatch = useDispatch();
  const router = useRouter();

  // Seletores do Redux Toolkit
  const { deleting, updateSuccess, errorDeleting } = useSelector((state) => state.religiao);

  // Fecha o modal e navega após a exclusão com sucesso
  useEffect(() => {
    if (updateSuccess && !deleting) {
      setVisible(false);
      // No Expo Router, redirecionamos para a lista
      router.replace('/entities/religiao');
    }
  }, [updateSuccess, deleting, setVisible, router]);

  const confirmDelete = () => {
    // RTK: O ID vai dentro do objeto de payload conforme definido na Saga
    dispatch(ReligiaoActions.religiaoDeleteRequest({ religiaoId: entity.id }));
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>Excluir Religião {entity.id}?</Text>
          </View>

          {!!errorDeleting && (
            <Text style={styles.errorText}>Erro ao excluir registro.</Text>
          )}

          <View style={[styles.flexRow]}>
            <TouchableHighlight
              style={[styles.openButton, styles.cancelButton]}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.textStyle}>Cancelar</Text>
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
                <Text style={styles.textStyle}>Excluir</Text>
              )}
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default ReligiaoDeleteModal;
