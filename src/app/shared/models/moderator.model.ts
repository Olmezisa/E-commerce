export interface ReportedContent {
  id: string;
  type: 'Post' | 'Comment' | 'Message';
  contentId: string;
  contentSnippet: string;
  reportedByUserId: string;
  authorId: string;
  authorName: string;
  reason: string;
  status: 'Pending' | 'Reviewed' | 'Resolved';
  dateReported: string;
}
