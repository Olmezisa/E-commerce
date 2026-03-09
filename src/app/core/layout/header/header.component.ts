import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="app-header">
      <div class="header-left">
        <!-- Optional mobile menu toggle -->
      </div>
      <div class="header-right">
        <span class="user-greeting">Welcome, {{ userName }}</span>
        <button class="btn btn-secondary" (click)="onLogout()">Logout</button>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      height: 60px;
      padding: 0 2rem;
      background: white;
      border-bottom: 2px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .header-right {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .user-greeting {
      font-weight: 500;
    }
  `]
})
export class HeaderComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  get userName() {
    return this.authService.currentUserValue?.fullName || 'User';
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
