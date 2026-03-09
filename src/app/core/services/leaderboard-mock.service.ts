import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { LeaderboardUser } from '../../shared/models/leaderboard.model';

@Injectable({
  providedIn: 'root'
})
export class LeaderboardMockService {

  private mockLeaderboard: LeaderboardUser[] = [
    { id: 'u1', name: 'Ali S.', points: 15400, rank: 1, isCurrentUser: false, trend: 'up' },
    { id: 'u2', name: 'Zeynep B.', points: 14200, rank: 2, isCurrentUser: false, trend: 'same' },
    { id: 'u3', name: 'Mehmet K.', points: 13800, rank: 3, isCurrentUser: false, trend: 'down' },
    { id: 'u4', name: 'Ayşe Y.', points: 12100, rank: 4, isCurrentUser: false, trend: 'up' },
    { id: 'u5', name: 'Caner D.', points: 11500, rank: 5, isCurrentUser: false, trend: 'same' },
    // ... skipping some ranks for realism ...
    { id: 'mock-id-123', name: 'You (Student)', points: 1250, rank: 42, isCurrentUser: true, trend: 'up' },
    { id: 'u43', name: 'Kerem Y.', points: 1200, rank: 43, isCurrentUser: false, trend: 'down' },
    { id: 'u44', name: 'Elif N.', points: 1150, rank: 44, isCurrentUser: false, trend: 'same' }
  ];

  constructor() { }

  getGlobalRanking(): Observable<LeaderboardUser[]> {
    return of(this.mockLeaderboard).pipe(delay(400));
  }

  getDashboardPreview(): Observable<LeaderboardUser[]> {
    // Return Top 3 + Current User
    return of(this.mockLeaderboard.filter(u => u.rank <= 3 || u.isCurrentUser)).pipe(delay(300));
  }
}
