import { API_ENDPOINTS } from '../../../config/api';
import { apiRequest } from '../../../services/apiClient';
import type { AuthSession, SessionUser } from '../types/auth';

type AuthResponse = {
  success: boolean;
  message: string;
  data?: {
    token?: string;
    user?: SessionUser;
  };
};

async function authenticate(
  endpoint: string,
  body: Record<string, string>
): Promise<AuthSession> {
  const response = await apiRequest<AuthResponse>(endpoint, {
    method: 'POST',
    body,
  });

  if (!response.data?.token || !response.data.user) {
    throw new Error('The server returned an invalid authentication response.');
  }

  return {
    token: response.data.token,
    user: response.data.user,
  };
}

export function login(email: string, password: string): Promise<AuthSession> {
  return authenticate(API_ENDPOINTS.login, { email, password });
}

export function register(
  fullName: string,
  email: string,
  password: string
): Promise<AuthSession> {
  return authenticate(API_ENDPOINTS.register, {
    full_name: fullName,
    email,
    password,
  });
}

export async function logout(token: string): Promise<void> {
  await apiRequest<AuthResponse>(API_ENDPOINTS.logout, {
    method: 'POST',
    token,
  });
}
