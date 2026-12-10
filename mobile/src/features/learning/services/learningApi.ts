
import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL } from '../../../config/api';

export type Lesson = {
  id: string;
  title: string;
  duration: number;
  description: string;
  objectives: string[];
  content: string[];
};

export type LearningPath = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  outcomes: string[];
  lessons: Lesson[];
};

type LearningPathsResponse = {
  success: boolean;
  message: string;
  data?: LearningPath[];
};


export async function fetchLearningPaths(): Promise<LearningPath[]> {
  const response = await fetch(
    `${API_BASE_URL}/index.php/api/learning-paths`,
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
