import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import DuoTextRow from '@/shared/components/duo-text-row/duo-text-row';

import RoundedButton from '@/shared/components/rounded-button/rounded-button';
import DadosPessoaisDeleteModal from './dados-pessoais-delete-modal';
import styles from './dados-pessoais-styles';
// Importe as actions do seu Slice RTK
import { DadosPessoaisActions } from './dados-pessoais.reducer';

function DadosPessoaisDetailScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  
  // No Expo Router, pegamos o ID da URL/Rota dinâmica
  const { id: routeEntityId } = useLocalSearchParams();
  
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Seletores RTK
  const { 
    dadosPessoais, 
    fetchingOne: fetching, 
    errorOne: error 
  } = useSelector((state) => state.dadosPessoais);

  const entityId = dadosPessoais?.id ?? null;
  // Verifica se o ID carregado no Redux é o mesmo da rota
  const correctEntityLoaded = routeEntityId && entityId && routeEntityId.toString() === entityId.toString();

  useFocusEffect(
    useCallback(() => {
      if (!routeEntityId) {
        router.replace('/(drawer)/(personal-data)/');
      } else {
        setDeleteModalVisible(false);
        // RTK: Passamos o ID dentro de um objeto para o payload
        dispatch(DadosPessoaisActions.dadosPessoaisRequest({ dadosPessoaisId: routeEntityId }));
      }
    }, [routeEntityId, dispatch])
  );

  if (!entityId && !fetching && error) {
    return (
      <View style={styles.loading}>
        <Text>Something went wrong fetching the DadosPessoais.</Text>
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
    <ScrollView style={styles.container} contentContainerStyle={styles.paddedScrollView} testID="dadosPessoaisDetailScrollView">
      {!!dadosPessoais.fotoAvatar &&
      <Image
              testID="conteudo"
              style={styles.imageBlob}
              source={{ uri: `data:${dadosPessoais.fotoAvatar.conteudoContentType};base64,${dadosPessoais.fotoAvatar.conteudo}` }}
            />
      }
      <DuoTextRow label='Id' value={dadosPessoais.id}/>
      <DuoTextRow label='Nome' value={dadosPessoais.nome}/>
      <DuoTextRow label='SobreNome' value={dadosPessoais.sobreNome}/>
      <DuoTextRow label='Pai' value={dadosPessoais.pai}/>
      <DuoTextRow label='Mae' value={dadosPessoais.mae}/>
      <DuoTextRow label='Telefone' value={dadosPessoais.telefone}/>
      <DuoTextRow label='Celular' value={dadosPessoais.celular}/>
      <DuoTextRow label='Whatsapp' value={dadosPessoais.whatsapp}/>
      <DuoTextRow label='Email' value={dadosPessoais.email}/>
      <DuoTextRow label='Tipo Pessoa' value={String(dadosPessoais.tipoPessoa ? dadosPessoais.tipoPessoa.codigo : '')}/>
      <DuoTextRow label='Estado Civil' value={String(dadosPessoais.estadoCivil ? dadosPessoais.estadoCivil.codigo : '')}/>
      <DuoTextRow label='Raca' value={String(dadosPessoais.raca ? dadosPessoais.raca.codigo : '')}/>
      <DuoTextRow label='Religiao' value={String(dadosPessoais.religiao ? dadosPessoais.religiao.codigo : '')}/>

      <View style={styles.entityButtons}>
        <RoundedButton
          text="Endereços"
          onPress={() => router.push({
            pathname: '/(drawer)/(personal-data)/[personalId]/endereco',
            params: { personalId: dadosPessoais.id }
          })}
          accessibilityLabel={'DadosPessoais Edit Button'}
          testID="dadosPessoaisEditButton"
        />
        <RoundedButton
          text="Documentos"
          onPress={() => router.push({
            pathname: '/(drawer)/(personal-data)/[personalId]/documento',
            params: { personalId: dadosPessoais.id }
          })}
          accessibilityLabel={'DadosPessoais Edit Button'}
          testID="dadosPessoaisEditButton"
        />
        <RoundedButton
          text="Edit"
          onPress={() => router.push({
            pathname: '/(drawer)/(personal-data)/[personalId]/edit',
            params: { personalId: dadosPessoais.id }
          })}
          accessibilityLabel={'DadosPessoais Edit Button'}
          testID="dadosPessoaisEditButton"
        />
        <RoundedButton
          text="Delete"
          onPress={() => setDeleteModalVisible(true)}
          accessibilityLabel={'DadosPessoais Delete Button'}
          testID="dadosPessoaisDeleteButton"
        />
        {deleteModalVisible && (
          <DadosPessoaisDeleteModal
            visible={deleteModalVisible}
            setVisible={setDeleteModalVisible}
            entity={dadosPessoais}
            testID="dadosPessoaisDeleteModal"
          />
        )}
      </View>
    </ScrollView>
  );
}

export default DadosPessoaisDetailScreen;
