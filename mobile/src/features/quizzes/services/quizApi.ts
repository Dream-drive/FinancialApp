import { API_ENDPOINTS } from '../../../config/api';
import { apiRequest } from '../../../services/apiClient';
import type { AuthSession } from '../../auth/types/auth';
import type {
  QuizAnswer,
  QuizDetail,
  QuizResult,
  QuizSummary,
} from '../types/quiz';

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export async function fetchQuizzes(): Promise<QuizSummary[]> {
  const response = await apiRequest<ApiResponse<QuizSummary[]>>(
    API_ENDPOINTS.quizzes
  );
  return response.data;
}

export async function fetchQuiz(id: string): Promise<QuizDetail> {
  const response = await apiRequest<ApiResponse<QuizDetail>>(
    `${API_ENDPOINTS.quizzes}?id=${encodeURIComponent(id)}`
  );
  return response.data;
}

export async function submitQuiz(
  session: AuthSession,
  quizId: string,
  answers: QuizAnswer[]
): Promise<QuizResult> {
  const response = await apiRequest<ApiResponse<QuizResult>>(
    API_ENDPOINTS.quizAttempts,
    {
      method: 'POST',
      token: session.token,
      body: {
        quiz_id: quizId,
        answers: answers.map((answer) => ({
          question_id: answer.questionId,
          option_id: answer.optionId,
        })),
      },
    }
  );
  return response.data;
}
