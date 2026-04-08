import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import AlertMessage from '@/shared/components/alert-message/alert-message';
import styles from './estado-civil-styles';
import { EstadoCivilActions } from './estado-civil.reducer';

function EstadoCivilScreen() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [sort] = useState('id,asc');
  const [size] = useState(20);

  // Seletores RTK (Substitui o mapStateToProps)
  const { 
    estadoCivilList, 
    estadoCivil, 
    fetchingAll: fetching, 
    links 
  } = useSelector((state) => state.estadoCivil);

  // Função de busca adaptada para o payload do RTK
  const fetchEstadoCivils = useCallback(() => {
    dispatch(EstadoCivilActions.estadoCivilAllRequest({ 
      options: { page, sort, size } 
    }));
  }, [dispatch, page, sort, size]);

  // Efeito de foco para atualizar a lista automaticamente
  useFocusEffect(
    useCallback(() => {
      setPage(0);
      fetchEstadoCivils();
    }, [estadoCivil, fetchEstadoCivils])
  );

  const renderRow = ({ item }) => (
    <TouchableOpacity 
      onPress={() => router.push({
        pathname: '/entities/estado-civil/[id]',
        params: { id: item.id }
      })}
    >
      <View style={styles.listRow}>
        <Text style={styles.whiteLabel}>ID: {item.id}</Text>
      </View>
    </TouchableOpacity>
  );

  const handleLoadMore = () => {
    if (!links?.next || fetching || page >= links.next) {
      return;
    }
    setPage(page + 1);
    fetchEstadoCivils();
  };

  const renderEmpty = () => (
    <AlertMessage title="No EstadoCivils Found" show={!fetching} />
  );

  return (
    <View style={styles.container} testID="estadoCivilScreen">
      <FlatList
        contentContainerStyle={styles.listContent}
        data={estadoCivilList}
        renderItem={renderRow}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        initialNumToRender={20}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={renderEmpty}
        // Pull to refresh nativo
        refreshing={fetching}
        onRefresh={() => {
          setPage(0);
          fetchEstadoCivils();
        }}
      />
    </View>
  );
}

export default EstadoCivilScreen;
