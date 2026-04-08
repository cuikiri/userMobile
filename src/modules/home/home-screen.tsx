import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Platform, ScrollView, Text, View } from 'react-native';
// 1. Importe o hook useSelector
import { useSelector } from 'react-redux';

import { Images } from '@/shared/themes';
import styles from './home-screen.styles';
import LearnMoreLinks from './learn-more-links.component.js';
// Se você tiver o arquivo de tipos da store (opcional mas recomendado)
// import { RootState } from '../../store/store'; 

export default function HomeScreen() {
  // 2. Acesse o estado diretamente com o hook
  // O seletor substitui o antigo mapStateToProps
  const account = useSelector((state: any) => state.account?.account);

  return (
    <View style={[styles.container, styles.mainContainer]} testID="homeScreen">
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={styles.scrollView}>
        <View style={styles.centered}>
          <Image source={Images.logoJhipster} style={styles.logo} />
          <Text style={styles.welcomeText}>userMobile</Text>
          <Text style={styles.welcomeText}>Welcome to your JHipster React Native app.</Text>
        </View>

        {account?.login ? (
          <View style={[styles.authContainer, styles.authContainerTrue]} testID="authDisplayTrue">
            <Text style={styles.authText}>
              <Ionicons name="checkmark-circle" size={22} color={'white'} style={{ position: 'absolute', marginLeft: -20 }} /> 
              You are signed in as {account.login}
            </Text>
          </View>
        ) : (
          <View style={[styles.authContainer, styles.authContainerFalse]} testID="authDisplayFalse">
            <Text style={styles.authText}>
              <Ionicons name="information-circle" size={22} color={'white'} style={{ position: 'absolute', marginLeft: -20 }} /> 
              You are not signed in.
            </Text>
          </View>
        )}

        <View style={styles.hairline} />

        {global.HermesInternal == null ? null : (
          <View style={styles.engine}>
            <Text style={styles.footer}>Engine: Hermes</Text>
          </View>
        )}

        <View style={styles.body}>
          <Text style={styles.sectionTitle}>Platform - {Platform.OS}</Text>
          
          {Platform.OS === 'android' && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Running on Android</Text>
              <Text style={styles.sectionDescription}>
                Run <Text style={styles.highlight}>adb reverse tcp:8080 tcp:8080</Text> to be able to connect to your JHipster backend.
              </Text>
            </View>
          )}

          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Make Some Changes</Text>
            <Text style={styles.sectionDescription}>
              Edit <Text style={styles.highlight}>app/modules/home/home-screen.js</Text> to change this screen.
            </Text>
          </View>

          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Learn More</Text>
          </View>
          <LearnMoreLinks />
        </View>
      </ScrollView>
    </View>
  );
}
