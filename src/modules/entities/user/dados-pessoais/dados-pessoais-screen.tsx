import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux'; // Troca connect por hooks

import AlertMessage from '@/shared/components/alert-message/alert-message';
import styles from './dados-pessoais-styles';
// Importe as actions do seu novo Slice
import { DadosPessoaisActions } from './dados-pessoais.reducer';

function DadosPessoaisScreen() {
  const dispatch = useDispatch();
  const router = useRouter(); // Hook do Expo Router

  // Estados locais para paginação
  const [page, setPage] = useState(0);
  const [sort] = useState('id,asc');
  const [size] = useState(20);

  // Seletores RTK: Pega o estado global
  const { 
    dadosPessoaisList, 
    dadosPessoais, 
    fetchingAll: fetching, 
    links 
  } = useSelector((state: any) => state.dadosPessoais);

  // Função de busca adaptada para o payload do RTK
  const fetchDadosPessoais = useCallback(() => {
    // No RTK, enviamos como um objeto dentro do payload
    dispatch(DadosPessoaisActions.dadosPessoaisAllRequest({ 
      options: { page, sort, size } 
    }));
  }, [dispatch, page, sort, size]);

  // Efeito de foco para resetar e buscar a lista
  useFocusEffect(
    useCallback(() => {
      setPage(0);
      fetchDadosPessoais();
    }, [dadosPessoais, fetchDadosPessoais])
  );

  const renderRow = ({ item }) => (
    <TouchableOpacity 
      onPress={() => router.push({
            pathname: '/(drawer)/(personal-data)/[personalId]',
            params: { id: item.id }
          })}
    >
      <View style={styles.listRow}>
        <Text style={styles.whiteLabel}>{item.nome} {item.sobreNome} - {item.email}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <AlertMessage title="No DadosPessoais Found" show={!fetching} />
  );

  const handleLoadMore = () => {
    // Lógica de paginação baseada nos links do header (JHipster pattern)
    if (!links.next || fetching || page >= links.next) {
      return;
    }
    setPage(page + 1);
    fetchDadosPessoais();
  };

  return (
    <View style={styles.container} testID="dadosPessoaisScreen">
      <FlatList
        contentContainerStyle={styles.listContent}
        data={dadosPessoaisList}
        renderItem={renderRow}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        initialNumToRender={20}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={renderEmpty}
        refreshing={fetching}
        onRefresh={() => {
          setPage(0);
          fetchDadosPessoais();
        }}
      />
    </View>
  );
}

export default DadosPessoaisScreen;
