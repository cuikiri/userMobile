import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import * as SplashScreen from 'expo-splash-screen';
import * as React from 'react';
import { AppState, useWindowDimensions } from 'react-native';

// import screens
import ForgotPasswordScreen from '../modules/account/password-reset/forgot-password-screen';
import ChangePasswordScreen from '../modules/account/password/change-password-screen';
import RegisterScreen from '../modules/account/register/register-screen';
import SettingsScreen from '../modules/account/settings/settings-screen';
import HomeScreen from '../modules/home/home-screen';
import LoginScreen from '../modules/login/login-screen';

import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { isReadyRef, navigationRef } from './nav-ref';

export const drawerScreens = [
  {
    name: 'Home',
    component: HomeScreen,
    auth: null,
  },
  {
    name: 'Login',
    route: 'login',
    component: LoginScreen,
    auth: false,
  },
  {
    name: 'Settings',
    route: 'settings',
    component: SettingsScreen,
    auth: true,
  },
  {
    name: 'Register',
    route: 'register',
    component: RegisterScreen,
    auth: false,
  },
  {
    name: 'Forgot Password',
    route: 'reset-password',
    component: ForgotPasswordScreen,
    auth: false,
  },
  {
    name: 'Change Password',
    route: 'change-password',
    component: ChangePasswordScreen,
    auth: true,
  },
];

export const getDrawerRoutes = () => {
  const routes = {};
  drawerScreens.forEach(screen => {
    if (screen.route) {
      routes[screen.name] = screen.route;
    }
  });
  return routes;
};

const getScreens = props => {
  const isAuthed = props.account !== null;
  return drawerScreens.map((screen, index) => {
    if (screen.auth === null || screen.auth === undefined) {
      return <Drawer.Screen name={screen.name} component={screen.component} options={screen.options} key={index} />;
    } else if (screen.auth === isAuthed) {
      return <Drawer.Screen name={screen.name} component={screen.component} options={screen.options} key={index} />;
    }
    return null;
  });
};

function HomeNavContainer(props) {
  const { loaded, getAccount } = props;
  const lastAppState = 'active';

  React.useEffect(() => {
    return () => {
      isReadyRef.current = false;
    };
  }, []);

  React.useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  React.useEffect(() => {
    const handleChange = nextAppState => {
      if (lastAppState.match(/inactive|background/) && nextAppState === 'active') {
        getAccount();
      }
    };
    const sub = AppState.addEventListener('change', handleChange);
    return () => sub.remove();
  }, [getAccount]);

  useReduxDevToolsExtension(navigationRef);

  const dimensions = useWindowDimensions();
  return (
    <GestureHandlerRootView>
      <Drawer>
        {getScreens(props)}
      </Drawer>
    </GestureHandlerRootView>
  );
}
/*

return !loaded ? (
    <View>
      <Text>Loading...</Text>
    </View>
  ) : (
    <GestureHandlerRootView>
      <Drawer>
        {getScreens(props)}
      </Drawer>
    </GestureHandlerRootView>
  );
const mapStateToProps = state => {
  return {
    loaded: state.appState.rehydrationComplete,
    account: state.account.account,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    getAccount: () => dispatch(AccountActions.accountRequest()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeNavContainer);
*/
export default HomeNavContainer;