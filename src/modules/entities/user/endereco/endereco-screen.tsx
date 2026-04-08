import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import AlertMessage from '@/shared/components/alert-message/alert-message';
import styles from './endereco-styles';
import { enderecoAllByPersonalIdRequest } from './endereco.reducer';

export default function EnderecoScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const drawerNavigation = useNavigation('/(drawer)');

  // Estados locais para paginação
  const [page, setPage] = useState(0);
  const [sort] = useState('id,asc');
  const [size] = useState(20);

  const { personalId: personalId } = useLocalSearchParams();

  // Seletores do Redux Toolkit tipados
  const { enderecoList, endereco, fetchingAll, links } = useSelector(
    (state: any) => state.enderecos
  );

  // Função para buscar dados
  const fetchEnderecos = useCallback(() => {
    // No RTK, passamos o payload como objeto
    dispatch(enderecoAllByPersonalIdRequest({ personalId, options: { page, sort, size } }));
  }, [dispatch, page, sort, size]);

  const mudarNovoTituloDoDrawer = () => {
    // 1. Pegamos o "parent" (o Drawer que contém esta Stack)
    if (drawerNavigation) {
      // 2. Aplicamos as novas opções ao Drawer
      drawerNavigation.setOptions({
        title: 'Personal data - Endereços', // Muda o título no Header
        drawerLabel: 'Personal data - Endereços',    // Muda o texto no menu lateral
        headerRight: () => (
          <TouchableOpacity
            onPress={
              () => router.push({
                pathname: '/(drawer)/(personal-data)/[personalId]/endereco/[enderecoId]/edit',
                params: { personalId: personalId, enderecoId: 'undefined' }
              }) 
            }
            style={{ marginRight: 15 }} // Add some margin
          >
            <MaterialIcons name="post-add" size={24} color="black" />
          </TouchableOpacity>
        ),
      });
    }
  };

  useEffect(() => {
    mudarNovoTituloDoDrawer();
    return () => {
      if (drawerNavigation) {
        // 2. Aplicamos as novas opções ao Drawer
        drawerNavigation.setOptions({
          title: 'Personal data', // Muda o título no Header
          drawerLabel: 'Personal data',    // Muda o texto no menu lateral
          headerRight: () => (
            <TouchableOpacity
              onPress={
                () => router.push({
                  pathname: '/(drawer)/(personal-data)/[personalId]/',
                  params: { id: 'undefined' }
                }) 
              }
              style={{ marginRight: 15 }} // Add some margin
            >
              <MaterialIcons name="post-add" size={24} color="black" />
            </TouchableOpacity>
          ),
        });
      }
    }
  }, [navigation]);

  // Efeito ao focar na tela ou quando a entidade muda
  useFocusEffect(
    useCallback(() => {
      setPage(0);
      fetchEnderecos();
    }, [endereco, fetchEnderecos])
  );

  const renderRow = ({ item }: { item: any }) => (
    <TouchableOpacity 
      onPress={() => router.push({ 
        pathname: '/(drawer)/(personal-data)/[personalId]/endereco/[enderecoId]', 
        params: { personalId: personalId, enderecoId: item.id }
      })}
    >
      <View style={styles.listRow}>
        <Text style={styles.whiteLabel}>ID: {item.id}</Text>
        {/* Adicione outros campos do endereço aqui se desejar */}
      </View>
    </TouchableOpacity>
  );

  const handleLoadMore = () => {
    if (fetchingAll || !links?.next || page >= links.next) {
      return;
    }
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <View style={styles.container} testID="enderecoScreen">
      <FlatList
        contentContainerStyle={styles.listContent}
        data={enderecoList}
        renderItem={renderRow}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        initialNumToRender={20}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={() => (
          <AlertMessage title="No Enderecos Found" show={!fetchingAll} />
        )}
        ListFooterComponent={() => 
          fetchingAll ? <ActivityIndicator size="small" color="#0000ff" /> : null
        }
      />
    </View>
  );
}
