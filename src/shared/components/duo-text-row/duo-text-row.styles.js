import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexDirection: 'row', // Alinha os filhos na horizontal
    alignItems: 'center', // Alinha verticalmente no centro
    padding: 1,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  value: {
    fontSize: 16,
  },
});