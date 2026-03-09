import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { StudySession } from '../../shared/models/study.model';

@Injectable({
  providedIn: 'root'
})
export class StudyMockService {
  
  // Initial Mock Data
  private sessions: StudySession[] = [
    { id: '1', userId: 'mock-id-123', subject: 'Math', topic: 'Integrals', durationMinutes: 120, date: new Date().toISOString() },
    { id: '2', userId: 'mock-id-123', subject: 'Chemistry', topic: 'Organic', durationMinutes: 90, date: new Date(Date.now() - 86400000).toISOString() },
    { id: '3', userId: 'mock-id-123', subject: 'Biology', topic: 'Cells', durationMinutes: 60, date: new Date(Date.now() - 172800000).toISOString() }
  ];

  private sessionsSubject = new BehaviorSubject<StudySession[]>(this.sessions);
  public sessions$ = this.sessionsSubject.asObservable();

  constructor() {}

  getSessions(): Observable<StudySession[]> {
    return this.sessions$;
  }

  getSessionById(id: string): StudySession | undefined {
    return this.sessionsSubject.value.find(s => s.id === id);
  }

  addSession(session: Omit<StudySession, 'id' | 'userId'>) {
    const newSession: StudySession = {
      ...session,
      id: Math.random().toString(36).substring(2, 9),
      userId: 'mock-id-123'
    };
    
    this.sessions = [newSession, ...this.sessions];
    this.sessionsSubject.next(this.sessions);
  }

  updateSession(id: string, updates: Partial<StudySession>) {
    this.sessions = this.sessions.map(s => 
      s.id === id ? { ...s, ...updates } : s
    );
    this.sessionsSubject.next(this.sessions);
  }

  deleteSession(id: string) {
    this.sessions = this.sessions.filter(s => s.id !== id);
    this.sessionsSubject.next(this.sessions);
  }

  // Derived metrics for Dashboard
  getRecentSessions(limit: number = 3): Observable<StudySession[]> {
    return this.sessions$.pipe(
      map(sessions => sessions.slice(0, limit))
    );
  }

  getTotalStudyHoursThisWeek(): Observable<number> {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    return this.sessions$.pipe(
      map(sessions => {
        const weeklySessions = sessions.filter(s => new Date(s.date) >= oneWeekAgo);
        const totalMinutes = weeklySessions.reduce((total, s) => total + s.durationMinutes, 0);
        return +(totalMinutes / 60).toFixed(1);
      })
    );
  }
}
