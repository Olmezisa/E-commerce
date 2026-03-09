export interface UserMeta {
  id: string;
  name: string;
  avatarUrl?: string;
  reputationPoints: number;
}

export interface Comment {
  id: string;
  author: UserMeta;
  content: string;
  dateAdded: string;
  upvotes: number;
  isAcceptedAnswer?: boolean;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: UserMeta;
  dateAdded: string;
  tags: string[];
  upvotes: number;
  comments: Comment[];
  category: 'Question' | 'Discussion' | 'Resource';
}
