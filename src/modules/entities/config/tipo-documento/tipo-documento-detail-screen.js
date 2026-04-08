import { useFocusEffect } from '@react-navigation/native';
import React, { useState, useCallback } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
// 1. Importar hooks do react-redux
import { useDispatch, useSelector } from 'react-redux';

import RoundedButton from '@/shared/components/rounded-button/rounded-button';
import TipoDocumentoDeleteModal from './tipo-documento-delete-modal';
import styles from './tipo-documento-styles';
// 2. Importar as actions diretamente do slice/reducer
import { tipoDocumentoRequest } from './tipo-documento.reducer';

function TipoDocumentoDetailScreen({ route, navigation }) {
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const dispatch = useDispatch();

  // 3. Substituir mapStateToProps pelo useSelector
  const { 
    tipoDocumento, 
    fetchingOne: fetching, 
    errorOne: error 
  } = useSelector(state => state.tipoDocumentos);

  const entityId = tipoDocumento?.id ?? null;
  const routeEntityId = route.params?.entityId ?? null;
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        navigation.navigate('TipoDocumento');
      } else {
        setDeleteModalVisible(false);
        // 4. Usar dispatch diretamente
        dispatch(tipoDocumentoRequest(routeEntityId));
      }
    }, [routeEntityId, dispatch, navigation]),
  );

  if (!entityId && !fetching && error) {
    return (
      <View style={styles.loading}>
        <Text>Something went wrong fetching the TipoDocumento.</Text>
      </View>
    );
  }

  if (!entityId || fetching || !correctEntityLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.paddedScrollView} testID="tipoDocumentoDetailScrollView">
      <Text style={styles.label}>Id:</Text>
      <Text>{tipoDocumento.id}</Text>
      
      <Text style={styles.label}>Codigo:</Text>
      <Text testID="codigo">{tipoDocumento.codigo}</Text>
      
      <Text style={styles.label}>Nome:</Text>
      <Text testID="nome">{tipoDocumento.nome}</Text>
      
      <Text style={styles.label}>Descricao:</Text>
      <Text testID="descricao">{tipoDocumento.descricao}</Text>

      
        <RoundedButton
          text="Edit"
          onPress={() => navigation.navigate('TipoDocumentoEdit', { entityId })}
          accessibilityLabel={'TipoDocumento Edit Button'}
          testID="tipoDocumentoEditButton"
        />
        <RoundedButton
          text="Delete"
          onPress={() => setDeleteModalVisible(true)}
          accessibilityLabel={'TipoDocumento Delete Button'}
          testID="tipoDocumentoDeleteButton"
        />
        {deleteModalVisible && (
          
        )}
      </View>
    </ScrollView>
  );
}

// 5. Exportar o componente puro
export default TipoDocumentoDetailScreen;
