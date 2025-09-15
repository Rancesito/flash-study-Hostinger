export enum AppView {
  Home = 'Home',
  Flashcards = 'Flashcards',
  Summaries = 'Summaries',
  Tests = 'Tests',
  Homework = 'Homework',
  Premium = 'Premium',
  NeuroFlash = 'NeuroFlash',
}

export interface Flashcard {
  question: string;
  answer: string;
  visualHint?: string;
}

export interface Summary {
  brief: string;
  medium: string;
  detailed: string;
}

export type QuestionType = 'mcq' | 'tf' | 'fill';

export interface TestQuestion {
  question: string;
  type: QuestionType;
  options?: string[];
  correctAnswer: string;
}

export interface UserData {
    email: string;
    isPremium: boolean;
    credits: number;
    lastUsedDate: string;
}