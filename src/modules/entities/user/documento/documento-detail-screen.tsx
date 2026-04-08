import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router'; // Hooks do Expo Router
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import DuoTextRow from '@/shared/components/duo-text-row/duo-text-row';
import RoundedButton from '@/shared/components/rounded-button/rounded-button';
import DocumentoDeleteModal from './documento-delete-modal';
import styles from './documento-styles';
import { documentoRequest } from './documento.reducer'; // Action do seu Slice

export default function DocumentoDetailScreen() {
  const { personalId: personalId, documentoId: routeEntityId } = useLocalSearchParams();
  
  const router = useRouter();
  const dispatch = useDispatch();

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Seletores do Redux Toolkit
  const { documento, fetchingOne, errorOne } = useSelector((state: any) => state.documentos);

  const entityId = documento?.id ?? null;
  // Verifica se o que está no Redux é o que a rota pediu (evita dados "fantasmas")
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  // Efeito ao focar na tela
  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        console.log('routeEntityId pass');
        router.replace({
            pathname: '/(drawer)/(personal-data)/[personalId]/documento',
            params: { personalId: personalId }
          }); // Volta para a listagem se não houver ID
      } else {
        setDeleteModalVisible(false);
        dispatch(documentoRequest(routeEntityId));
      }
    }, [routeEntityId, dispatch])
  );

  // Estados de Erro e Loading
  if (!entityId && !fetchingOne && errorOne) {
    return (
      <View style={styles.loading}>
        <Text>Something went wrong fetching the Documento.</Text>
      </View>
    );
  }

  if (!entityId || fetchingOne || !correctEntityLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.paddedScrollView} testID="documentoDetailScrollView">
      <DuoTextRow label='Id' value={documento.id}/>
      <DuoTextRow label='Descricao' value={documento.descricao}/>
      <DuoTextRow label='Tipo Documento' value={String(documento.tipoDocumento?.codigo ?? '')}/>

      <View style={styles.entityButtons}>
        <RoundedButton
          text="Foto documento"
          onPress={() => router.push({
            pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]/fotoDocumento',
            params: { personalId: personalId, documentoId: routeEntityId }
          })}
          accessibilityLabel={'Documento Edit Button'}
          testID="documentoEditButton"
        />
        <RoundedButton
          text="Edit"
          onPress={() => router.push({
            pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]/edit',
            params: { personalId: personalId, documentoId: routeEntityId }
          })}
          accessibilityLabel={'Documento Edit Button'}
          testID="documentoEditButton"
        />
        <RoundedButton
          text="Delete"
          onPress={() => setDeleteModalVisible(true)}
          accessibilityLabel={'Documento Delete Button'}
          testID="documentoDeleteButton"
        />
        {deleteModalVisible && (
          <DocumentoDeleteModal
            visible={deleteModalVisible}
            setVisible={setDeleteModalVisible}
            entity={documento}
            testID="documentoDeleteModal"
          />
        )}
      </View>
    </ScrollView>
  );
}
