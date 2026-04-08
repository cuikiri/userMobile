import React, { useState, useCallback } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';

import RoundedButton from '@/shared/components/rounded-button/rounded-button';
import EstadoCivilDeleteModal from './estado-civil-delete-modal';
import styles from './estado-civil-styles';
import { EstadoCivilActions } from './estado-civil.reducer';

function EstadoCivilDetailScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  
  // No Expo Router, 'id' vem da URL dinâmica [id].js
  const { id: routeEntityId } = useLocalSearchParams();
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Seletores do Redux Toolkit
  const { 
    estadoCivil, 
    fetchingOne: fetching, 
    errorOne: error 
  } = useSelector((state) => state.estadoCivil);

  const entityId = estadoCivil?.id ?? null;
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        router.replace('/entities/estado-civil');
      } else {
        setDeleteModalVisible(false);
        // RTK: Passamos o ID dentro do objeto de payload
        dispatch(EstadoCivilActions.estadoCivilRequest({ estadoCivilId: routeEntityId }));
      }
    }, [routeEntityId, dispatch])
  );

  if (!entityId && !fetching && error) {
    return (
      <View style={styles.loading}>
        <Text>Something went wrong fetching the EstadoCivil.</Text>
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
    <ScrollView style={styles.container} contentContainerStyle={styles.paddedScrollView} testID="estadoCivilDetailScrollView">
      <Text style={styles.label}>Id:</Text>
      <Text>{estadoCivil.id}</Text>
      
      <Text style={styles.label}>Codigo:</Text>
      <Text testID="codigo">{estadoCivil.codigo}</Text>
      
      <Text style={styles.label}>Descricao:</Text>
      <Text testID="descricao">{estadoCivil.descricao}</Text>

      
        <RoundedButton
          text="Edit"
          onPress={() => router.push({
            pathname: '/entities/estado-civil/edit',
            params: { id: entityId }
          })}
          testID="estadoCivilEditButton"
        />
        <RoundedButton
          text="Delete"
          onPress={() => setDeleteModalVisible(true)}
          testID="estadoCivilDeleteButton"
        />
      </View>

      {deleteModalVisible && (
        
      )}
    </ScrollView>
  );
}

export default EstadoCivilDetailScreen;
