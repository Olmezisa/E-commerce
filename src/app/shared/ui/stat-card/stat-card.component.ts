import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stat-card" [ngClass]="colorCls">
      <div class="stat-header">
        <h3 class="stat-title">{{ title }}</h3>
        <!-- Optional Icon space -->
        <ng-content select="[icon]"></ng-content>
      </div>
      <div class="stat-body">
        <div class="stat-value">{{ value }}</div>
        <p *ngIf="subtitle" class="stat-subtitle">{{ subtitle }}</p>
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      background: var(--surface);
      border-radius: var(--radius);
      border: 2px solid var(--border);
      box-shadow: 4px 4px 0px 0px var(--border);
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      height: 100%;
      
      &.danger {
        border-color: var(--danger);
        box-shadow: 4px 4px 0px 0px var(--danger);
        .stat-value { color: var(--danger); }
      }
      &.success {
        border-color: var(--success);
        box-shadow: 4px 4px 0px 0px var(--success);
        .stat-value { color: var(--success); }
      }
      &.primary {
        border-color: var(--primary);
      }
    }
    .stat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    .stat-title {
      margin: 0;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .stat-value {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.2;
    }
    .stat-subtitle {
      margin: 0.25rem 0 0 0;
      font-size: 0.875rem;
      color: var(--text-muted);
    }
  `]
})
export class StatCardComponent {
  @Input() title!: string;
  @Input() value!: string | number;
  @Input() subtitle?: string;
  @Input() colorCls: 'default' | 'danger' | 'success' | 'primary' = 'default';
}
