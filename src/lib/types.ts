export type User = {
  name: string;
  email: string;
  avatarUrl: string;
};

export type Lesson = {
  id: string;
  title: string;
  duration: number; // in minutes
  content: string;
  quiz: QuizQuestion[];
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  lessons: Lesson[];
  progress: number;
};

export type Stat = {
  label: string;
  value: string;
  icon: React.ElementType;
};

export type ProgressData = {
  month: string;
  score: number;
};
