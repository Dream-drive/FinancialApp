
import { API_ENDPOINTS } from '../../../config/api';
import type { LearningPath } from '../types/learning';

type LearningPathsResponse = {
  success: boolean;
  message: string;
  data?: LearningPath[];
};


export async function fetchLearningPaths(): Promise<LearningPath[]> {
  const response = await fetch(
    API_ENDPOINTS.learningPaths,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Server error (${response.status}). Please try again.`
    );
  }

  const result =
    (await response.json()) as LearningPathsResponse;

  if (!result.success || !Array.isArray(result.data)) {
    throw new Error(
      result.message || 'The server returned an invalid response.'
    );
  }

  return result.data;
}
