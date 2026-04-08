import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import DuoTextRow from '@/shared/components/duo-text-row/duo-text-row';
import RoundedButton from '@/shared/components/rounded-button/rounded-button';
import FotoDocumentoDeleteModal from './foto-documento-delete-modal';
// Importe as ações do seu slice criado anteriormente
import styles from './foto-documento-styles';
import { fotoDocumentoRequest } from './foto-documento.reducer';

export default function FotoDocumentoDetailScreen() {
  const { personalId: personalId, documentoId: documentoId, fotoDocumentoId: routeEntityId } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Seletores do Redux Toolkit
  const { fotoDocumento, fetchingOne, errorOne } = useSelector((state: any) => state.fotoDocumentos);

  const entityId = fotoDocumento?.id ?? null;
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        router.replace('/foto-documento');
      } else {
        setDeleteModalVisible(false);
        dispatch(fotoDocumentoRequest({ fotoDocumentoId: routeEntityId }));
      }
    }, [routeEntityId, dispatch])
  );

  if (!entityId && !fetchingOne && errorOne) {
    return (
      <View style={styles.loading}>
        <Text>Something went wrong fetching the FotoDocumento.</Text>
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
    <ScrollView style={styles.container} contentContainerStyle={styles.paddedScrollView} testID="fotoDocumentoDetailScrollView">
      
      <DuoTextRow label='Id' value={fotoDocumento.id}/>
      <DuoTextRow label='Conteudo' value={fotoDocumento.conteudoContentType}/>
      
      {/* Renderização da Imagem Base64 */}
      {fotoDocumento.conteudo && (
        <Image
          testID="conteudo"
          style={styles.imageBlob}
          source={{ uri: `data:${fotoDocumento.conteudoContentType};base64,${fotoDocumento.conteudo}` }}
        />
      )}

      <View style={styles.entityButtons}>
        <RoundedButton
          text="Edit"
          onPress={() => router.push(
            { pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]/fotoDocumento/[fotoDocumentoId]/edit', 
              params: { personalId: personalId, documentoId: documentoId, fotoDocumentoId: fotoDocumento.id } })}
          testID="fotoDocumentoEditButton"
        />
        <RoundedButton
          text="Delete"
          onPress={() => setDeleteModalVisible(true)}
          testID="fotoDocumentoDeleteButton"
        />
        
        {deleteModalVisible && (
          <FotoDocumentoDeleteModal
            visible={deleteModalVisible}
            setVisible={setDeleteModalVisible}
            entity={fotoDocumento}
            testID="fotoDocumentoDeleteModal"
          />
        )}
      </View>
    </ScrollView>
  );
}
