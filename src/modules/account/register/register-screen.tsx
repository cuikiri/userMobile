import { useRef, useState } from 'react';
import { Text } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// 1. Importe os hooks do react-redux
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import PasswordField from '@/shared/components/password-input/password-input';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';
import styles from './register-screen.styles';

// 2. Importe a action diretamente do seu Slice
import { registerRequest } from './register.reducer';

function RegisterScreen() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // 3. Use hooks para acessar o estado e o dispatch
  const dispatch = useDispatch();
  const { fetching, error: reduxError } = useSelector((state) => state.register);

  const validationSchema = Yup.object().shape({
    login: Yup.string().required('Please enter your login').label('Login'),
    password: Yup.string().required().label('Password'),
    confirmPassword: Yup.string().required().label('Confirm Password'),
    email: Yup.string().required().email().label('Email'),
  });

  const onSubmit = data => {
    setSuccess('');
    setError('');
    if (data.password !== data.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    // 4. Dispare a action usando o dispatch
    dispatch(registerRequest(data));
  };

  useDidUpdateEffect(() => {
    if (!fetching) {
      if (reduxError) {
        setError(reduxError);
      } else {
        setSuccess('Please check your email');
      }
    }
  }, [fetching]);

  // 5. Use useRef em vez de createRef para componentes funcionais
  const formRef = useRef<any>(null);
  const emailRef = useRef<any>(null);
  const passwordRef = useRef<any>(null);
  const confirmPasswordRef = useRef<any>(null);
  console.log('Register');
  return (
    <KeyboardAwareScrollView 
      contentContainerStyle={styles.container} 
      keyboardShouldPersistTaps="handled" 
      keyboardDismissMode="on-drag"
    >
      {!!error && <Text style={styles.errorText}>{error}</Text>}
      {!!success && <Text style={styles.successText}>{success}</Text>}
      
      <Form
        initialValues={{ login: '', email: '', confirmPassword: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        ref={formRef}
      >
        <FormField
          name="login"
          label="Login"
          placeholder="Enter login"
          onSubmitEditing={() => emailRef.current?.focus()}
          autoCapitalize="none"
          textContentType="username"
        />
        <FormField
          name="email"
          ref={emailRef}
          label="Email"
          placeholder="Enter email"
          onSubmitEditing={() => passwordRef.current?.focus()}
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="username"
        />
        <PasswordField
          ref={passwordRef}
          name="password"
          label="Password"
          placeholder="Enter password"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={true}
          onSubmitEditing={() => confirmPasswordRef.current?.focus()}
          textContentType="password"
        />
        <PasswordField
          ref={confirmPasswordRef}
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Enter password"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={true}
          onSubmitEditing={() => formRef.current?.submitForm()}
          textContentType="password"
        />
        <FormButton title={'Register'} />
      </Form>
    </KeyboardAwareScrollView>
  );
}

export default RegisterScreen;
