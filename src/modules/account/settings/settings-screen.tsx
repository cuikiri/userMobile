import React, { useRef, useState } from 'react';
import { Text } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// 1. Novos imports do Redux
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { accountRequest, accountUpdateRequest } from '@/shared/reducers/account.reducer';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';
import styles from './settings-screen.styles';

export default function SettingsScreen() {
  const dispatch = useDispatch();
  
  // 2. Seletores (Substituem o mapStateToProps)
  const account = useSelector((state: any) => state.account.account);
  const updating = useSelector((state: any) => state.account.updating);
  const apiError = useSelector((state: any) => state.account.error);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 3. Refs com o hook useRef
  const formRef = useRef<any>(null);
  const firstNameRef = useRef<any>(null);
  const lastNameRef = useRef<any>(null);
  const emailRef = useRef<any>(null);

  // Esquema de validação
  const validationSchema = Yup.object().shape({
    email: Yup.string().required().email().label('Email'),
    firstName: Yup.string().required().label('First Name'),
    lastName: Yup.string().required().label('Last Name'),
  });

  const onSubmit = (data: any) => {
    setSuccess('');
    setError('');
    // 4. Dispatch direto da action (Substitui o mapDispatchToProps)
    dispatch(accountUpdateRequest(data));
  };

  // Monitora o status da atualização (API)
  useDidUpdateEffect(() => {
    if (!updating) {
      if (apiError) {
        setError(apiError);
      } else {
        dispatch(accountRequest()); // Recarrega os dados da conta
        setSuccess('Settings updated');
      }
    }
  }, [updating]);

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      testID="settingsScreen"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      {!!error && <Text style={styles.errorText}>{error}</Text>}
      {!!success && <Text style={styles.successText}>{success}</Text>}
      
      <Form 
        initialValues={account} 
        validationSchema={validationSchema} 
        onSubmit={onSubmit} 
        ref={formRef}
      >
        <FormField
          name="firstName"
          ref={firstNameRef}
          testID="firstNameInput"
          label="First Name"
          placeholder="Enter first name"
          onSubmitEditing={() => lastNameRef.current?.focus()}
          autoCapitalize="none"
        />
        <FormField
          name="lastName"
          ref={lastNameRef}
          testID="lastNameInput"
          label="Last Name"
          placeholder="Enter last name"
          onSubmitEditing={() => emailRef.current?.focus()}
          autoCapitalize="none"
        />
        <FormField
          name="email"
          ref={emailRef}
          testID="emailInput"
          label="Email"
          placeholder="Enter email"
          onSubmitEditing={() => formRef.current?.submitForm()}
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="username"
        />
        <FormButton testID="settingsSubmitButton" title={'Save'} />
      </Form>
    </KeyboardAwareScrollView>
  );
}
