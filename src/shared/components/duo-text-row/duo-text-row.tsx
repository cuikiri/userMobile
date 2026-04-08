import React from 'react';
import { Text, View } from 'react-native';

import styles from './duo-text-row.styles';

const DuoTextRow = (props: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{props.label}:</Text>
      <Text style={styles.value}> {props.value}</Text>
    </View>
  );
};

export default DuoTextRow;