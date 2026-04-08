import React, { useState, useCallback } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';

import RoundedButton from '../../../../shared/components/rounded-button/rounded-button';
import ReligiaoDeleteModal from './religiao-delete-modal';
import styles from './religiao-styles';
import { ReligiaoActions } from './religiao.reducer';

function ReligiaoDetailScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  
  // No Expo Router, 'id' é extraído do nome do arquivo [id].js
  const { id: routeEntityId } = useLocalSearchParams();
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Seletores do Redux Toolkit (Ajustado para o nome da chave na store)
  const { 
    religiao, 
    fetchingOne: fetching, 
    errorOne: error 
  } = useSelector((state) => state.religiao);

  const entityId = religiao?.id ?? null;
  // Valida se o ID carregado no Redux condiz com o ID da rota atual
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        router.replace('/entities/religiao');
      } else {
        setDeleteModalVisible(false);
        // RTK: O parâmetro vai dentro do objeto de payload
        dispatch(ReligiaoActions.religiaoRequest({ religiaoId: routeEntityId }));
      }
    }, [routeEntityId, dispatch])
  );

  if (!entityId && !fetching && error) {
    return (
      <View style={styles.loading}>
        <Text>Something went wrong fetching the Religiao.</Text>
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
    <ScrollView style={styles.container} contentContainerStyle={styles.paddedScrollView} testID="religiaoDetailScrollView">
      <Text style={styles.label}>Id:</Text>
      <Text>{religiao.id}</Text>
      
      <Text style={styles.label}>Codigo:</Text>
      <Text testID="codigo">{religiao.codigo}</Text>
      
      <Text style={styles.label}>Descricao:</Text>
      <Text testID="descricao">{religiao.descricao}</Text>

      
        <RoundedButton
          text="Edit"
          onPress={() => router.push({
            pathname: '/entities/religiao/edit',
            params: { id: entityId }
          })}
          testID="religiaoEditButton"
        />
        <RoundedButton
          text="Delete"
          onPress={() => setDeleteModalVisible(true)}
          testID="religiaoDeleteButton"
        />
      </View>

      {deleteModalVisible && (
        
      )}
    </ScrollView>
  );
}

export default ReligiaoDetailScreen;
