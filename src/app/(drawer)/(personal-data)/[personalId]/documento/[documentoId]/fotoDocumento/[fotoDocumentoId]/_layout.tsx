import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: 'Home' }}/>
      <Stack.Screen name="edit" options={{ title: 'Edit Foto Documento' }}/>
    </Stack>
  );
}
