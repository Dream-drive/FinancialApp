export type Story = {
  id: string;
  title: string;
  description: string;
  category: string;
  durationSeconds: number;
  audioUrl: string | null;
  content: string[];
};
