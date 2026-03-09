import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaderboardMockService } from '../../core/services/leaderboard-mock.service';
import { CardComponent } from '../../shared/ui/card/card.component';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule, CardComponent, BadgeComponent],
  template: `
    <div class="page-container">
      <div class="header-row">
        <div>
          <h2>Global Leaderboard</h2>
          <p>Compete with peers by studying consistently and resolving mock mistakes.</p>
        </div>
      </div>

      <app-card title="Top Students">
         <div class="table-responsive" *ngIf="(rankings$ | async) as rankings">
            <table class="wire-table">
               <thead>
                  <tr>
                     <th>Rank</th>
                     <th>Student</th>
                     <th class="text-right">Points</th>
                     <th class="text-center">Trend</th>
                  </tr>
               </thead>
               <tbody>
                  <tr *ngFor="let user of rankings" [class.highlight]="user.isCurrentUser">
                     <td class="rank-col">
                        <span class="rank-number">#{{ user.rank }}</span>
                     </td>
                     <td class="name-col">
                        <span class="user-avatar">{{ user.name.charAt(0) }}</span>
                        <span class="user-name">{{ user.name }}</span>
                        <app-badge *ngIf="user.isCurrentUser" variant="primary" style="margin-left: 0.5rem">You</app-badge>
                     </td>
                     <td class="points-col text-right">
                        <span>{{ user.points | number }}</span>
                     </td>
                     <td class="trend-col text-center">
                        <span *ngIf="user.trend === 'up'" class="trend-up">▲</span>
                        <span *ngIf="user.trend === 'down'" class="trend-down">▼</span>
                        <span *ngIf="user.trend === 'same'" class="trend-same">-</span>
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
      </app-card>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 900px; margin: 0 auto; }
    .header-row { margin-bottom: 2rem; }
    h2 { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--text-main); margin-top: 0; }
    p { color: var(--text-muted); margin: 0; }

    .text-right { text-align: right; }
    .text-center { text-align: center; }

    /* Wireframe Table Global Styles Override for Rankings */
    .table-responsive { width: 100%; overflow-x: auto; }
    .wire-table {
      width: 100%; border-collapse: collapse; text-align: left;
      
      th, td { padding: 1rem 1.5rem; border-bottom: 1px solid var(--border); }
      th { font-weight: 700; color: var(--text-muted); background-color: #f8fafc; border-bottom: 2px solid var(--border); }
      tr:last-child td { border-bottom: none; }
      
      tr.highlight {
         background-color: #f1f5f9;
         td { border-bottom: 2px solid var(--primary); border-top: 2px solid var(--primary); font-weight: 700; }
      }
    }

    .rank-number { font-weight: 800; color: var(--text-muted); font-size: 1.125rem; }
    
    .name-col { display: flex; align-items: center; gap: 0.75rem; }
    .user-avatar { 
      width: 32px; height: 32px; background: var(--text-main); color: white; 
      display: flex; align-items: center; justify-content: center; 
      border-radius: 50%; font-weight: 700; font-size: 0.85rem; 
    }
    .user-name { font-weight: 600; }

    .points-col span { font-weight: 800; color: var(--primary); font-size: 1.125rem; }

    .trend-up { color: var(--success); font-weight: 800; }
    .trend-down { color: var(--danger); font-weight: 800; }
    .trend-same { color: var(--text-muted); font-weight: 800; }

    tr:nth-child(1) .rank-number { color: #eab308; font-size: 1.5rem; } /* Gold */
    tr:nth-child(2) .rank-number { color: #94a3b8; font-size: 1.25rem; } /* Silver */
    tr:nth-child(3) .rank-number { color: #b45309; font-size: 1.25rem; } /* Bronze */
  `]
})
export class LeaderboardComponent {
  private leaderboardService = inject(LeaderboardMockService);

  rankings$ = this.leaderboardService.getGlobalRanking();
}
