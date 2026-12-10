import {
  API_ENDPOINTS,
  TWO_SALARIES_AUDIO_URL,
} from '../../../config/api';
import { apiRequest } from '../../../services/apiClient';
import type { AuthSession } from '../../auth/types/auth';
import type { Story } from '../types/story';

const TWO_SALARIES_STORY_ID = 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee';

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

function addConfiguredAudio(story: Story): Story {
  if (story.audioUrl || story.id !== TWO_SALARIES_STORY_ID) {
    return story;
  }

  return {
    ...story,
    audioUrl: TWO_SALARIES_AUDIO_URL,
  };
}

export async function fetchStories(): Promise<Story[]> {
  const response = await apiRequest<ApiResponse<Story[]>>(
    API_ENDPOINTS.stories
  );
  return response.data.map(addConfiguredAudio);
}

export async function fetchStory(id: string): Promise<Story> {
  const response = await apiRequest<ApiResponse<Story>>(
    `${API_ENDPOINTS.stories}?id=${encodeURIComponent(id)}`
  );
  return addConfiguredAudio(response.data);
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
