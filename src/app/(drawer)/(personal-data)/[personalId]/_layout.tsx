import { Stack } from 'expo-router';

export default function StackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: 'Home' }}/>
      <Stack.Screen name="edit" options={{ title: 'Edit personal data' }}/>
      <Stack.Screen name="documento" options={{ title: 'Documento' }}/>
    </Stack>
  );
}
