export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  contributor?: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  showResult: boolean;
  userAnswers: (number | null)[];
  isAnswered: boolean;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface FunFact {
  title: string;
  content: string;
}
