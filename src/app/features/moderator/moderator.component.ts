import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModeratorMockService } from '../../core/services/moderator-mock.service';
import { CardComponent } from '../../shared/ui/card/card.component';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';

@Component({
  selector: 'app-moderator',
  standalone: true,
  imports: [CommonModule, CardComponent, BadgeComponent],
  template: `
    <div class="page-container">
      <div class="header-row">
        <div>
          <h2>Moderator Dashboard</h2>
          <p>Review community reports and keep the platform safe.</p>
        </div>
      </div>

      <app-card title="Reported Content Queue">
        <div class="table-responsive" *ngIf="(reports$ | async) as reports">
          
          <div class="empty-state" *ngIf="reports.length === 0">
            <p>Great job! The queue is empty.</p>
          </div>

          <table class="wire-table" *ngIf="reports.length > 0">
             <thead>
                <tr>
                   <th>Date</th>
                   <th>Report Type</th>
                   <th>Content Snippet</th>
                   <th>Reason</th>
                   <th>Status</th>
                   <th class="text-right">Actions</th>
                </tr>
             </thead>
             <tbody>
                <tr *ngFor="let rep of reports" [class.resolved]="rep.status === 'Resolved'">
                   <td class="whitespace-nowrap">{{ rep.dateReported | date:'shortDate' }}</td>
                   <td>
                      <app-badge [variant]="rep.type === 'Post' ? 'primary' : 'warning'">
                        {{ rep.type }}
                      </app-badge>
                   </td>
                   <td class="content-col">
                      <div class="author-name">{{ rep.authorName }} wrote:</div>
                      <div class="snippet">"{{ rep.contentSnippet }}"</div>
                   </td>
                   <td><span class="reason-text">{{ rep.reason }}</span></td>
                   <td>
                      <app-badge [variant]="rep.status === 'Pending' ? 'danger' : 'success'">
                        {{ rep.status }}
                      </app-badge>
                   </td>
                   <td class="actions-col text-right">
                      <div class="action-buttons" *ngIf="rep.status === 'Pending'">
                        <button class="btn btn-sm btn-danger" (click)="deleteContent(rep.id)">Delete</button>
                        <button class="btn btn-sm btn-warning" (click)="warnUser(rep.id)">Warn User</button>
                        <button class="btn btn-sm btn-secondary" (click)="ignoreReport(rep.id)">Ignore</button>
                      </div>
                      <span class="muted" *ngIf="rep.status !== 'Pending'">Actioned</span>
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

    .text-right { text-align: right; }
    .whitespace-nowrap { white-space: nowrap; }

    .table-responsive { width: 100%; overflow-x: auto; }
    .wire-table {
      width: 100%; border-collapse: collapse; text-align: left;
      
      th, td { padding: 1rem 1.5rem; border-bottom: 1px solid var(--border); vertical-align: middle; }
      th { font-weight: 700; color: var(--text-muted); background-color: #f8fafc; border-bottom: 2px solid var(--border); }
      tr:last-child td { border-bottom: none; }
    }

    .content-col { min-width: 250px; }
    .author-name { font-weight: 700; font-size: 0.85em; color: var(--text-muted); margin-bottom: 0.25rem; }
    .snippet { font-style: italic; color: var(--text-main); }
    
    .reason-text { font-weight: 600; font-size: 0.9em; }

    .actions-col { min-width: 220px; }
    .action-buttons {
      display: flex; gap: 0.5rem; justify-content: flex-end;
    }

    .btn-sm { padding: 0.4rem 0.75rem; font-size: 0.8rem; }
    .btn-danger { background: var(--danger); border-color: var(--danger); color: white; }
    .btn-warning { background: var(--warning); border-color: var(--warning); color: white; }
    
    .resolved { opacity: 0.6; background-color: #f8fafc; }
    .muted { color: var(--text-muted); font-style: italic; font-size: 0.9em; }

    .empty-state { text-align: center; padding: 3rem 1rem; color: var(--text-muted); font-weight: 600; }
  `]
})
export class ModeratorComponent {
  private modService = inject(ModeratorMockService);
  
  reports$ = this.modService.getReportedItems();

  deleteContent(id: string) {
    if(confirm('Are you sure you want to delete this content?')) {
      this.modService.deleteContent(id);
    }
  }

  warnUser(id: string) {
     if(confirm('Issue a formal warning to this user?')) {
       this.modService.warnUser(id);
     }
  }

  ignoreReport(id: string) {
    this.modService.ignoreReport(id);
  }
}
