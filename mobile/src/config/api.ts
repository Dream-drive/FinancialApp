function requiredEnv(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const API_ENDPOINTS = {
  health: requiredEnv(
    process.env.EXPO_PUBLIC_API_HEALTH_URL,
    'EXPO_PUBLIC_API_HEALTH_URL'
  ),
  register: requiredEnv(
    process.env.EXPO_PUBLIC_API_REGISTER_URL,
    'EXPO_PUBLIC_API_REGISTER_URL'
  ),
  login: requiredEnv(
    process.env.EXPO_PUBLIC_API_LOGIN_URL,
    'EXPO_PUBLIC_API_LOGIN_URL'
  ),
  logout: requiredEnv(
    process.env.EXPO_PUBLIC_API_LOGOUT_URL,
    'EXPO_PUBLIC_API_LOGOUT_URL'
  ),
  learningPaths: requiredEnv(
    process.env.EXPO_PUBLIC_API_LEARNING_PATHS_URL,
    'EXPO_PUBLIC_API_LEARNING_PATHS_URL'
  ),
  progressSummary: requiredEnv(
    process.env.EXPO_PUBLIC_API_PROGRESS_SUMMARY_URL,
    'EXPO_PUBLIC_API_PROGRESS_SUMMARY_URL'
  ),
  learningProgress: requiredEnv(
    process.env.EXPO_PUBLIC_API_LEARNING_PROGRESS_URL,
    'EXPO_PUBLIC_API_LEARNING_PROGRESS_URL'
  ),
  profile: requiredEnv(
    process.env.EXPO_PUBLIC_API_PROFILE_URL,
    'EXPO_PUBLIC_API_PROFILE_URL'
  ),
  updateProfile: requiredEnv(
    process.env.EXPO_PUBLIC_API_UPDATE_PROFILE_URL,
    'EXPO_PUBLIC_API_UPDATE_PROFILE_URL'
  ),
  stories: requiredEnv(
    process.env.EXPO_PUBLIC_API_STORIES_URL,
    'EXPO_PUBLIC_API_STORIES_URL'
  ),
  storyProgress: requiredEnv(
    process.env.EXPO_PUBLIC_API_STORY_PROGRESS_URL,
    'EXPO_PUBLIC_API_STORY_PROGRESS_URL'
  ),
  quizzes: requiredEnv(
    process.env.EXPO_PUBLIC_API_QUIZZES_URL,
    'EXPO_PUBLIC_API_QUIZZES_URL'
  ),
  quizAttempts: requiredEnv(
    process.env.EXPO_PUBLIC_API_QUIZ_ATTEMPTS_URL,
    'EXPO_PUBLIC_API_QUIZ_ATTEMPTS_URL'
  ),
};

export const TWO_SALARIES_AUDIO_URL =
  process.env.EXPO_PUBLIC_TWO_SALARIES_AUDIO_URL || null;
