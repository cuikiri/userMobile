import { useLocalSearchParams, useRouter } from 'expo-router'; // Hooks do Expo Router
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';

// Importando as Actions do Redux Toolkit
import { tipoDocumentoAllRequest } from '@/modules/entities/config/tipo-documento/tipo-documento.reducer';
import { dadosPessoaisAllRequest } from '@/modules/entities/user/dados-pessoais/dados-pessoais.reducer';
import { documentoRequest, documentoReset, documentoUpdateRequest } from './documento.reducer';

import styles from './documento-styles';

const validationSchema = Yup.object().shape({
  descricao: Yup.string().required().min(1).max(50),
});

export default function DocumentoEditScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { personalId, documentoId } = useLocalSearchParams(); // Pega o ID da URL (ex: /documento/edit?entityId=1)
  
  const [formValue, setFormValue] = useState();
  const [error, setError] = useState('');

  const isNewEntity = (documentoId === 'undefined');

  // Seletores do Redux Toolkit
  const { documento, fetching, updating, updateSuccess, errorUpdating } = useSelector(state => state.documentos);
  const { tipoDocumentoList } = useSelector(state => state.tipoDocumentos);

  // Carregar dados da entidade
  useEffect(() => {
    if (!isNewEntity) {
      dispatch(documentoRequest(documentoId));
    } else {
      dispatch(documentoReset());
    }
  }, [documentoId, isNewEntity, dispatch]);

  // Mapear entidade para o formulário
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({}));
    } else if (!fetching) {
      setFormValue(entityToFormValue(documento));
    }
  }, [documento, fetching, isNewEntity]);

  // Carregar listas relacionadas
  useEffect(() => {
    dispatch(tipoDocumentoAllRequest());
    dispatch(dadosPessoaisAllRequest());
  }, [dispatch]);

  // Lógica após update (Navegação)
  useDidUpdateEffect(() => {
    if (!updating) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Something went wrong updating the entity');
      } else if (updateSuccess) {
        setError('');
        if (isNewEntity || !router.canGoBack()) {
          router.replace({ 
            pathname: '/(drawer)/(personal-data)/[personalId]/',
            params: { id: personalId }});
        } else {
          router.back();
        }
      }
    }
  }, [updateSuccess, errorUpdating, updating]);

  const onSubmit = (data: any) => {
    data.dadosPessoais = personalId;
    dispatch(documentoUpdateRequest(formValueToEntity(data)));
  }  

  if (fetching) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        enableResetScrollToCoords={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.paddedScrollView}
      >
        {!!error && <Text style={styles.errorText}>{error}</Text>}
        
        {formValue && (
          <Form initialValues={formValue} validationSchema={validationSchema} onSubmit={onSubmit}>
            <FormField name="descricao" label="Descricao" inputType="text" testID="descricaoInput" />
            
            <FormField
              name="tipoDocumento"
              inputType="select-one"
              listItems={tipoDocumentoList}
              listItemLabelField="codigo"
              label="Tipo Documento"
            />
            <FormButton title={'Save'} testID={'submitButton'} />
          </Form>
        )}
      </KeyboardAwareScrollView>
    </View>
  );
}

// Funções de mapeamento (Mantenha-as fora do componente)
const entityToFormValue = (value: any) => ({
  id: value?.id ?? null,
  descricao: value?.descricao ?? null,
  tipoDocumento: value?.tipoDocumento?.id ?? null,
  dadosPessoais: value?.dadosPessoais?.id ?? null,
});

const formValueToEntity = (value: any) => ({
  id: value.id ?? null,
  descricao: value.descricao ?? null,
  tipoDocumento: value.tipoDocumento ? { id: value.tipoDocumento } : null,
  dadosPessoais: value.dadosPessoais ? { id: value.dadosPessoais } : null,
});
