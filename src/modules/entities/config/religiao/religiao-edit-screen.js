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
import styles from './religiao-styles';
import { ReligiaoActions } from './religiao.reducer';

const validationSchema = Yup.object().shape({
  codigo: Yup.string().required().min(1).max(20),
  descricao: Yup.string().required().min(1).max(50),
});

function ReligiaoEditScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { id: entityId } = useLocalSearchParams(); // No Expo Router, captura o ID da rota
  const isNewEntity = !entityId;

  const [formValue, setFormValue] = useState();
  const [error, setError] = useState('');

  // Seletores do Redux Toolkit
  const { religiao, fetching, updating, errorUpdating, updateSuccess } = useSelector(
    (state) => state.religiao
  );

  // 1. Carregar dados iniciais
  useEffect(() => {
    if (!isNewEntity) {
      dispatch(ReligiaoActions.religiaoRequest({ religiaoId: entityId }));
    } else {
      dispatch(ReligiaoActions.religiaoReset());
    }
  }, [entityId, isNewEntity, dispatch]);

  // 2. Mapear dados para o formulário
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({}));
    } else if (!fetching && religiao) {
      setFormValue(entityToFormValue(religiao));
    }
  }, [religiao, fetching, isNewEntity]);

  // 3. Efeito pós-salvamento (Sucesso ou Erro)
  useDidUpdateEffect(() => {
    if (!updating) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Algo deu errado ao salvar');
      } else if (updateSuccess) {
        setError('');
        if (isNewEntity) {
          // Redireciona para o detalhe no Expo Router
          router.replace({ pathname: '/entities/religiao/[id]', params: { id: religiao?.id } });
        } else {
          router.back();
        }
      }
    }
  }, [updateSuccess, errorUpdating, updating]);

  const onSubmit = (data) => {
    dispatch(ReligiaoActions.religiaoUpdateRequest({ 
      religiao: formValueToEntity(data) 
    }));
  };

  if (fetching && !isNewEntity) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Refs com o hook useRef
  const formRef = useRef<any>(null);
  const codigoRef = useRef<any>(null);
  const descricaoRef = useRef<any>(null);

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        testID="religiaoEditScrollView"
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

            <FormButton title={'Salvar'} testID={'submitButton'} loading={updating} />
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
  descricao: value?.descricao ?? null,
});

const formValueToEntity = (value) => ({
  id: value.id ?? null,
  codigo: value.codigo ?? null,
  descricao: value.descricao ?? null,
});

export default ReligiaoEditScreen;
