import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
// 1. Hooks do Redux
import { useDispatch, useSelector } from 'react-redux';

import AlertMessage from '@/shared/components/alert-message/alert-message';
import styles from './tipo-documento-styles';
// 2. Importe a action diretamente
import { tipoDocumentoAllRequest } from './tipo-documento.reducer';

function TipoDocumentoScreen({ navigation }) {
  const dispatch = useDispatch();
  
  const [page, setPage] = useState(0);
  const [sort] = useState('id,asc');
  const [size] = useState(20);

  // 3. Selecionando o estado do RTK
  const { 
    tipoDocumentoList, 
    tipoDocumento, 
    fetchingAll: fetching, 
    links 
  } = useSelector(state => state.tipoDocumentos);

  // Função de busca adaptada para o dispatch do RTK
  const fetchTipoDocumentos = useCallback((newPage) => {
    dispatch(tipoDocumentoAllRequest({ page: newPage, sort, size }));
  }, [dispatch, sort, size]);

  // Reset e busca inicial ao focar na tela
  useFocusEffect(
    useCallback(() => {
      setPage(0);
      fetchTipoDocumentos(0);
    }, [tipoDocumento, fetchTipoDocumentos]) 
  );

  const handleLoadMore = () => {
    // Lógica de paginação JHipster/RTK
    if (fetching || !links || page >= links.next) {
      return;
    }
    const nextPage = page + 1;
    setPage(nextPage);
    fetchTipoDocumentos(nextPage);
  };

  const renderRow = ({ item }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('TipoDocumentoDetail', { entityId: item.id })}
    >
      <View style={styles.listRow}>
        <Text style={styles.whiteLabel}>ID: {item.id}</Text>
        <Text style={styles.whiteLabel}>{item.nome}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <AlertMessage title="No TipoDocumentos Found" show={!fetching} />
  );

  return (
    <View style={styles.container} testID="tipoDocumentoScreen">
      <FlatList
        contentContainerStyle={styles.listContent}
        data={tipoDocumentoList}
        renderItem={renderRow}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        initialNumToRender={20}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5} // Carrega quando chegar a 50% do fim
        ListEmptyComponent={renderEmpty}
      />
    </View>
  );
}

export default TipoDocumentoScreen;
