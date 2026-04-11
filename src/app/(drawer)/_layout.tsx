import { logoutRequest } from '@/modules/login/login.reducer';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';

export default function DrawerLayout() {
  const isLogged = true;
  const router = useRouter(); // Hook do Expo Router
  const dispatch = useDispatch();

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
      <Drawer.Screen 
        name='logout' 
        options={{drawerLabel: 'Logout', title: 'Logout'}}
        listeners={({ navigation }) => ({
            drawerItemPress: (e) => {
              // Prevent default navigation if you only want the function to run
              e.preventDefault(); 
              
              // Execute your custom function
              dispatch(logoutRequest());

              router.push('/(auth)');
            },
          })}
    />
    </Drawer>
  );
}