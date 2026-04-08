import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';
import styles from './tipo-pessoa-styles';
import { TipoPessoaActions } from './tipo-pessoa.reducer';

const validationSchema = Yup.object().shape({
  codigo: Yup.string().required().min(1).max(20),
  nome: Yup.string().required().min(1).max(50),
  descricao: Yup.string().min(1).max(100),
});

function TipoPessoaEditScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { id: entityId } = useLocalSearchParams();
  const isNewEntity = !entityId;

  const [formValue, setFormValue] = useState();
  const [error, setError] = useState('');

  // Seletores RTK
  const { tipoPessoa, fetching, updating, errorUpdating, updateSuccess } = useSelector(
    (state) => state.tipoPessoa
  );

  // 1. Carregar dados iniciais
  useEffect(() => {
    if (!isNewEntity) {
      dispatch(TipoPessoaActions.tipoPessoaRequest({ tipoPessoaId: entityId }));
    } else {
      dispatch(TipoPessoaActions.tipoPessoaReset());
    }
  }, [entityId, isNewEntity, dispatch]);

  // 2. Sincronizar dados do Redux com o formulário
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({}));
    } else if (!fetching && tipoPessoa) {
      setFormValue(entityToFormValue(tipoPessoa));
    }
  }, [tipoPessoa, fetching, isNewEntity]);

  // 3. Lógica de feedback pós-salvamento
  useDidUpdateEffect(() => {
    if (!updating) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Algo deu errado ao salvar');
      } else if (updateSuccess) {
        setError('');
        if (isNewEntity) {
          // Navegação Expo Router para o detalhe da nova entidade
          router.replace({ pathname: '/entities/tipo-pessoa/[id]', params: { id: tipoPessoa?.id } });
        } else {
          router.back();
        }
      }
    }
  }, [updateSuccess, errorUpdating, updating]);

  const onSubmit = (data) => {
    dispatch(TipoPessoaActions.tipoPessoaUpdateRequest({ 
      tipoPessoa: formValueToEntity(data) 
    }));
  };

  if (fetching && !isNewEntity) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Refs para controle de foco (useRef substitui createRef)
  const formRef = useRef<any>(null);
  const codigoRef = useRef<any>(null);
  const nomeRef = useRef<any>(null);
  const descricaoRef = useRef<any>(null);

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        testID="tipoPessoaEditScrollView"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.paddedScrollView}
      >
        {!!error && <Text style={styles.errorText}>{error}</Text>}
        {formValue && (
          <Form initialValues={formValue} validationSchema={validationSchema} onSubmit={onSubmit} ref={formRef}>
            <FormField
              name="codigo"
              ref={codigoRef}
              label="Codigo"
              placeholder="Digite o código"
              testID="codigoInput"
              autoCapitalize="none"
              onSubmitEditing={() => nomeRef.current?.focus()}
            />
            <FormField
              name="nome"
              ref={nomeRef}
              label="Nome"
              placeholder="Digite o nome"
              testID="nomeInput"
              autoCapitalize="none"
              onSubmitEditing={() => descricaoRef.current?.focus()}
            />
            <FormField
              name="descricao"
              ref={descricaoRef}
              label="Descrição"
              placeholder="Digite a descrição"
              testID="descricaoInput"
              autoCapitalize="none"
            />

            <FormButton title={'Save'} testID={'submitButton'} loading={updating} />
          </Form>
        )}
      </KeyboardAwareScrollView>
    </View>
  );
}

// Helpers de mapeamento
const entityToFormValue = (value) => ({
  id: value?.id ?? null,
  codigo: value?.codigo ?? null,
  nome: value?.nome ?? null,
  descricao: value?.descricao ?? null,
});

const formValueToEntity = (value) => ({
  id: value.id ?? null,
  codigo: value.codigo ?? null,
  nome: value.nome ?? null,
  descricao: value.descricao ?? null,
});

export default TipoPessoaEditScreen;
