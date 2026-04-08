import { StyleSheet } from 'react-native';

import { ApplicationStyles } from '@/shared/themes';

export default StyleSheet.create({
  ...ApplicationStyles.screen,
  icon: {
    position: 'absolute',
    right: 15,
    top: 48, // Ajuste esse valor conforme o label do seu FormField
    zIndex: 1,
  },
});
