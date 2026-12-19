const API_BASE_URL = 'http://10.101.30.147/financialapp-api';

export type SimulationCategory = {
  label: string;
  amount: number;
  kind: 'expense' | 'savings';
};

export type SimulationAttempt = {
  id: number;
  attempt_number: number;
  monthly_income: number;
  planned_expenses: number;
  planned_savings: number;
  total_allocated: number;
  remaining_balance: number;
  savings_percentage: number;
  categories: SimulationCategory[];
  created_at: string;
};

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T | null;
};

export async function saveSimulationAttempt(
  userId: number,
  lessonId: number,
  monthlyIncome: number,
  categories: SimulationCategory[],
): Promise<SimulationAttempt> {

  if (!userId || !lessonId) {
    throw new Error('A valid user and lesson are required.');
  }

  const response = await fetch(
    `${API_BASE_URL}/save_simulation.php`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        user_id: userId,
        lesson_id: lessonId,
        monthly_income: monthlyIncome,
        categories,
      }),
    },
  );

  const result: ApiResponse<SimulationAttempt> = await response.json();

  if (!response.ok || !result.success || !result.data) {
    throw new Error(result.message || 'Could not save your budget.');
  }

  return result.data;
}

export async function getSimulationHistory(
  userId: number,
  lessonId: number,
): Promise<SimulationAttempt[]> {

  if (!userId || !lessonId) {
    throw new Error('A valid user and lesson are required.');
  }

  const url =
    `${API_BASE_URL}/get_simulation_history.php` +
    `?user_id=${encodeURIComponent(userId)}` +
    `&lesson_id=${encodeURIComponent(lessonId)}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  const result = await response.json() as ApiResponse<{
    total_attempts: number;
    attempts: SimulationAttempt[];
  }>;

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not retrieve budget history.');
  }

  return result.data?.attempts ?? [];
}