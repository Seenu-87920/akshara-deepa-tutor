export interface Chapter {
  id: string;
  title: string;
  completed: boolean;
}

export interface Subject {
  id: string;
  title: string;
  chapters: Chapter[];
}

export interface UserProgress {
  completedChapters: string[]; // array of chapter IDs
  subjectMastery: Record<string, number>; // subject ID -> percentage (0-100)
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subjectId: string;
  chapterId: string;
}

export interface QuizResult {
  score: number;
  total: number;
  timestamp: number;
  subjectId: string;
}
