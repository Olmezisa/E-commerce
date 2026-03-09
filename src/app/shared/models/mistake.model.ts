export interface Mistake {
  id: string;
  userId: string;
  subject: string;
  topic: string;
  description: string;
  imageUrl?: string;
  isResolved: boolean;
  dateAdded: string;
}

export type SubjectFilter = 'All' | 'Math' | 'Physics' | 'Chemistry' | 'Biology' | 'Turkish' | 'Science';
export type StatusFilter = 'All' | 'Active' | 'Resolved';
