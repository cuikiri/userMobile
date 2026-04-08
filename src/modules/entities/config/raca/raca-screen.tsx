import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import AlertMessage from '@/shared/components/alert-message/alert-message';
import styles from './raca-styles';
import { RacaActions } from './raca.reducer';

function RacaScreen() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [sort] = useState('id,asc');
  const [size] = useState(20);

  // Seletores RTK (Substitui o mapStateToProps)
  const { 
    racaList, 
    raca, 
    fetchingAll: fetching, 
    links 
  } = useSelector((state) => state.raca);

  // Função de busca adaptada para o padrão de payload do RTK
  const fetchRacas = useCallback(() => {
    dispatch(RacaActions.racaAllRequest({ 
      options: { page, sort, size } 
    }));
  }, [dispatch, page, sort, size]);

  // Efeito de foco para atualizar a lista automaticamente
  useFocusEffect(
    useCallback(() => {
      setPage(0);
      fetchRacas();
    }, [raca, fetchRacas])
  );

  const renderRow = ({ item }) => (
    <TouchableOpacity 
      onPress={() => router.push({
        pathname: '/entities/raca/[id]',
        params: { id: item.id }
      })}
    >
      <View style={styles.listRow}>
        <Text style={styles.whiteLabel}>ID: {item.id}</Text>
      </View>
    </TouchableOpacity>
  );

  const handleLoadMore = () => {
    // Lógica de paginação baseada nos links do header
    if (!links?.next || fetching || page >= links.next) {
      return;
    }
    setPage(page + 1);
    fetchRacas();
  };

  const renderEmpty = () => (
    <AlertMessage title="No Racas Found" show={!fetching} />
  );

  return (
    <View style={styles.container} testID="racaScreen">
      <FlatList
        contentContainerStyle={styles.listContent}
        data={racaList}
        renderItem={renderRow}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        initialNumToRender={20}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={renderEmpty}
        // Pull to refresh nativo (Melhoria de UX)
        refreshing={fetching}
        onRefresh={() => {
          setPage(0);
          fetchRacas();
        }}
      />
    </View>
  );
}

export default RacaScreen;
