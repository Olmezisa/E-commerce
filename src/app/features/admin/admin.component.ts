import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminMockService } from '../../core/services/admin-mock.service';
import { CardComponent } from '../../shared/ui/card/card.component';
import { StatCardComponent } from '../../shared/ui/stat-card/stat-card.component';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, CardComponent, StatCardComponent, BadgeComponent],
  template: `
    <div class="page-container">
      <div class="header-row">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Supervise platform metrics and manage user authorization.</p>
        </div>
      </div>

      <!-- Overview Stats -->
      <div class="stats-grid mb-6" *ngIf="(stats$ | async) as stats">
        <app-stat-card 
          title="Total Users" 
          [value]="stats.totalUsers.toLocaleString()" 
          icon="👥" 
          variant="primary">
        </app-stat-card>
        <app-stat-card 
          title="Active Sessions" 
          [value]="stats.activeSessions.toLocaleString()" 
          icon="🟢" 
          variant="success">
        </app-stat-card>
        <app-stat-card 
          title="Total Posts" 
          [value]="stats.totalPosts.toLocaleString()" 
          icon="📝" 
          variant="neutral">
        </app-stat-card>
        <app-stat-card 
          title="Open Reports" 
          [value]="stats.unresolvedReports.toString()" 
          icon="⚠️" 
          variant="danger">
        </app-stat-card>
      </div>

      <!-- User Management Table -->
      <app-card title="User Management" className="mb-6 filter-card">
        
        <div class="filters-container mb-4">
           <div class="filter-group">
              <label>Search Users</label>
              <input type="text" class="ui-input" placeholder="Search by name or email..." 
                 (input)="onSearch($event)">
           </div>
           
           <div class="filter-group" style="max-width: 200px;">
              <label>Role Filter</label>
              <select class="ui-input" (change)="onRoleFilterChange($event)">
                 <option value="All">All Roles</option>
                 <option value="Student">Student</option>
                 <option value="Moderator">Moderator</option>
                 <option value="Admin">Admin</option>
              </select>
           </div>
        </div>

        <div class="table-responsive" *ngIf="(users$ | async) as users">
           <table class="wire-table">
              <thead>
                 <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th class="text-right">Actions</th>
                 </tr>
              </thead>
              <tbody>
                 <tr *ngIf="users.length === 0">
                    <td colspan="5" class="text-center empty-state">No users found matching filters.</td>
                 </tr>
                 <tr *ngFor="let user of users">
                    <td class="user-col">
                       <span class="user-name">{{ user.fullName }}</span>
                       <span class="user-email">{{ user.email }}</span>
                    </td>
                    <td>
                       <select class="ui-input role-select" [value]="user.role" (change)="modifyRole(user.id, $event)">
                          <option value="Student">Student</option>
                          <option value="Moderator">Moderator</option>
                          <option value="Admin">Admin</option>
                       </select>
                    </td>
                    <td>
                       <app-badge [variant]="getStatusTheme(user.status)">
                         {{ user.status }}
                       </app-badge>
                    </td>
                    <td class="whitespace-nowrap">{{ user.joinDate | date:'mediumDate' }}</td>
                    <td class="actions-col text-right">
                       <button class="btn btn-sm btn-outline-danger" 
                          *ngIf="user.status !== 'Banned'"
                          (click)="modifyStatus(user.id, 'Banned')">Ban</button>
                       <button class="btn btn-sm btn-outline-warning" 
                          *ngIf="user.status === 'Active'"
                          (click)="modifyStatus(user.id, 'Restricted')">Restrict</button>
                       <button class="btn btn-sm btn-outline-success" 
                          *ngIf="user.status !== 'Active'"
                          (click)="modifyStatus(user.id, 'Active')">Restore</button>
                    </td>
                 </tr>
              </tbody>
           </table>
        </div>
      </app-card>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    .header-row { margin-bottom: 2rem; }
    h2 { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--text-main); margin-top: 0; }
    p { color: var(--text-muted); margin: 0; }

    .mb-6 { margin-bottom: 1.5rem; }
    .mb-4 { margin-bottom: 1rem; }
    .text-right { text-align: right; }
    .text-center { text-align: center; }
    .whitespace-nowrap { white-space: nowrap; }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
    }

    .filters-container {
      display: flex; gap: 1.5rem; align-items: flex-end; flex-wrap: wrap;
      border-bottom: 1px solid var(--border);
      padding-bottom: 1.5rem;

      .filter-group {
        display: flex; flex-direction: column; flex: 1; min-width: 250px;
        label { font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.25rem; }
        select.ui-input, input.ui-input { padding: 0.5rem 0.75rem; }
      }
    }

    .table-responsive { width: 100%; overflow-x: auto; }
    .wire-table {
      width: 100%; border-collapse: collapse; text-align: left;
      
      th, td { padding: 1rem 1.5rem; border-bottom: 1px solid var(--border); vertical-align: middle; }
      th { font-weight: 700; color: var(--text-muted); background-color: #f8fafc; }
      tr:last-child td { border-bottom: none; }
    }

    .user-col { display: flex; flex-direction: column; gap: 0.25rem; }
    .user-name { font-weight: 700; color: var(--text-main); }
    .user-email { font-size: 0.85em; color: var(--text-muted); }

    .role-select { padding: 0.25rem 0.5rem; font-size: 0.85rem; width: auto; min-width: 120px; }

    .empty-state { padding: 3rem 1rem; color: var(--text-muted); font-weight: 600; }

    .actions-col { display: flex; gap: 0.5rem; justify-content: flex-end; border-bottom: none !important;}
    .actions-col { td { border-bottom: 1px solid var(--border) !important;} }

    .btn-sm { padding: 0.35rem 0.6rem; font-size: 0.75rem; font-weight: 600; }
    .btn-outline-danger { border: 1px solid var(--danger); color: var(--danger); background: transparent; }
    .btn-outline-danger:hover { background: var(--danger); color: white; }
    .btn-outline-warning { border: 1px solid var(--warning); color: #9a3412; background: transparent; }
    .btn-outline-warning:hover { background: var(--warning); color: white; }
    .btn-outline-success { border: 1px solid var(--success); color: var(--success); background: transparent; }
    .btn-outline-success:hover { background: var(--success); color: white; }
  `]
})
export class AdminComponent {
  private adminService = inject(AdminMockService);
  
  stats$ = this.adminService.getSystemStats();
  users$ = this.adminService.getFilteredUsers();

  getStatusTheme(status: string): 'warning' | 'primary' | 'danger' | 'success' | 'neutral' {
    switch(status) {
      case 'Active': return 'success';
      case 'Restricted': return 'warning';
      case 'Banned': return 'danger';
      default: return 'neutral';
    }
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.adminService.setSearchTerm(input.value);
  }

  onRoleFilterChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.adminService.setRoleFilter(select.value);
  }

  modifyRole(userId: string, event: Event) {
    const select = event.target as HTMLSelectElement;
    if(confirm('Are you sure you want to change this user\'s role?')) {
      this.adminService.updateUserRole(userId, select.value as 'Student' | 'Moderator' | 'Admin');
    } else {
      // Revert select visually if canceled
      select.value = Array.from(select.options).find(o => o.defaultSelected)?.value || select.value;
    }
  }

  modifyStatus(userId: string, newStatus: 'Active' | 'Banned' | 'Restricted') {
    if(confirm(`Are you sure you want to change user status to ${newStatus}?`)) {
      this.adminService.updateUserStatus(userId, newStatus);
    }
  }
}
