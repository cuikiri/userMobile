import React, { useEffect, useRef, useState } from 'react';
import { Text } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// 1. Novos imports do Redux e Expo Router
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import PasswordField from '@/shared/components/password-input/password-input';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';
import styles from './login-screen.styles';
import { loginRequest } from './login.reducer';

export default function LoginScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [error, setError] = useState('');

  // 2. Seletores (Substituem o mapStateToProps)
  const account = useSelector((state: any) => state.account?.account);
  const fetching = useSelector((state: any) => state.login.fetching);
  const loginError = useSelector((state: any) => state.login.error);

  // 3. Refs com o hook useRef (padrão funcional)
  const passwordRef = useRef<any>(null);
  const formRef = useRef<any>(null);

  // Redireciona se já estiver logado
  useEffect(() => {
    if (account) {
      router.replace('/(drawer)'); // Ajuste o caminho conforme sua estrutura
    }
  }, [account]);

  // Monitora erros de API
  useDidUpdateEffect(() => {
    if (!fetching && loginError) {
      setError(loginError);
    }
  }, [fetching, loginError]);

  // 4. Submit Handler usando dispatch direto
  const onSubmit = (data: any) => {
    const userData = { username: data.login, password: data.password };
    setError('');
    // Substitui o attemptLogin do mapDispatchToProps
    dispatch(loginRequest(userData));
  };

  const validationSchema = Yup.object().shape({
    login: Yup.string().required('Please enter your login').label('Login'),
    password: Yup.string().required().label('Password'),
  });

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      testID="loginScreen"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      {!!error && (
        <Text testID="loginErrorMessage" style={styles.errorText}>
          {error}
        </Text>
      )}
      
      <Form 
        initialValues={{ login: '', password: '' }} 
        validationSchema={validationSchema} 
        onSubmit={onSubmit} 
        ref={formRef}
      >
        <FormField
          name="login"
          testID="loginScreenUsername"
          label="Login"
          placeholder="Enter login"
          onSubmitEditing={() => passwordRef.current?.focus()}
          autoCapitalize="none"
          textContentType="username"
        />
        <PasswordField
          ref={passwordRef}
          name="password"
          testID="loginScreenPassword"
          label="Password"
          placeholder="Enter password"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={true}
          onSubmitEditing={() => formRef.current?.submitForm()}
          textContentType="password"
        />
        <FormButton testID="loginScreenLoginButton" title={'Login'} />
      </Form>
    </KeyboardAwareScrollView>
  );
}
