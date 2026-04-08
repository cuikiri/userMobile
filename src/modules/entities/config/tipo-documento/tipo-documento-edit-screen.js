import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux'; // Hook do Redux
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';
import styles from './tipo-documento-styles';

// Importe as actions do seu slice
import {
  tipoDocumentoRequest,
  tipoDocumentoReset,
  tipoDocumentoUpdateRequest
} from './tipo-documento.reducer';

const validationSchema = Yup.object().shape({
  codigo: Yup.string().required().min(1).max(20),
  nome: Yup.string().required().min(1).max(50),
  descricao: Yup.string().min(1).max(100).nullable(), // Permite nulo se não preenchido
});

function TipoDocumentoEditScreen({ route, navigation }) {
  const dispatch = useDispatch();
  const [formValue, setFormValue] = useState();
  const [error, setError] = useState('');

  // 1. Pegando o estado do Redux Toolkit
  const { 
    tipoDocumento, 
    fetchingOne: fetching, 
    updating, 
    updateSuccess, 
    errorUpdating 
  } = useSelector(state => state.tipoDocumentos);

  const isNewEntity = !(route.params && route.params.entityId);

  // 2. Refs para controle de foco (conforme discutimos)
  const codigoRef = useRef(null);
  const nomeRef = useRef(null);
  const descricaoRef = useRef(null);

  // Busca inicial ou Reset
  useEffect(() => {
    if (!isNewEntity) {
      dispatch(tipoDocumentoRequest(route.params.entityId));
    } else {
      dispatch(tipoDocumentoReset());
    }
  }, [isNewEntity, route.params?.entityId, dispatch]);

  // Mapeia Entidade -> Formulário
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({}));
    } else if (!fetching && tipoDocumento) {
      setFormValue(entityToFormValue(tipoDocumento));
    }
  }, [tipoDocumento, fetching, isNewEntity]);

  // Lógica de Sucesso ou Erro após salvar
  useDidUpdateEffect(() => {
    if (updating === false) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Something went wrong updating the entity');
      } else if (updateSuccess) {
        setError('');
        isNewEntity || !navigation.canGoBack()
          ? navigation.replace('TipoDocumentoDetail', { entityId: tipoDocumento?.id })
          : navigation.pop();
      }
    }
  }, [updateSuccess, errorUpdating, updating]);

  const onSubmit = data => {
    // 3. Converte os dados do form de volta para entidade e despacha
    dispatch(tipoDocumentoUpdateRequest(formValueToEntity(data)));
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
        enableResetScrollToCoords={false}
        testID="tipoDocumentoEditScrollView"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.paddedScrollView}
      >
        {!!error && <Text style={styles.errorText}>{error}</Text>}
        
        {formValue && (
          <Form 
            initialValues={formValue} 
            validationSchema={validationSchema} 
            onSubmit={onSubmit}
          >
            <FormField
              name="codigo"
              ref={codigoRef}
              label="Codigo"
              testID="codigoInput"
              onSubmitEditing={() => nomeRef.current?.focus()} // Foca no próximo
            />
            <FormField
              name="nome"
              ref={nomeRef}
              label="Nome"
              testID="nomeInput"
              onSubmitEditing={() => descricaoRef.current?.focus()}
            />
            <FormField
              name="descricao"
              ref={descricaoRef}
              label="Descricao"
              testID="descricaoInput"
            />

            <FormButton title={'Save'} testID={'submitButton'} />
          </Form>
        )}
      </KeyboardAwareScrollView>
    </View>
  );
}

// Helpers de mapeamento (Mantendo a lógica de null/undefined que vimos)
const entityToFormValue = value => {
  if (!value) return {};
  return {
    id: value.id ?? null,
    codigo: value.codigo ?? '',
    nome: value.nome ?? '',
    descricao: value.descricao ?? '',
  };
};

const formValueToEntity = value => {
  return {
    id: value.id ?? null,
    codigo: value.codigo || null,
    nome: value.nome || null,
    descricao: value.descricao || null,
  };
};

export default TipoDocumentoEditScreen;
