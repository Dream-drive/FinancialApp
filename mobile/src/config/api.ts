function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const API_ENDPOINTS = {
  health: requiredEnv('EXPO_PUBLIC_API_HEALTH_URL'),
  register: requiredEnv('EXPO_PUBLIC_API_REGISTER_URL'),
  login: requiredEnv('EXPO_PUBLIC_API_LOGIN_URL'),
  logout: requiredEnv('EXPO_PUBLIC_API_LOGOUT_URL'),
  learningPaths: requiredEnv('EXPO_PUBLIC_API_LEARNING_PATHS_URL'),
  progressSummary: requiredEnv(
    'EXPO_PUBLIC_API_PROGRESS_SUMMARY_URL'
  ),
  learningProgress: requiredEnv(
    'EXPO_PUBLIC_API_LEARNING_PROGRESS_URL'
  ),
  profile: requiredEnv('EXPO_PUBLIC_API_PROFILE_URL'),
  updateProfile: requiredEnv(
    'EXPO_PUBLIC_API_UPDATE_PROFILE_URL'
  ),
};

export const TWO_SALARIES_AUDIO_URL =
  process.env.EXPO_PUBLIC_TWO_SALARIES_AUDIO_URL || null;
