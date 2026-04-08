import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useNavigation, useRouter } from 'expo-router'; // Expo Router hooks
import { useCallback, useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { documentoAllByPersonalIdRequest } from '@/modules/entities/user/documento/documento.reducer';
import AlertMessage from '@/shared/components/alert-message/alert-message';
// Importe as actions do seu novo slice de Redux Toolkit
import styles from './documento-styles';

export default function DocumentoScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const drawerNavigation = useNavigation('/(drawer)');

  // No Expo Router, pegamos o ID da URL/Rota dinâmica
  const { personalId: personalId } = useLocalSearchParams();

  // Estados locais para paginação
  const [page, setPage] = useState(0);
  const [sort] = useState('id,asc');
  const [size] = useState(20);

  // Pegando dados do Redux Toolkit via Selector
  const { documentoList, documento, fetchingAll, links } = useSelector(
    (state: any) => state.documentos
  );

  // Função para buscar dados
  const fetchDocumentos = useCallback(() => {
    dispatch(documentoAllByPersonalIdRequest({
      personalId, options: { page, sort, size } 
  }));
  }, [dispatch, personalId, page, sort, size]);

  const mudarNovoTituloDoDrawer = () => {
    // 1. Pegamos o "parent" (o Drawer que contém esta Stack)
    if (drawerNavigation) {
      // 2. Aplicamos as novas opções ao Drawer
      drawerNavigation.setOptions({
        title: 'Personal data - Documentos', // Muda o título no Header
        drawerLabel: 'Personal data - Documentos',    // Muda o texto no menu lateral
        headerRight: () => (
          <TouchableOpacity
            onPress={
              () => router.push({
                pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]/edit',
                params: { personalId: personalId, documentoId: 'undefined' }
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

  // Efeito que dispara quando a tela ganha foco (equivalente ao useFocusEffect original)
  useFocusEffect(
    useCallback(() => {
      // Se a entidade mudou ou a tela focou, resetamos a página e buscamos
      setPage(0);
      fetchDocumentos();
    }, [documento, fetchDocumentos])
  );

  const renderRow = ({ item }) => (
    <TouchableOpacity 
      // No Expo Router, navegamos usando caminhos de arquivo
      onPress={() => router.push({
        pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]', // Ajuste para seu caminho real em /app
        params: { personalId: personalId, documentoId: item.id }
      })}
    >
      <View style={styles.listRow}>
        <Text style={styles.whiteLabel}>{item?.tipoDocumento?.codigo ?? ''}: {item.descricao}</Text>
      </View>
    </TouchableOpacity>
  );

  const handleLoadMore = () => {
    // Lógica de paginação corrigida para o padrão de links
    if (fetchingAll || !links?.next || page >= links.next) {
      return;
    }
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <View style={styles.container} testID="documentoScreen">
      <FlatList
        contentContainerStyle={styles.listContent}
        data={documentoList}
        renderItem={renderRow}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        initialNumToRender={20}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={() => (
          <AlertMessage title="No Documentos Found" show={!fetchingAll} />
        )}
      />
    </View>
  );
}
