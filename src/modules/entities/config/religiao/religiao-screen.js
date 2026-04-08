import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import AlertMessage from '@/shared/components/alert-message/alert-message';
import styles from './religiao-styles';
import { ReligiaoActions } from './religiao.reducer';

function ReligiaoScreen() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [sort] = useState('id,asc');
  const [size] = useState(20);

  // Seletores RTK (Substitui o mapStateToProps)
  const { 
    religiaoList, 
    religiao, 
    fetchingAll: fetching, 
    links 
  } = useSelector((state) => state.religiao);

  // Função de busca adaptada para o padrão de payload do RTK
  const fetchReligiaos = useCallback(() => {
    dispatch(ReligiaoActions.religiaoAllRequest({ 
      options: { page, sort, size } 
    }));
  }, [dispatch, page, sort, size]);

  // Efeito de foco para atualizar a lista automaticamente
  useFocusEffect(
    useCallback(() => {
      setPage(0);
      fetchReligiaos();
    }, [religiao, fetchReligiaos])
  );

  const renderRow = ({ item }) => (
    <TouchableOpacity 
      onPress={() => router.push({
        pathname: '/entities/religiao/[id]',
        params: { id: item.id }
      })}
    >
      <View style={styles.listRow}>
        <Text style={styles.whiteLabel}>ID: {item.id}</Text>
      </View>
    </TouchableOpacity>
  );

  const handleLoadMore = () => {
    // Lógica de paginação JHipster baseada nos links do header
    if (!links?.next || fetching || page >= links.next) {
      return;
    }
    setPage(page + 1);
    fetchReligiaos();
  };

  const renderEmpty = () => (
    <AlertMessage title="No Religiaos Found" show={!fetching} />
  );

  return (
    <View style={styles.container} testID="religiaoScreen">
      <FlatList
        contentContainerStyle={styles.listContent}
        data={religiaoList}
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
          fetchReligiaos();
        }}
      />
    </View>
  );
}

export default ReligiaoScreen;
