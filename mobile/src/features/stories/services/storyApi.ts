import { API_ENDPOINTS } from '../../../config/api';
import { apiRequest } from '../../../services/apiClient';
import type { AuthSession } from '../../auth/types/auth';
import type { Story } from '../types/story';

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export async function fetchStories(): Promise<Story[]> {
  const response = await apiRequest<ApiResponse<Story[]>>(
    API_ENDPOINTS.stories
  );
  return response.data;
}

export async function fetchStory(id: string): Promise<Story> {
  const response = await apiRequest<ApiResponse<Story>>(
    `${API_ENDPOINTS.stories}?id=${encodeURIComponent(id)}`
  );
  return response.data;
}

export async function saveStoryProgress(
  session: AuthSession,
  storyId: string,
  positionSeconds: number
): Promise<void> {
  await apiRequest<ApiResponse<unknown>>(API_ENDPOINTS.storyProgress, {
    method: 'POST',
    token: session.token,
    body: {
      story_id: storyId,
      position_seconds: Math.max(0, Math.floor(positionSeconds)),
      completed: true,
    },
  });
}
