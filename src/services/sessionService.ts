import AsyncStorage from '@react-native-async-storage/async-storage';

const SESSION_KEY = '@meal_firebase_auth_session';

export async function saveLocalSession(): Promise<void> {
  await AsyncStorage.setItem(SESSION_KEY, 'active');
}

export async function clearLocalSession(): Promise<void> {
  await AsyncStorage.removeItem(SESSION_KEY);
}

export async function getLocalSession(): Promise<boolean> {
  const session = await AsyncStorage.getItem(SESSION_KEY);

  return session === 'active';
}