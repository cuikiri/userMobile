import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Modal, Text, TouchableHighlight, View } from 'react-native';
import { useDispatch } from 'react-redux';

// Importe a action do seu slice de Redux Toolkit
import styles from './foto-documento-styles';
import { fotoDocumentoDeleteRequest } from './foto-documento.reducer';

interface FotoDocumentoDeleteModalProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  entity: { id: number }; // Ou sua interface FotoDocumento
  testID?: string;
}

export default function FotoDocumentoDeleteModal({ 
  visible, 
  setVisible, 
  entity, 
  testID 
}: FotoDocumentoDeleteModalProps) {
  
  const dispatch = useDispatch();
  const router = useRouter();
  const { personalId: personalId, documentoId: documentoId } = useLocalSearchParams();

  const deleteEntity = () => {
    // 1. Dispara a ação de deleção enviando o ID no payload (objeto)
    dispatch(fotoDocumentoDeleteRequest({ fotoDocumentoId: entity.id }));
    
    // 2. Fecha o modal
    setVisible(false);

    // 3. Lógica de navegação do Expo Router
    if (router.canGoBack()) {
      router.back();
    } else {
      // Ajuste o caminho conforme sua estrutura de pastas em app/
      router.replace({
        pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]/fotoDocumento',
        params: { personalId: personalId, documentoId: documentoId }
      }); 
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible}>
      <View testID={testID} style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={[styles.flex, styles.flexRow]}>
            <Text style={styles.modalText}>Delete FotoDocumento {entity?.id}?</Text>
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
