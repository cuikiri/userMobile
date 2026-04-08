import FormField from '@/shared/components/form/jhi-form-field';
import { Ionicons } from '@expo/vector-icons'; // Certifique-se de ter instalado
import React, { forwardRef, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import styles from './password-input-styles';

const PasswordField = forwardRef((props, ref) => {
  const [secure, setSecure] = useState(true);

  return (
    <View >
      <FormField
        {...props}
        ref={ref}
        secureTextEntry={secure}
        // Estilo para dar espaço ao ícone à direita
      />
      <TouchableOpacity 
        style={styles.icon} 
        onPress={() => setSecure(!secure)}
      >
        <Ionicons 
          name={secure ? "eye-off" : "eye"} 
          size={22} 
          color="#888" 
        />
      </TouchableOpacity>
    </View>
  );
});

export default PasswordField;
