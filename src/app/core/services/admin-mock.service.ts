import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable, of } from 'rxjs';
import { AdminUser, SystemStats } from '../../shared/models/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminMockService {

  private mockStats: SystemStats = {
    totalUsers: 14250,
    activeSessions: 1204,
    totalPosts: 34500,
    unresolvedReports: 12
  };

  private mockUsers: AdminUser[] = [
    { id: 'u1', fullName: 'Ali S.', email: 'ali@yks.com', role: 'Student', status: 'Active', joinDate: '2025-01-10T12:00:00Z' },
    { id: 'u2', fullName: 'Zeynep B.', email: 'zeynep@yks.com', role: 'Moderator', status: 'Active', joinDate: '2024-11-05T08:30:00Z' },
    { id: 'u3', fullName: 'Mehmet K.', email: 'mehmet@yks.com', role: 'Student', status: 'Restricted', joinDate: '2025-02-20T14:15:00Z' },
    { id: 'u4', fullName: 'Ayşe Y.', email: 'ayse@yks.com', role: 'Admin', status: 'Active', joinDate: '2024-06-15T09:00:00Z' },
    { id: 'u5', fullName: 'Caner D.', email: 'caner@yks.com', role: 'Student', status: 'Banned', joinDate: '2025-03-01T16:45:00Z' },
  ];

  private usersSubject = new BehaviorSubject<AdminUser[]>(this.mockUsers);
  private searchSubject = new BehaviorSubject<string>('');
  private roleFilterSubject = new BehaviorSubject<string>('All');

  constructor() { }

  getSystemStats(): Observable<SystemStats> {
    return of(this.mockStats);
  }

  setSearchTerm(term: string) { this.searchSubject.next(term); }
  setRoleFilter(role: string) { this.roleFilterSubject.next(role); }

  getFilteredUsers(): Observable<AdminUser[]> {
    return combineLatest([
      this.usersSubject.asObservable(),
      this.searchSubject.asObservable(),
      this.roleFilterSubject.asObservable()
    ]).pipe(
      map(([users, search, role]) => {
        let filtered = users;
        
        if (role !== 'All') {
          filtered = filtered.filter(u => u.role === role);
        }

        if (search.trim()) {
          const term = search.toLowerCase();
          filtered = filtered.filter(u => 
            u.fullName.toLowerCase().includes(term) || 
            u.email.toLowerCase().includes(term)
          );
        }

        return filtered;
      })
    );
  }

  updateUserRole(id: string, newRole: 'Student' | 'Moderator' | 'Admin') {
    this.mockUsers = this.mockUsers.map(u => u.id === id ? { ...u, role: newRole } : u);
    this.usersSubject.next(this.mockUsers);
  }

  updateUserStatus(id: string, newStatus: 'Active' | 'Banned' | 'Restricted') {
    this.mockUsers = this.mockUsers.map(u => u.id === id ? { ...u, status: newStatus } : u);
    this.usersSubject.next(this.mockUsers);
  }
}
