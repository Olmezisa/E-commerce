import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="sidebar">
      <div class="brand">
        <h3>YKS Coaching</h3>
        <span class="role-badge">{{ userRole }}</span>
      </div>
      
      <ul class="nav-links">
        <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
        <li><a routerLink="/study-sessions" routerLinkActive="active">Study Sessions</a></li>
        <li><a routerLink="/mock-exams" routerLinkActive="active">Mock Exams</a></li>
        <li><a routerLink="/mistakes" routerLinkActive="active">Mistake Pool</a></li>
        <li><a routerLink="/community" routerLinkActive="active">Community</a></li>
        <li><a routerLink="/leaderboard" routerLinkActive="active">Leaderboard</a></li>
        <li><a routerLink="/profile" routerLinkActive="active">Profile</a></li>
        <li><a routerLink="/help" routerLinkActive="active">Help / FAQ</a></li>
        
        <li *ngIf="userRole === 'Admin' || userRole === 'Moderator'">
          <a routerLink="/moderator" routerLinkActive="active">Moderation Panel</a>
        </li>
        
        <li *ngIf="userRole === 'Admin'">
          <a routerLink="/admin" routerLinkActive="active">Admin Panel</a>
        </li>
      </ul>
    </nav>
  `,
  styles: [`
    .sidebar {
      width: 250px;
      height: 100vh;
      background: white;
      border-right: 2px solid var(--border);
      padding: 2rem;
      display: flex;
      flex-direction: column;
      position: sticky;
      top: 0;
    }
    .brand {
      margin-bottom: 2rem;
      h3 { margin: 0; font-size: 1.5rem; font-weight: 800; }
      .role-badge {
        display: inline-block;
        font-size: 0.75rem;
        background: #e2e8f0;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        margin-top: 0.5rem;
      }
    }
    .nav-links {
      list-style: none;
      padding: 0;
      margin: 0;
      flex-grow: 1;

      li { margin-bottom: 0.5rem; }
      a {
        display: block;
        padding: 0.75rem 1rem;
        color: var(--text-main);
        text-decoration: none;
        border-radius: var(--radius);
        font-weight: 500;
        transition: all 0.2s;

        &:hover { background: #f1f5f9; }
        &.active {
          background: var(--primary);
          color: white;
        }
      }
    }
  `]
})
export class SidebarComponent {
  private authService = inject(AuthService);

  get userRole() {
    return this.authService.currentUserValue?.role;
  }
}
