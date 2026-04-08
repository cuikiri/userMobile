import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import AlertMessage from '@/shared/components/alert-message/alert-message';
import styles from './foto-documento-styles';
import { fotoDocumentoAllByDocumentoIdRequest } from './foto-documento.reducer';

export default function FotoDocumentoScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { personalId: personalId, documentoId: documentoId } = useLocalSearchParams();
  const navigation = useNavigation();
  const drawerNavigation = useNavigation('/(drawer)');
  // Estados locais para paginação
  const [page, setPage] = useState(0);
  const [sort] = useState('id,asc');
  const [size] = useState(20);

  // Seletores do Redux Toolkit tipados
  const { fotoDocumentoList, fotoDocumento, fetchingAll, links } = useSelector(
    (state: any) => state.fotoDocumentos
  );

  // Função para buscar dados da API
  const fetchFotoDocumentos = useCallback(() => {
    // Note que passamos o payload como objeto, conforme definido no seu slice RTK
    dispatch(fotoDocumentoAllByDocumentoIdRequest({documentoId, options: { page, sort, size } }));
  }, [dispatch, documentoId, page, sort, size]);

  // Efeito disparado ao focar na tela ou quando a entidade muda
  useFocusEffect(
    useCallback(() => {
      setPage(0);
      fetchFotoDocumentos();
    }, [fotoDocumento, fetchFotoDocumentos])
  );

  const mudarNovoTituloDoDrawer = () => {
    // 1. Pegamos o "parent" (o Drawer que contém esta Stack)
    if (drawerNavigation) {
      // 2. Aplicamos as novas opções ao Drawer
      drawerNavigation.setOptions({
        title: 'Personal data - Fotos documento', // Muda o título no Header
        drawerLabel: 'Personal data - Fotos documento',    // Muda o texto no menu lateral
        headerRight: () => (
          <TouchableOpacity
            onPress={
              () => router.push({
                pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]/fotoDocumento/[fotoDocumentoId]/edit',
                params: { personalId: personalId, documentoId: documentoId, fotoDocumentoId: 'undefined' }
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
          title: 'Personal data - Documentos', // Muda o título no Header
          drawerLabel: 'Personal data - Documentos',    // Muda o texto no menu lateral
          headerRight: () => (
            <TouchableOpacity
              onPress={
                () => router.push({
                  pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]/edit',
                  params: { personalId: personalId, documentoId: documentoId }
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

  const renderRow = ({ item }: { item: any }) => (
    <TouchableOpacity 
      onPress={() => router.push({ 
        pathname: '/(drawer)/(personal-data)/[personalId]/documento/[documentoId]/fotoDocumento/[fotoDocumentoId]', 
        params: { fotoDocumentoId: item.id } 
      })}
    >
      <View style={styles.listRow}>
        <Text style={styles.whiteLabel}>ID: {item.id} - {item.documento.descricao}</Text>
        {/* Você pode adicionar uma miniatura aqui se desejar, já que é uma lista de fotos */}
      </View>
    </TouchableOpacity>
  );

  const handleLoadMore = () => {
    // Lógica de paginação baseada nos links do header
    if (fetchingAll || !links?.next || page >= links.next) {
      return;
    }
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <View style={styles.container} testID="fotoDocumentoScreen">
      <FlatList
        contentContainerStyle={styles.listContent}
        data={fotoDocumentoList}
        renderItem={renderRow}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        initialNumToRender={20}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={() => (
          <AlertMessage title="No FotoDocumentos Found" show={!fetchingAll} />
        )}
        ListFooterComponent={() => 
          fetchingAll ? <ActivityIndicator size="small" color="#0000ff" /> : null
        }
      />
    </View>
  );
}
