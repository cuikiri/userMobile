import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  
const isLogged = true;
  

  return (
    <Drawer>
      <Drawer.Screen name='index' options={{drawerLabel: 'Home', title: 'Home'}}/>
      <Drawer.Screen name='login' options={{drawerLabel: 'Login', title: 'Login'}}/>
      <Drawer.Screen name='register' options={{drawerLabel: 'Register', title: 'Register'}}/>
      <Drawer.Screen name='reset-password' options={{drawerLabel: 'Reset password', title: 'Reset password'}}/>
    </Drawer>
  );
}