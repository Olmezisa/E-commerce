export interface StudySession {
  id: string;
  userId: string;
  subject: string;
  topic: string;
  durationMinutes: number;
  date: string;
  notes?: string;
}
