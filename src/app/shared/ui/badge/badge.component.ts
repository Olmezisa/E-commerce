import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="wire-badge" [ngClass]="variant">
      <ng-content></ng-content>
    </span>
  `,
  styles: [`
    .wire-badge {
      display: inline-flex;
      align-items: center;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border: 2px solid var(--border);
      
      &.neutral {
        background-color: #f1f5f9;
        color: var(--text-main);
      }
      
      &.primary {
        background-color: var(--primary);
        color: white;
        border-color: var(--primary);
      }
      
      &.danger {
        background-color: #fecaca;
        color: var(--danger);
        border-color: var(--danger);
      }
      
      &.success {
        background-color: #d1fae5;
        color: var(--success);
        border-color: var(--success);
      }
      
      &.warning {
        background-color: #fef08a;
        color: #ca8a04;
        border-color: #eab308;
      }
    }
  `]
})
export class BadgeComponent {
  @Input() variant: 'neutral' | 'primary' | 'danger' | 'success' | 'warning' = 'neutral';
}
