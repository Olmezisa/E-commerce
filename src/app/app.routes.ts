import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'welcome',
    loadComponent: () => import('./features/welcome/welcome.component').then(m => m.WelcomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  // Root redirect — must come BEFORE the guarded layout route
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { 
        path: 'dashboard', 
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) 
      },
      { 
        path: 'study-sessions', 
        loadComponent: () => import('./features/study-sessions/study-sessions.component').then(m => m.StudySessionsComponent) 
      },
      { 
        path: 'mock-exams', 
        loadComponent: () => import('./features/mock-exams/mock-exam-list/mock-exam-list.component').then(m => m.MockExamListComponent) 
      },
      { 
        path: 'mistakes', 
        loadComponent: () => import('./features/mistake-pool/mistake-list/mistake-list.component').then(m => m.MistakeListComponent) 
      },
      { 
        path: 'community', 
        loadComponent: () => import('./features/community/community-feed/community-feed.component').then(m => m.CommunityFeedComponent) 
      },
      { 
        path: 'community/create', 
        loadComponent: () => import('./features/community/create-post/create-post.component').then(m => m.CreatePostComponent) 
      },
      { 
        path: 'community/post/:id', 
        loadComponent: () => import('./features/community/post-detail/post-detail.component').then(m => m.PostDetailComponent) 
      },
      { 
        path: 'leaderboard', 
        loadComponent: () => import('./features/leaderboard/leaderboard.component').then(m => m.LeaderboardComponent) 
      },
      { 
        path: 'profile', 
        loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent) 
      },
      { 
        path: 'help', 
        loadComponent: () => import('./features/help/help.component').then(m => m.HelpComponent) 
      },
      // Protected Role-Based Routes
      { 
        path: 'moderator', 
        canActivate: [roleGuard],
        data: { roles: ['Admin', 'Moderator'] },
        loadComponent: () => import('./features/moderator/moderator.component').then(m => m.ModeratorComponent) 
      },
      { 
        path: 'admin', 
        canActivate: [roleGuard],
        data: { roles: ['Admin'] },
        loadComponent: () => import('./features/admin/admin.component').then(m => m.AdminComponent) 
      }
    ]
  },
  { path: '**', redirectTo: 'welcome' }
];
