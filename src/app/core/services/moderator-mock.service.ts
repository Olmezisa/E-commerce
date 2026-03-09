import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';
import { ReportedContent } from '../../shared/models/moderator.model';

@Injectable({
  providedIn: 'root'
})
export class ModeratorMockService {

  private reportedItems: ReportedContent[] = [
    {
      id: 'rep-1',
      type: 'Post',
      contentId: 'p-402',
      contentSnippet: 'I can sell you the answer key for tomorrow\'s mock exam...',
      authorId: 'u-55',
      authorName: 'RuleBreaker99',
      reportedByUserId: 'u-12',
      reason: 'Sharing prohibited material / cheating',
      status: 'Pending',
      dateReported: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: 'rep-2',
      type: 'Comment',
      contentId: 'c-88',
      contentSnippet: 'You are so stupid for asking this question.',
      authorId: 'u-103',
      authorName: 'ToxicUser',
      reportedByUserId: 'u-40',
      reason: 'Harassment / Disrespectful behavior',
      status: 'Pending',
      dateReported: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 'rep-3',
      type: 'Post',
      contentId: 'p-101',
      contentSnippet: 'Check out this totally unrelated cryptocurrency link...',
      authorId: 'u-900',
      authorName: 'SpamBot',
      reportedByUserId: 'u-10',
      reason: 'Spam / Advertising',
      status: 'Resolved',
      dateReported: new Date(Date.now() - 400000000).toISOString()
    }
  ];

  private reportsSubject = new BehaviorSubject<ReportedContent[]>(this.reportedItems);

  constructor() { }

  getReportedItems(): Observable<ReportedContent[]> {
    return this.reportsSubject.asObservable();
  }

  deleteContent(reportId: string) {
    this.updateStatus(reportId, 'Resolved');
    // In a real app we'd also delete the actual post/comment via the respective service
  }

  warnUser(reportId: string) {
    this.updateStatus(reportId, 'Reviewed');
    // Send mock warning down the wire
  }
  
  ignoreReport(reportId: string) {
     this.updateStatus(reportId, 'Resolved');
  }

  private updateStatus(reportId: string, newStatus: 'Reviewed' | 'Resolved') {
    this.reportedItems = this.reportedItems.map(item => 
      item.id === reportId ? { ...item, status: newStatus } : item
    );
    this.reportsSubject.next(this.reportedItems);
  }
}
