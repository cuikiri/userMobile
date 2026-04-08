import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './estado-civil-styles';
import { EstadoCivilActions } from './estado-civil.reducer';

const validationSchema = Yup.object().shape({
  codigo: Yup.string().required().min(1).max(20),
  descricao: Yup.string().required().min(1).max(50),
});

function EstadoCivilEditScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { id: entityId } = useLocalSearchParams(); // Captura o ID da rota dinâmica [id]
  const isNewEntity = !entityId;

  const [formValue, setFormValue] = useState();
  const [error, setError] = useState('');

  // Seletores RTK
  const { estadoCivil, fetching, updating, errorUpdating, updateSuccess } = useSelector(
    (state) => state.estadoCivil
  );

  // 1. Carregar dados iniciais
  useEffect(() => {
    if (!isNewEntity) {
      dispatch(EstadoCivilActions.estadoCivilRequest({ estadoCivilId: entityId }));
    } else {
      dispatch(EstadoCivilActions.estadoCivilReset());
    }
  }, [entityId, isNewEntity, dispatch]);

  // 2. Mapear entidade para valores do formulário
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({}));
    } else if (!fetching && estadoCivil) {
      setFormValue(entityToFormValue(estadoCivil));
    }
  }, [estadoCivil, fetching, isNewEntity]);

  // 3. Lógica pós-salvamento
  useDidUpdateEffect(() => {
    if (!updating) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Something went wrong updating the entity');
      } else if (updateSuccess) {
        setError('');
        if (isNewEntity) {
          // No Expo Router, redireciona para o detalhe da nova entidade
          router.replace({ pathname: '/entities/estado-civil/[id]', params: { id: estadoCivil?.id } });
        } else {
          router.back();
        }
      }
    }
  }, [updateSuccess, errorUpdating, updating]);

  const onSubmit = (data) => {
    dispatch(EstadoCivilActions.estadoCivilUpdateRequest({ 
      estadoCivil: formValueToEntity(data) 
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
        enableResetScrollToCoords={false}
        testID="estadoCivilEditScrollView"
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

// Helpers de mapeamento (mantidos para compatibilidade com o componente Form)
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

export default EstadoCivilEditScreen;
