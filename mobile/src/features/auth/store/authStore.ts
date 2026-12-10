import * as SecureStore from 'expo-secure-store';
import type { AuthSession } from '../types/auth';

const SESSION_KEY = 'financial-edutainment-auth';

export async function getAuthSession(): Promise<AuthSession | null> {
  const value = await SecureStore.getItemAsync(SESSION_KEY);
  return value ? JSON.parse(value) as AuthSession : null;
}

export async function saveAuthSession(session: AuthSession): Promise<void> {
  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
}

export async function clearAuthSession(): Promise<void> {
  await SecureStore.deleteItemAsync(SESSION_KEY);
}
