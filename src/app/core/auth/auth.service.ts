import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, Role } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor() {
    // Check local storage on startup
    const storedUser = localStorage.getItem('yks_user');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public login(email: string, role: Role = 'Student'): void {
    // Mock login, storing to local storage
    const mockUser: User = {
      id: 'mock-id-123',
      email: email,
      fullName: 'Mock User',
      role: role,
      points: 150
    };
    
    localStorage.setItem('yks_token', 'mock-jwt-token');
    localStorage.setItem('yks_user', JSON.stringify(mockUser));
    this.currentUserSubject.next(mockUser);
  }

  public logout(): void {
    localStorage.removeItem('yks_token');
    localStorage.removeItem('yks_user');
    this.currentUserSubject.next(null);
  }

  public getToken(): string | null {
    return localStorage.getItem('yks_token');
  }

  public isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
