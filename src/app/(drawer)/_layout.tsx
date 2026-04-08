import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { TouchableOpacity } from 'react-native';

export default function DrawerLayout() {
  const isLogged = true;
  const router = useRouter(); // Hook do Expo Router

  return (
    <Drawer>
      <Drawer.Screen name='index' options={{drawerLabel: 'Home', title: 'Home'}}/>
      <Drawer.Screen name='change-password' options={{drawerLabel: 'Change password', title: 'Change password'}}/>
      <Drawer.Screen 
          name='(personal-data)' 
          options={{
            drawerLabel: 'Personal data', 
            title: 'Personal data',
            headerRight: () => (
              <TouchableOpacity
                onPress={
                 () => router.push({
                    pathname: '/(drawer)/(personal-data)/[personalId]/edit',
                    params: { personalId: 'undefined' }
                  }) 
                }
                style={{ marginRight: 15 }} // Add some margin
              >
                <MaterialIcons name="post-add" size={24} color="black" />
              </TouchableOpacity>
            ),
            }}
          />
      <Drawer.Screen name='settings' options={{drawerLabel: 'Settings', title: 'Settings'}}/>
      <Drawer.Screen name='logout' options={{drawerLabel: 'Logout', title: 'Logout'}}/>
    </Drawer>
  );
}