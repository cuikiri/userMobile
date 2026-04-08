import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useRef, useState } from 'react';
import { Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';

export default React.forwardRef((props, ref) => {
  const { label, labelStyle, error, onChange, inputType, contentType, value, ...otherProps } = props;
  const [foto, setFoto] = useState('');
  const [fotoContentType, setFotoContentType] = useState('');
  const imageRef = useRef(null);
  const inputRef = useRef(null);
  

  const choosePhoto = async () => {
    // Pedir permissão ao clicar (mais moderno)
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      alert('Precisamos de permissão para acessar suas fotos!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      aspect: [4, 3],
      quality: 0.7, // Reduzir um pouco a qualidade ajuda no tamanho do Base64
      allowsEditing: true,
      base64: true,
    });

    // Correção: result.canceled (com um 'l') e acesso via assets[0]
    if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedImage = result.assets[0];
        const mime = selectedImage.mimeType; // Ex: "image/jpeg"
        const base64Data = selectedImage.base64;
        // Se você precisa do base64 para o backend:
        if (onChange) {
            onChange({ 
                base64: base64Data, 
                contentType: mime 
            }); 
        }
    }
  };

  const chooseCamera = async () => {
      // Pedir permissão ao clicar (mais moderno)
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        alert('Precisamos de permissão para acessar suas fotos!');
        return;
      }
  
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        aspect: [4, 3],
        quality: 0.7, // Reduzir um pouco a qualidade ajuda no tamanho do Base64
        allowsEditing: true,
        base64: true,
      });
  
      // Correção: result.canceled (com um 'l') e acesso via assets[0]
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedImage = result.assets[0];
        const mime = selectedImage.mimeType; // Ex: "image/jpeg"
        const base64Data = selectedImage.base64;
        // Se você precisa do base64 para o backend:
        if (onChange) {
          onChange({ 
                base64: base64Data, 
                contentType: mime 
            }); 
        }
      }
    };
  const imageSource = value
  ? { uri: value.startsWith('data:') ? value : `data:${contentType || 'image/jpeg'};base64,${value}` }
  : null;

  const removePhoto = () => {
    onChange('');
  };

  return (
    <View style={styles.container}>
      {/* if there's a label, render it */}
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
      
      <View style={styles.row}>
        <Button title="Photo" onPress={choosePhoto} />
        <Button title="Camera" onPress={chooseCamera} />
      </View>
      {/* render the base64 image or plain image input */}
      {value ? (
        <View>
          <MaterialIcons name="delete" size={24} color="red" onPress={removePhoto} style={styles.deleteIcon} />
          <Image
            ref={imageRef}
            style={[styles.imageSize, { borderColor: error ? '#fc6d47' : '#c0cbd3' }]}
            source={imageSource}
            {...otherProps}
          />
          <TextInput ref={inputRef} style={[styles.input, { borderColor: error ? '#fc6d47' : '#c0cbd3' }]} {...otherProps} />
        </View>
      ) : (
        <></>
      )}
      {/* if there's an error, render it */}
      {!!error && !!error.message && <Text style={styles.textError}>{error && error.message}</Text>}
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around', // Espaça os botões igualmente
    alignItems: 'center',
    padding: 2,
  },
  imageSize: {
    width: '100%',
    height: undefined,
    aspectRatio: 1,
  },
  container: {
    marginVertical: 8,
  },
  label: {
    paddingVertical: 5,
    fontSize: 16,
    fontWeight: 'bold',
  },
  textError: {
    color: '#fc6d47',
    fontSize: 14,
  },
  deleteIcon: {
    right: 0,
    top: -30,
    position: 'absolute',
  },
});
