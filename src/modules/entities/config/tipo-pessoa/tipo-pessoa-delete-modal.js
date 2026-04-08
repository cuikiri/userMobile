import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import styles from './tipo-pessoa-styles';
import { TipoPessoaActions } from './tipo-pessoa.reducer';

function TipoPessoaDeleteModal({ visible, setVisible, entity, testID }) {
  const dispatch = useDispatch();
  const router = useRouter();

  // Seletores do Redux Toolkit
  const { deleting, updateSuccess, errorDeleting } = useSelector(
    (state) => state.tipoPessoa
  );

  // Efeito para fechar o modal e navegar após a exclusão bem-sucedida
  useEffect(() => {
    if (updateSuccess && !deleting) {
      setVisible(false);
      // No Expo Router, redirecionamos para a listagem principal
      router.replace('/entities/tipo-pessoa');
    }
  }, [updateSuccess, deleting, setVisible, router]);

  const confirmDelete = () => {
    // RTK: Passamos o ID dentro do objeto de payload para a Saga
    dispatch(TipoPessoaActions.tipoPessoaDeleteRequest({ 
      tipoPessoaId: entity.id 
    }));
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>Excluir Tipo Pessoa {entity.id}?</Text>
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
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {deleting && <ActivityIndicator size="small" color="white" style={{ marginRight: 5 }} />}
                <Text style={styles.textStyle}>Excluir</Text>
              </View>
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default TipoPessoaDeleteModal;
