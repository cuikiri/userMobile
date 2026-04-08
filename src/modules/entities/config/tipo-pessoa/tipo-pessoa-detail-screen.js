import React, { useState, useCallback } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';

import RoundedButton from '@/shared/components/rounded-button/rounded-button';
import TipoPessoaDeleteModal from './tipo-pessoa-delete-modal';
import styles from './tipo-pessoa-styles';
import { TipoPessoaActions } from './tipo-pessoa.reducer';

function TipoPessoaDetailScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  
  // No Expo Router, o 'id' vem da rota dinâmica [id].js
  const { id: routeEntityId } = useLocalSearchParams();
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Seletores do RTK
  const { 
    tipoPessoa, 
    fetchingOne: fetching, 
    errorOne: error 
  } = useSelector((state) => state.tipoPessoa);

  const entityId = tipoPessoa?.id ?? null;
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        router.replace('/entities/tipo-pessoa');
      } else {
        setDeleteModalVisible(false);
        // Dispara a busca com o objeto de payload esperado pela Saga
        dispatch(TipoPessoaActions.tipoPessoaRequest({ tipoPessoaId: routeEntityId }));
      }
    }, [routeEntityId, dispatch])
  );

  if (!entityId && !fetching && error) {
    return (
      <View style={styles.loading}>
        <Text>Algo deu errado ao buscar o Tipo de Pessoa.</Text>
      </View>
    );
  }

  if (!entityId || fetching || !correctEntityLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.paddedScrollView} testID="tipoPessoaDetailScrollView">
      <Text style={styles.label}>Id:</Text>
      <Text>{tipoPessoa.id}</Text>
      
      <Text style={styles.label}>Código:</Text>
      <Text testID="codigo">{tipoPessoa.codigo}</Text>
      
      <Text style={styles.label}>Nome:</Text>
      <Text testID="nome">{tipoPessoa.nome}</Text>
      
      <Text style={styles.label}>Descrição:</Text>
      <Text testID="descricao">{tipoPessoa.descricao}</Text>

      
        <RoundedButton
          text="Editar"
          onPress={() => router.push({
            pathname: '/entities/tipo-pessoa/edit',
            params: { id: entityId }
          })}
          testID="tipoPessoaEditButton"
        />
        <RoundedButton
          text="Excluir"
          onPress={() => setDeleteModalVisible(true)}
          testID="tipoPessoaDeleteButton"
        />
      </View>

      {deleteModalVisible && (
        
      )}
    </ScrollView>
  );
}

export default TipoPessoaDetailScreen;
