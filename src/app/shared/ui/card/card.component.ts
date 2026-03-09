import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="wire-card" [ngClass]="className">
      <div *ngIf="title" class="wire-card-header">
        <h3 class="wire-card-title">{{ title }}</h3>
        <ng-content select="[header-action]"></ng-content>
      </div>
      <div class="wire-card-content">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .wire-card {
      background: var(--surface);
      border-radius: var(--radius);
      border: 2px solid var(--border);
      box-shadow: 4px 4px 0px 0px var(--border);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .wire-card-header {
      padding: 1.25rem 1.5rem;
      border-bottom: 2px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f8fafc;
    }
    .wire-card-title {
      margin: 0;
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--text-main);
    }
    .wire-card-content {
      padding: 1.5rem;
      flex-grow: 1;
    }
  `]
})
export class CardComponent {
  @Input() title?: string;
  @Input() className = '';
}
