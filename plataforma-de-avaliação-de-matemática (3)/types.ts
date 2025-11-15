
export interface Question {
  id: number;
  question: string;
  options: { [key: string]: string };
  correctAnswer: string;
  points: number;
  explanation: string;
}

export type SelectedAnswers = {
  [key: number]: string;
};
