import { inject, Injectable } from '@angular/core';
import { delay, map, of } from 'rxjs';
import { StudyMockService } from './study-mock.service';
import { LeaderboardMockService } from './leaderboard-mock.service';

@Injectable({ providedIn: 'root' })
export class DashboardMockService {
  private studyService = inject(StudyMockService);
  private leaderboardService = inject(LeaderboardMockService);
  
  getSummaryStats() {
    return this.studyService.getTotalStudyHoursThisWeek().pipe(
      map(hours => ({
        weeklyStudyHours: hours,
        studyStreakDays: 12,
        totalPoints: 1250,
        leaderboardRank: 42
      })),
      delay(300)
    );
  }

  getWeeklyStudyChart() {
    return of({
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Study Hours',
        data: [3.5, 4, 2, 5, 3.5, 6, 1.5]
      }]
    }).pipe(delay(400));
  }

  getWeakTopics() {
    return of([
      { subject: 'Math', topic: 'Derivatives', mistakeCount: 8, severity: 'high' },
      { subject: 'Physics', topic: 'Momentum', mistakeCount: 5, severity: 'medium' },
      { subject: 'Turkish', topic: 'Paragraphs', mistakeCount: 3, severity: 'low' }
    ]).pipe(delay(200));
  }

  getRecentSessions() {
    return this.studyService.getRecentSessions(3).pipe(
      map((sessions: any[]) => sessions.map((s: any) => ({
        id: s.id,
        subject: s.subject,
        topic: s.topic,
        duration: s.durationMinutes,
        date: s.date
      }))),
      delay(300)
    );
  }

  getLeaderboardPreview() {
    return this.leaderboardService.getDashboardPreview();
  }

  getReminders() {
    return of([
      { id: 'r1', type: 'mock_exam', message: 'Take weekly TYT trial', dueDate: 'Today' },
      { id: 'r2', type: 'mistake', message: 'Review Physics momentum mistakes', dueDate: 'Tomorrow' }
    ]);
  }
}
