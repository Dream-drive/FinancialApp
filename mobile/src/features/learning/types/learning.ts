import type { Ionicons } from '@expo/vector-icons';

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
