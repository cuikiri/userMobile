import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';

// Actions do Redux Toolkit
import {
  fotoDocumentoRequest,
  fotoDocumentoReset,
  fotoDocumentoUpdateRequest
} from './foto-documento.reducer';

import styles from './foto-documento-styles';

const validationSchema = Yup.object().shape({
  conteudo: Yup.string().required('A imagem é obrigatória'),
});

export default function FotoDocumentoEditScreen() {
  const { documentoId: documentoId, fotoDocumentoId: entityId } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const [formValue, setFormValue] = useState<any>(null);
  const [error, setError] = useState('');

  const isNewEntity = (entityId === 'undefined');

  // Seletores do Redux Toolkit
  const { fotoDocumento, 
          fetching, 
          updating, 
          updateSuccess, 
          errorUpdating } = useSelector((state: any) => state.fotoDocumentos);

  // 1. Carregar dados e dependências
  useEffect(() => {
    if (!isNewEntity) {
      dispatch(fotoDocumentoRequest({ fotoDocumentoId: entityId }));
    } else {
      dispatch(fotoDocumentoReset());
    }
  }, [entityId, isNewEntity, dispatch]);

  // 2. Mapear entidade para o formulário
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({
        documento: {id: documentoId}
      }));
    } else if (!fetching) {
      setFormValue(entityToFormValue(fotoDocumento));
    }
  }, [fotoDocumento, fetching, isNewEntity]);

  // 3. Lógica de navegação após salvar
  useDidUpdateEffect(() => {
    if (!updating) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Erro ao atualizar a entidade');
      } else if (updateSuccess) {
        setError('');
        if (isNewEntity || !router.canGoBack()) {
          router.replace({ pathname: '/foto-documento/detail', params: { entityId: fotoDocumento?.id } });
        } else {
          router.back();
        }
      }
    }
  }, [updateSuccess, errorUpdating]);

  const onSubmit = (data: any) => {
    dispatch(fotoDocumentoUpdateRequest({ fotoDocumento: formValueToEntity(data) }));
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
        testID="fotoDocumentoEditScrollView"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.paddedScrollView}
      >
        {!!error && <Text style={styles.errorText}>{error}</Text>}
        
        {formValue && (
          <Form initialValues={formValue} validationSchema={validationSchema} onSubmit={onSubmit}>
            
            <FormField
              name="conteudo"
              testID="fotoInput"
              inputType="image-camera"
            />
            <FormField
              name="fotoContentType"
              inputType="text"
              autoCapitalize="none"
              display= "none"
            />
            <FormField
              name="fotoId"
              inputType="text"
              autoCapitalize="none"
              display= "none"
            />
            <FormField
              name="documentoId"
              inputType="text"
              autoCapitalize="none"
              display= "none"
            />

            <FormButton title={'Save'} testID={'submitButton'} />
          </Form>
        )}
      </KeyboardAwareScrollView>
    </View>
  );
}

/* ------------- Mapeamentos ------------- */

const entityToFormValue = (value: any) => ({
  fotoId: String(value?.id ?? ''),
  conteudo: value?.conteudo ?? null,
  fotoContentType: value?.conteudoContentType ?? null,
  documentoId: String(value?.documento?.id ?? ''),
});

const formValueToEntity = (value: any) => ({
  id: value.fotoId ?? null,
  conteudo: value.conteudo ?? null,
  conteudoContentType: value.fotoContentType ?? null,
  documento: { id: value.documentoId },
});
