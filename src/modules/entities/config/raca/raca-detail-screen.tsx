import React, { useState, useCallback } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';

import RoundedButton from '@/shared/components/rounded-button/rounded-button';
import RacaDeleteModal from './raca-delete-modal';
import styles from './raca-styles';
import { RacaActions } from './raca.reducer';

function RacaDetailScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  
  // No Expo Router, 'id' é extraído do nome do arquivo [id].js
  const { id: routeEntityId } = useLocalSearchParams();
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Seletores do Redux Toolkit
  const { 
    raca, 
    fetchingOne: fetching, 
    errorOne: error 
  } = useSelector((state) => state.raca);

  const entityId = raca?.id ?? null;
  // Valida se o ID carregado no Redux condiz com o ID da rota atual
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        router.replace('/entities/raca');
      } else {
        setDeleteModalVisible(false);
        // RTK: O parâmetro vai dentro do objeto de payload
        dispatch(RacaActions.racaRequest({ racaId: routeEntityId }));
      }
    }, [routeEntityId, dispatch])
  );

  if (!entityId && !fetching && error) {
    return (
      <View style={styles.loading}>
        <Text>Something went wrong fetching the Raca.</Text>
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
    <ScrollView style={styles.container} contentContainerStyle={styles.paddedScrollView} testID="racaDetailScrollView">
      <Text style={styles.label}>Id:</Text>
      <Text>{raca.id}</Text>
      
      <Text style={styles.label}>Codigo:</Text>
      <Text testID="codigo">{raca.codigo}</Text>
      
      <Text style={styles.label}>Descricao:</Text>
      <Text testID="descricao">{raca.descricao}</Text>

      
        <RoundedButton
          text="Edit"
          onPress={() => router.push({
            pathname: '/entities/raca/edit',
            params: { id: entityId }
          })}
          testID="racaEditButton"
        />
        <RoundedButton
          text="Delete"
          onPress={() => setDeleteModalVisible(true)}
          testID="racaDeleteButton"
        />
      </View>

      {deleteModalVisible && (
        
      )}
    </ScrollView>
  );
}

export default RacaDetailScreen;
