import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExamMockService } from '../../../core/services/exam-mock.service';
import { BarChartComponent } from '../../../shared/reusable/bar-chart/bar-chart.component';
import { CardComponent } from '../../../shared/ui/card/card.component';
import { MockExamsComponent } from '../mock-exams.component'; // Form View

@Component({
  selector: 'app-mock-exam-list',
  standalone: true,
  imports: [CommonModule, BarChartComponent, CardComponent, MockExamsComponent],
  template: `
    <div class="page-container">
      <div class="header-row">
        <div>
          <h2>Mock Exams</h2>
          <p>Analyze your progress across subjects</p>
        </div>
        <button *ngIf="!showForm" class="btn btn-primary" (click)="showForm = true">+ Enter Result</button>
      </div>

      <!-- Add Result Form Overlay -->
      <ng-container *ngIf="showForm">
        <div class="card form-wrapper">
           <button class="btn btn-secondary back-btn" (click)="showForm = false">← Back to Analytics</button>
           <app-mock-exams (saved)="showForm = false"></app-mock-exams>
        </div>
      </ng-container>

      <ng-container *ngIf="!showForm">
        <!-- Chart Analytics Area -->
        <app-card title="Subject Performance" className="mb-8">
          <app-bar-chart 
             *ngIf="chartData$ | async as chartData" 
             [data]="chartData">
          </app-bar-chart>
        </app-card>

        <!-- Exam History List -->
        <app-card title="Exam History">
          <div class="table-responsive" *ngIf="(exams$ | async) as exams">
            <div *ngIf="exams.length === 0" class="empty-state">
              <p>No exams logged yet.</p>
            </div>

            <table *ngIf="exams.length > 0" class="wire-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Exam Name</th>
                  <th>Total Net</th>
                  <th>Subject Breakdown</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let exam of exams">
                  <td>{{ exam.date | date:'shortDate' }}</td>
                  <td style="font-weight: 600;">{{ exam.name }}</td>
                  <td class="net-score">{{ exam.totalNetScore | number:'1.2-2' }}</td>
                  <td>
                    <div class="subject-capsules">
                      <span class="capsule" *ngFor="let result of exam.results">
                        {{ result.subject }}: <strong>{{ result.netScore }}</strong>
                      </span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </app-card>
      </ng-container>

    </div>
  `,
  styles: [`
    .page-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 2rem;

      h2 {
        font-size: 2rem;
        font-weight: 800;
        margin-bottom: 0.5rem;
        color: var(--text-main);
      }
      p { color: var(--text-muted); margin: 0; }
    }
    .mb-8 { margin-bottom: 2rem; }
    
    .form-wrapper { padding: 2rem; }
    .back-btn { margin-bottom: 1.5rem; }

    /* Wire Table */
    .table-responsive { width: 100%; overflow-x: auto; }
    .wire-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      
      th, td {
        padding: 1rem;
        border-bottom: 1px solid var(--border);
      }
      th {
        font-weight: 700;
        color: var(--text-muted);
        background-color: #f8fafc;
        border-bottom: 2px solid var(--border);
      }
      tr:last-child td { border-bottom: none; }
    }

    .net-score {
      font-weight: 800;
      font-size: 1.25rem;
      color: var(--primary);
    }
    
    .subject-capsules {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      
      .capsule {
        background: #f1f5f9;
        font-size: 0.75rem;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        border: 1px solid #cbd5e1;
      }
    }
    
    .empty-state {
      padding: 2rem;
      text-align: center;
      color: var(--text-muted);
    }
  `]
})
export class MockExamListComponent {
  private examService = inject(ExamMockService);
  
  showForm = false;
  exams$ = this.examService.exams$;
  chartData$ = this.examService.getSubjectAnalysisChart();
}
