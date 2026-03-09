export interface LeaderboardUser {
  id: string;
  name: string;
  points: number;
  rank: number;
  isCurrentUser: boolean;
  avatarUrl?: string;
  trend: 'up' | 'down' | 'same';
}
