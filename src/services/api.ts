export const BASE_API_URL =
  import.meta.env.VITE_BASE_API_URL || 'http://localhost:3000/api';

export interface Lesson {
  id: string;
  title: string;
  description: string | null;
  progress: number; // 0-1
}

export interface LessonDetails {
  id: string;
  title: string;
  description: string | null;
  problems: Problem[];
}

export interface Problem {
  id: string;
  question: string;
  type: 'MULTIPLE_CHOICE' | 'INPUT';
  options: Option[];
}

export interface Option {
  id: string;
  option: string;
}

// export interface Answer {
//   problemId: string;
//   optionId?: string;
//   value?: number;
// }

type AnswerMultipleChoice = {
  problemId: string;
  optionId: string;
};

type AnswerInput = {
  problemId: string;
  value: number;
};

export type Answer = AnswerMultipleChoice | AnswerInput;

export interface SubmissionRequest {
  attemptId: string;
  answers: Answer[];
}

export interface SubmissionResponse {
  correctCount: number;
  earnedXP: number;
  newTotalXP: number;
  streak: {
    current: number;
    best: number;
  };
  lessonProgress: number;
  totalProblems: number;
}

export interface UserProfile {
  totalXP: number;
  currentStreak: number;
  bestStreak: number;
  progress: number;
  lessonCompleted: number;
  lessonNotStarted: number;
  lessonInProgress: number;
}

export const api = {
  async getLessons(): Promise<Lesson[]> {
    const res = await fetch(`${BASE_API_URL}/lessons`);
    return await res.json();
  },

  async getLesson(id: string): Promise<LessonDetails> {
    const res = await fetch(`${BASE_API_URL}/lessons/${id}`);
    const lesson = await res.json();
    return lesson;
  },

  async submitLesson(
    lessonId: string,
    submission: SubmissionRequest
  ): Promise<SubmissionResponse> {
    const res = await fetch(`${BASE_API_URL}/lessons/${lessonId}/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(submission),
    });

    return await res.json();
  },

  async getProfile(): Promise<UserProfile> {
    const res = await fetch(`${BASE_API_URL}/profile`);
    return await res.json();
  },
};
