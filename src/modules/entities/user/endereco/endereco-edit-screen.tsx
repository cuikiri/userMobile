import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';

// Actions do Redux Toolkit
import { dadosPessoaisAllRequest } from '../dados-pessoais/dados-pessoais.reducer';
import { enderecoRequest, enderecoReset, enderecoUpdateRequest } from './endereco.reducer';

import styles from './endereco-styles';

// Schema de validação Yup
const validationSchema = Yup.object().shape({
  cep: Yup.string().required('Obrigatório').min(8).max(10),
  logradouro: Yup.string().required('Obrigatório').min(1).max(50),
  numero: Yup.string().required('Obrigatório').min(1).max(10),
  bairro: Yup.string().required('Obrigatório').min(1).max(50),
  localidade: Yup.string().required('Obrigatório').min(1).max(50),
  uf: Yup.string().required('Obrigatório').min(1).max(50),
});

export default function EnderecoEditScreen() {
  const { personalId, enderecoId } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const [formValue, setFormValue] = useState<any>(null);
  const [error, setError] = useState('');

  const isNewEntity = (enderecoId === 'undefined');

  // Seletores do Redux Toolkit
  const { endereco, fetching, updating, updateSuccess, errorUpdating } = useSelector(
    (state: any) => state.enderecos
  );

  // 1. Carregar dados iniciais
  useEffect(() => {
    dispatch(dadosPessoaisAllRequest({ size: 100 }));
    if (!isNewEntity) {
      dispatch(enderecoRequest({ enderecoId: enderecoId }));
    } else {
      dispatch(enderecoReset());
    }
  }, [enderecoId, isNewEntity, dispatch]);

  // 2. Mapear entidade para o formulário
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({dadosPessoais: {id: personalId}}));
    } else if (!fetching) {
      setFormValue(entityToFormValue(endereco));
    }
  }, [endereco, fetching, isNewEntity]);

  // 3. Lógica de navegação e erro após salvamento
  useDidUpdateEffect(() => {
    if (!updating) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Erro ao atualizar a entidade');
      } else if (updateSuccess) {
        setError('');
        if (isNewEntity || !router.canGoBack()) {
          router.replace({ 
            pathname: '/(drawer)/(personal-data)/[personalId]/endereco/[enderecoId]',
            params: { personalId: personalId, enderecoId: 'undefined' }
          });
        } else {
          router.back();
        }
      }
    }
  }, [updateSuccess, errorUpdating]);

  const onSubmit = (data: any) => {
    dispatch(enderecoUpdateRequest({ endereco: formValueToEntity(data) }));
  };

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
        testID="enderecoEditScrollView"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.paddedScrollView}
      >
        {!!error && <Text style={styles.errorText}>{error}</Text>}
        
        {formValue && (
          <Form initialValues={formValue} validationSchema={validationSchema} onSubmit={onSubmit}>
            <FormField name="logradouro" label="Logradouro" inputType="text" />
            <FormField name="numero" label="Número" inputType="text" />
            <FormField name="complemento1" label="Complemento 1" inputType="text" />
            <FormField name="bairro" label="Bairro" inputType="text" />
            <FormField name="cep" label="CEP" inputType="text" />
            <FormField name="localidade" label="Localidade" inputType="text" />
            <FormField name="uf" label="UF" inputType="text" />
            <FormField name="dadosPessoais" inputType="text" autoCapitalize="none" display="none"/>
            <FormButton title={'Salvar'} testID={'submitButton'} />
          </Form>
        )}
      </KeyboardAwareScrollView>
    </View>
  );
}

/* ------------- Mapeadores ------------- */

const entityToFormValue = (value: any) => ({
  id: value?.id ?? null,
  cep: value?.cep ?? null,
  logradouro: value?.logradouro ?? null,
  complemento1: value?.complemento1 ?? null,
  numero: value?.numero ?? null,
  bairro: value?.bairro ?? null,
  localidade: value?.localidade ?? null,
  uf: value?.uf ?? null,
  dadosPessoais: value?.dadosPessoais?.id ?? null,
});

const formValueToEntity = (value: any) => ({
  id: value?.id ?? null,
  cep: value?.cep ?? null,
  logradouro: value?.logradouro ?? null,
  complemento1: value?.complemento1 ?? null,
  numero: value?.numero ?? null,
  bairro: value?.bairro ?? null,
  localidade: value?.localidade ?? null,
  uf: value?.uf ?? null,
  dadosPessoais: value.dadosPessoais ? { id: value.dadosPessoais } : null,
});
