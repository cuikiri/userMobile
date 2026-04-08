import React, { useRef, useState } from 'react'; // 1. Use useRef para componentes funcionais
import { Text } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux'; // 2. Hooks do Redux
import * as Yup from 'yup';

import Form from '../../../shared/components/form/jhi-form';
import FormButton from '../../../shared/components/form/jhi-form-button';
import FormField from '../../../shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '../../../shared/util/use-did-update-effect';
import styles from './forgot-password-screen.styles';

// 3. Importe a action do seu novo Slice
import { forgotPasswordRequest } from './forgot-password.reducer';

function ForgotPasswordScreen() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // 4. Selecionando o estado e preparando o dispatch
  const dispatch = useDispatch();
  const { fetching, error: reduxError } = useSelector((state) => state.forgotPassword);

  const validationSchema = Yup.object().shape({
    email: Yup.string().required().email().label('Email'),
  });

  const onSubmit = data => {
    setSuccess('');
    setError('');
    // 5. Disparando a action
    dispatch(forgotPasswordRequest(data.email));
  };

  useDidUpdateEffect(() => {
    if (!fetching) {
      if (reduxError) {
        setError(reduxError);
      } else {
        setSuccess('Password reset email sent');
      }
    }
  }, [fetching]);

  // 6. Referência do formulário usando useRef
  const formRef = useRef();

  return (
    <KeyboardAwareScrollView 
      contentContainerStyle={styles.container} 
      keyboardShouldPersistTaps="handled" 
      keyboardDismissMode="on-drag"
    >
      {!!error && <Text style={styles.errorText}>{error}</Text>}
      {!!success && <Text style={styles.successText}>{success}</Text>}
      
      <Form 
        initialValues={{ email: '' }} 
        validationSchema={validationSchema} 
        onSubmit={onSubmit} 
        ref={formRef}
      >
        <FormField
          name="email"
          label="Email"
          placeholder="Enter email"
          onSubmitEditing={() => formRef.current?.submitForm()}
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="username"
        />
        <FormButton title={'Reset Password'} />
      </Form>
    </KeyboardAwareScrollView>
  );
}

export default ForgotPasswordScreen;
