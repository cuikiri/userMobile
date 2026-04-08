import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import DuoTextRow from '@/shared/components/duo-text-row/duo-text-row';
import RoundedButton from '@/shared/components/rounded-button/rounded-button';
import EnderecoDeleteModal from './endereco-delete-modal';
// Importe a action do seu slice de Redux Toolkit
import styles from './endereco-styles';
import { enderecoRequest } from './endereco.reducer';

export default function EnderecoDetailScreen() {
  const { personalId: personalId, enderecoId: routeEntityId } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Seletores do Redux Toolkit tipados
  const { endereco, fetchingOne, errorOne } = useSelector(
    (state: any) => state.enderecos
  );

  const entityId = endereco?.id ?? null;
  // Verifica se o ID carregado no Redux é o mesmo da rota para evitar flash de dados antigos
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        router.push({
            pathname: '/(drawer)/(personal-data)/[personalId]/endereco',
            params: { personalId: personalId }
          });
      } else {
        setDeleteModalVisible(false);
        // No RTK, enviamos como objeto de payload
        dispatch(enderecoRequest({ enderecoId: routeEntityId }));
      }
    }, [routeEntityId, dispatch])
  );

  if (!entityId && !fetchingOne && errorOne) {
    return (
      <View style={styles.loading}>
        <Text>Something went wrong fetching the Endereco.</Text>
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
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.paddedScrollView} 
      testID="enderecoDetailScrollView"
    >
      {/* Configura o Header dinamicamente */}
      <DuoTextRow label='Id' value={endereco.id}/>
      <DuoTextRow label='Logradouro' value={endereco.logradouro}/>
      <DuoTextRow label='Número' value={endereco.numero}/>
      <DuoTextRow label='Complemento' value={endereco.complemento1}/>
      <DuoTextRow label='Bairro' value={endereco.bairro}/>
      <DuoTextRow label='Cep' value={endereco.cep}/>
      <DuoTextRow label='Localidade' value={endereco.localidade}/>
      <DuoTextRow label='UF' value={endereco.uf}/>

      <View style={styles.entityButtons}>
        <RoundedButton
          text="Edit"
          onPress={() => router.push({ 
            pathname: '/(drawer)/(personal-data)/[personalId]/endereco/[enderecoId]/edit',
            params: { personalId: personalId, enderecoId: routeEntityId }
          })}
          testID="enderecoEditButton"
        />
        <RoundedButton
          text="Delete"
          onPress={() => setDeleteModalVisible(true)}
          testID="enderecoDeleteButton"
        />
        
        {deleteModalVisible && (
          <EnderecoDeleteModal
            visible={deleteModalVisible}
            setVisible={setDeleteModalVisible}
            entity={endereco}
            testID="enderecoDeleteModal"
          />
        )}
      </View>
    </ScrollView>
  );
}
