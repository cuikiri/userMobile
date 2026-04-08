import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch } from 'react-redux';

// Importe a action do seu slice de Redux Toolkit
import styles from './endereco-styles';
import { enderecoDeleteRequest } from './endereco.reducer';

interface EnderecoDeleteModalProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  entity: { id: number }; // Ou sua interface Endereco
  testID?: string;
}

export default function EnderecoDeleteModal({ 
  visible, 
  setVisible, 
  entity, 
  testID 
}: EnderecoDeleteModalProps) {
  
  const dispatch = useDispatch();
  const router = useRouter();
  const { personalId: personalId } = useLocalSearchParams();

  const deleteEntity = () => {
    // 1. Dispara a ação de deleção via Redux Toolkit
    // Note que passamos o payload como objeto conforme definido no seu Slice
    dispatch(enderecoDeleteRequest({ enderecoId: entity.id }));
    
    // 2. Fecha o modal
    setVisible(false);

    // 3. Lógica de navegação do Expo Router
    if (router.canGoBack()) {
      router.back();
    } else {
      // Ajuste o caminho conforme sua estrutura em app/
      router.push({ 
        pathname: '/(drawer)/(personal-data)/[personalId]/endereco/[enderecoId]', 
        params: { personalId: personalId, enderecoId: entity.id }
      }) 
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>Deseja excluir o endereço {entity?.id}?</Text>
          </View>
          
          <View style={[styles.flexRow]}>
            <TouchableHighlight
              style={[styles.openButton, styles.cancelButton]}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.textStyle}>Cancelar</Text>
            </TouchableHighlight>

            <TouchableHighlight 
              style={[styles.openButton, styles.submitButton]} 
              onPress={deleteEntity} 
              testID="deleteButton"
            >
              <Text style={styles.textStyle}>Excluir</Text>
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
}
