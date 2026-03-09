export interface SystemStats {
  totalUsers: number;
  activeSessions: number;
  totalPosts: number;
  unresolvedReports: number;
}

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  role: 'Student' | 'Moderator' | 'Admin';
  status: 'Active' | 'Banned' | 'Restricted';
  joinDate: string;
}
