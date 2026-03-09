export interface MockExam {
  id: string;
  userId: string;
  name: string;
  date: string;
  results: {
    subject: string;
    correct: number;
    incorrect: number;
    blank: number;
    netScore: number;
  }[];
  totalNetScore: number;
}
