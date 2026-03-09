export type Role = 'Student' | 'Moderator' | 'Teacher' | 'Admin';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  points: number;
}
