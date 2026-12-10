import { API_ENDPOINTS } from '../../../config/api';
import type { AuthSession } from '../../auth/services/authSession';

export type LearningProgress = {
  percentage: number;
  lessons_completed: number;
  stories_listened: number;
  quizzes_completed: number;
  total_lessons: number;
};

type ProgressResponse = {
  success: boolean;
  message: string;
  data?: LearningProgress;
};

export async function fetchLearningProgress(
  session: AuthSession
): Promise<LearningProgress> {
  const response = await fetch(
    API_ENDPOINTS.progressSummary,
    {
      headers: {
        Authorization: `Bearer ${session.token}`,
        Accept: 'application/json',
      },
    }
  );

  const result = await response.json() as ProgressResponse;

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.message || 'Unable to load learning progress.');
  }

  return result.data;
}

export async function updateLearningProgress(
  session: AuthSession,
  lessonId: string,
  status: 'not_started' | 'in_progress' | 'completed',
  progressPercent: number
): Promise<LearningProgress> {
  const response = await fetch(
    API_ENDPOINTS.learningProgress,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${session.token}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        lesson_id: lessonId,
        status,
        progress_percent: progressPercent,
      }),
    }
  );

  const result = await response.json() as ProgressResponse;

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.message || 'Unable to save learning progress.');
  }

  return result.data;
}
