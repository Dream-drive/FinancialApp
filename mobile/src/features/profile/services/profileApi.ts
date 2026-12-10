import { API_ENDPOINTS } from '../../../config/api';
import type { AuthSession } from '../../auth/types/auth';
import type { UserProfile } from '../types/profile';

type ProfileResponse = {
  success: boolean;
  message: string;
  data?: UserProfile;
};

export async function fetchProfile(
  session: AuthSession
): Promise<UserProfile> {
  const response = await fetch(API_ENDPOINTS.profile, {
    headers: {
      Authorization: `Bearer ${session.token}`,
      Accept: 'application/json',
    },
  });

  const result = await response.json() as ProfileResponse;

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.message || 'Unable to load profile.');
  }

  return result.data;
}

export async function updateProfile(
  session: AuthSession,
  fullName: string
): Promise<UserProfile> {
  const response = await fetch(API_ENDPOINTS.updateProfile, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${session.token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ full_name: fullName }),
  });

  const result = await response.json() as ProfileResponse;

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.message || 'Unable to update profile.');
  }

  return result.data;
}
