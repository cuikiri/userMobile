import createStore from '@/shared/reducers';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import * as React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';

const store = createStore();

export default function RootLayout() {
  const [displayApp, setDisplayApp] = React.useState(false);
    React.useEffect(() => {
      if (!displayApp) {
        SplashScreen.preventAutoHideAsync()
          .then(() => setDisplayApp(true))
          .catch(() => setDisplayApp(true));
      }
    }, [displayApp, setDisplayApp]);
  
    return displayApp ? (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Provider store={store}>
          <Stack screenOptions={{headerShown: false}}/>      
        </Provider>
      </GestureHandlerRootView>
    ) : null;

}
