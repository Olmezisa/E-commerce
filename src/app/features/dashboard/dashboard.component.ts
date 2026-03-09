import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardMockService } from '../../core/services/dashboard-mock.service';
import { CardComponent } from '../../shared/ui/card/card.component';
import { StatCardComponent } from '../../shared/ui/stat-card/stat-card.component';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardComponent, StatCardComponent, BadgeComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  private dashboardService = inject(DashboardMockService);

  summary$ = this.dashboardService.getSummaryStats();
  chartData$ = this.dashboardService.getWeeklyStudyChart();
  weakTopics$ = this.dashboardService.getWeakTopics();
  recentSessions$ = this.dashboardService.getRecentSessions();
  leaderboard$ = this.dashboardService.getLeaderboardPreview();
  reminders$ = this.dashboardService.getReminders();
}
