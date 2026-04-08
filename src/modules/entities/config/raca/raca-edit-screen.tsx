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
import styles from './raca-styles';
import { RacaActions } from './raca.reducer';

// Schema de validação
const validationSchema = Yup.object().shape({
  codigo: Yup.string().required().min(1).max(20),
  descricao: Yup.string().required().min(1).max(50),
});

function RacaEditScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { id: entityId } = useLocalSearchParams();
  const isNewEntity = !entityId;

  const [error, setError] = useState('');
  const [formValue, setFormValue] = useState(null);

  // Seletores RTK
  const { raca, fetching, updating, errorUpdating, updateSuccess } = useSelector(state => state.raca);

  // 1. Efeito para carregar dados iniciais
  useEffect(() => {
    if (!isNewEntity) {
      dispatch(RacaActions.racaRequest({ racaId: entityId }));
    } else {
      dispatch(RacaActions.racaReset());
    }
  }, [entityId, isNewEntity, dispatch]);

  // 2. Sincronizar dados do Redux com o formulário local
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({}));
    } else if (!fetching && raca) {
      setFormValue(entityToFormValue(raca));
    }
  }, [raca, fetching, isNewEntity]);

  // 3. Lógica de feedback após tentativa de salvar
  useDidUpdateEffect(() => {
    if (!updating) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Algo deu errado ao atualizar a entidade');
      } else if (updateSuccess) {
        setError('');
        if (isNewEntity) {
          // Redireciona para o detalhe da nova entidade no Expo Router
          router.replace({ pathname: '/entities/raca/[id]', params: { id: raca?.id } });
        } else {
          router.back();
        }
      }
    }
  }, [updateSuccess, errorUpdating, updating]);

  const onSubmit = data => {
    // RTK: Enviamos no payload o objeto mapeado
    dispatch(RacaActions.racaUpdateRequest({ 
      raca: formValueToEntity(data) 
    }));
  };

  if (fetching && !isNewEntity) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Refs para controle de foco
  const formRef = useRef<any>(null);
  const codigoRef = useRef<any>(null);
  const descricaoRef = useRef<any>(null);

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        testID="racaEditScrollView"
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
              placeholder="Enter Codigo"
              testID="codigoInput"
              autoCapitalize="none"
              onSubmitEditing={() => descricaoRef.current?.focus()}
            />
            <FormField
              name="descricao"
              ref={descricaoRef}
              label="Descricao"
              placeholder="Enter Descricao"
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

// Helpers de mapeamento mantidos do original
const entityToFormValue = value => ({
  id: value?.id ?? null,
  codigo: value?.codigo ?? null,
  descricao: value?.descricao ?? null,
});

const formValueToEntity = value => ({
  id: value.id ?? null,
  codigo: value.codigo ?? null,
  descricao: value.descricao ?? null,
});

export default RacaEditScreen;
