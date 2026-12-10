export type QuizSummary = {
  id: string;
  title: string;
  description: string;
  passingScore: number;
  questionCount: number;
};

export type QuizOption = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: QuizOption[];
};

export type QuizDetail = QuizSummary & {
  questions: QuizQuestion[];
};

export type QuizAnswer = {
  questionId: string;
  optionId: string;
};

export type QuizReviewItem = {
  questionId: string;
  question: string;
  selectedOptionId: string;
  selectedOptionText: string;
  correctOptionId: string;
  correctOptionText: string;
  isCorrect: boolean;
  explanation: string;
};

export type QuizResult = {
  quizId: string;
  score: number;
  passed: boolean;
  correctCount: number;
  totalQuestions: number;
  passingScore: number;
  review: QuizReviewItem[];
};
