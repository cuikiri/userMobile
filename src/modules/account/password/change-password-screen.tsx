import React, { useRef, useState } from 'react'; // 1. useRef para Refs e useState para estado local
import { Text } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux'; // 2. Hooks para Redux
import * as Yup from 'yup';

import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';
import styles from './change-password-screen.styles';

// 3. Importe a action do seu novo Slice de Change Password
import { changePasswordRequest } from '../password/change-password.reducer';

function ChangePasswordScreen() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const dispatch = useDispatch();
  
  // 4. Pegando o estado do Redux via Selector
  const { fetching, error: reduxError } = useSelector((state) => state.changePassword.fetching );

  const validationSchema = Yup.object().shape({
    currentPassword: Yup.string().required().label('Current Password'),
    newPassword: Yup.string().required().label('New Password'),
    confirmPassword: Yup.string().required().label('Confirm Password'),
  });

  const onSubmit = data => {
    setSuccess('');
    setError('');
    if (data.newPassword !== data.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    // 5. Disparando a action (passando como objeto para facilitar o Payload do RTK)
    dispatch(changePasswordRequest({ 
      currentPassword: data.currentPassword, 
      newPassword: data.newPassword 
    }));
  };

  useDidUpdateEffect(() => {
    if (!fetching) {
      if (reduxError) {
        setError(reduxError);
      } else {
        setSuccess('Password changed');
      }
    }
  }, [fetching]);

  // 6. Refs modernas com useRef
  const formRef = useRef<any>(null);
  const currentPasswordRef = useRef<any>(null);
  const newPasswordRef = useRef<any>(null);
  const confirmPasswordRef = useRef<any>(null);

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.container}
      testID="changePasswordScreen"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      {!!error && (
        <Text testID="changePasswordErrorMessage" style={styles.errorText}>
          {error}
        </Text>
      )}
      {!!success && (
        <Text testID="changePasswordSuccessMessage" style={styles.successText}>
          {success}
        </Text>
      )}
      
      <Form
        initialValues={{ currentPassword: '', confirmPassword: '', newPassword: '' }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        ref={formRef}
      >
        <FormField
          ref={currentPasswordRef}
          testID="currentPasswordInput"
          name="currentPassword"
          label="Current Password"
          placeholder="Enter current password"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={true}
          onSubmitEditing={() => newPasswordRef.current?.focus()}
          textContentType="password"
        />
        <FormField
          ref={newPasswordRef}
          testID="newPasswordInput"
          name="newPassword"
          label="New Password"
          placeholder="Enter new password"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={true}
          onSubmitEditing={() => confirmPasswordRef.current?.focus()}
          textContentType="password"
        />
        <FormField
          ref={confirmPasswordRef}
          testID="confirmPasswordInput"
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Enter new password"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={true}
          onSubmitEditing={() => formRef.current?.submitForm()}
          textContentType="password"
        />
        <FormButton testID="changePasswordSubmitButton" title={'Change Password'} />
      </Form>
    </KeyboardAwareScrollView>
  );
}

export default ChangePasswordScreen;
