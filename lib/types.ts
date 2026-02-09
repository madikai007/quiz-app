export type Subject = "informatics" | "physics";
export type Difficulty = "easy" | "medium" | "hard";

export type QuizQuestion = {
  id: string;
  subject: Subject;
  topic: string;
  difficulty: Difficulty;
  text: string;
  options: string[];
  correctIndex: number;
  explanation?: string | null;
};

export type LeaderboardEntry = {
  userId: string;
  nickname: string;
  score: number;
};

export type StoredResult = {
  userId: string;
  nickname: string;
  subject: Subject;
  score: number;
  correctCount: number;
  totalCount: number;
  durationSec: number;
  finishedAt: string;
};
