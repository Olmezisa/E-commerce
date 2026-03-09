import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MistakeMockService } from '../../../core/services/mistake-mock.service';
import { SubjectFilter, StatusFilter } from '../../../shared/models/mistake.model';
import { CardComponent } from '../../../shared/ui/card/card.component';
import { BadgeComponent } from '../../../shared/ui/badge/badge.component';
import { MistakeFormComponent } from '../mistake-form/mistake-form.component';

@Component({
  selector: 'app-mistake-list',
  standalone: true,
  imports: [CommonModule, CardComponent, BadgeComponent, MistakeFormComponent],
  template: `
    <div class="page-container">
      <div class="header-row">
        <div>
          <h2>Mistake Pool</h2>
          <p>Review and resolve traps you've fallen into.</p>
        </div>
        <button *ngIf="!showForm" class="btn btn-primary" (click)="showForm = true">+ Log Mistake</button>
      </div>

      <!-- Add Form Overlay -->
      <ng-container *ngIf="showForm">
        <app-mistake-form 
           (saved)="showForm = false" 
           (cancel)="showForm = false">
        </app-mistake-form>
      </ng-container>

      <ng-container *ngIf="!showForm">
        <!-- Filter Bar -->
        <app-card className="mb-6 filter-card">
          <div class="filters-container">
             <div class="filter-group">
                <label>Search Topic/Desc</label>
                <input type="text" class="ui-input" placeholder="Search..." 
                   (input)="onSearch($event)">
             </div>
             
             <div class="filter-group">
                <label>Subject</label>
                <select class="ui-input" (change)="onSubjectChange($event)">
                   <option *ngFor="let sub of filterSubjects" [value]="sub">{{ sub }}</option>
                </select>
             </div>

             <div class="filter-group">
                <label>Status</label>
                <select class="ui-input" (change)="onStatusChange($event)">
                   <option *ngFor="let sts of filterStatuses" [value]="sts">{{ sts }}</option>
                </select>
             </div>
          </div>
        </app-card>

        <!-- Mistakes Grid -->
        <div class="mistakes-grid" *ngIf="(mistakes$ | async) as mistakes">
           
           <div class="empty-state card" *ngIf="mistakes.length === 0">
              <p>No mistakes match your given filters.</p>
              <button class="btn btn-secondary" (click)="resetFilters()">Clear Filters</button>
           </div>

           <app-card *ngFor="let mistake of mistakes" [className]="mistake.isResolved ? 'resolved-card' : ''">
              <div class="mistake-header">
                 <app-badge [variant]="getThemeBySubject(mistake.subject)">
                   {{ mistake.subject }}
                 </app-badge>
                 <span class="date">{{ mistake.dateAdded | date:'shortDate' }}</span>
              </div>
              
              <h4 class="mistake-topic">{{ mistake.topic }}</h4>
              <p class="mistake-desc">{{ mistake.description }}</p>

              <div class="image-preview" *ngIf="mistake.imageUrl">
                 <span class="mock-img-icon">🖼️ {{ mistake.imageUrl }} attached</span>
              </div>

              <div class="mistake-actions">
                 <button class="btn btn-sm" 
                    [class.btn-success]="!mistake.isResolved" 
                    [class.btn-secondary]="mistake.isResolved"
                    (click)="toggleResolve(mistake.id, mistake.isResolved)">
                    {{ mistake.isResolved ? 'Re-open' : 'Mark Resolved' }}
                 </button>
                 <button class="btn btn-sm btn-secondary btn-danger" (click)="deleteMistake(mistake.id)">Delete</button>
              </div>
           </app-card>
        </div>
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
      h2 { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--text-main); }
      p { color: var(--text-muted); margin: 0; }
    }
    
    .mb-6 { margin-bottom: 1.5rem; }

    /* Filters Bar */
    .filter-card ::ng-deep .wire-card-content {
      padding: 1rem 1.5rem;
    }
    
    .filters-container {
      display: flex;
      gap: 1.5rem;
      align-items: flex-end;
      flex-wrap: wrap;

      .filter-group {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-width: 200px;
        
        label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-bottom: 0.25rem;
        }
        select.ui-input, input.ui-input {
          padding: 0.5rem 0.75rem;
        }
      }
    }

    /* Grid layout */
    .mistakes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
    }

    .mistake-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      
      .date { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; }
    }

    .mistake-topic { margin: 0 0 0.5rem 0; font-size: 1.125rem; font-weight: 700; }
    .mistake-desc { margin: 0 0 1rem 0; color: var(--text-muted); line-height: 1.5; font-size: 0.95rem; }
    
    .image-preview {
      margin-bottom: 1rem;
      background: #f1f5f9;
      padding: 0.5rem;
      border-radius: 4px;
      font-size: 0.85rem;
      color: var(--text-muted);
      border: 1px dashed #cbd5e1;
    }

    .mistake-actions {
      display: flex;
      gap: 0.75rem;
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid #e2e8f0;
    }

    .resolved-card {
      opacity: 0.75;
      background: #f8fafc;
      border-style: dashed;
    }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 4rem 2rem;
    }

    /* Action Buttons local scoping */
    .btn-sm { padding: 0.4rem 0.75rem; font-size: 0.8rem; }
    .btn-success { background: var(--success); border-color: var(--success); color: white; }
    .btn-danger { color: var(--danger); border-color: transparent; }
    .btn-danger:hover { background: #fef2f2; }
  `]
})
export class MistakeListComponent {
  private mistakeService = inject(MistakeMockService);
  
  showForm = false;
  
  filterSubjects: SubjectFilter[] = ['All', 'Math', 'Physics', 'Chemistry', 'Biology', 'Turkish', 'Science'];
  filterStatuses: StatusFilter[] = ['Active', 'Resolved', 'All'];

  mistakes$ = this.mistakeService.getFilteredMistakes();

  getThemeBySubject(subject: string): 'warning' | 'primary' | 'danger' | 'success' | 'neutral' {
    switch(subject) {
      case 'Math': return 'primary';
      case 'Physics': return 'warning';
      case 'Chemistry': return 'success';
      case 'Turkish': return 'danger';
      default: return 'neutral';
    }
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.mistakeService.setSearchTerm(input.value);
  }

  onSubjectChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.mistakeService.setSubjectFilter(select.value as SubjectFilter);
  }

  onStatusChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.mistakeService.setStatusFilter(select.value as StatusFilter);
  }

  toggleResolve(id: string, currentState: boolean) {
    this.mistakeService.markResolved(id, !currentState);
  }

  deleteMistake(id: string) {
    this.mistakeService.deleteMistake(id);
  }

  resetFilters() {
    this.mistakeService.setSearchTerm('');
    this.mistakeService.setSubjectFilter('All');
    this.mistakeService.setStatusFilter('Active');
    
    // reset DOM elements
    const inputs = document.querySelectorAll('.ui-input');
    inputs.forEach((el: any) => {
       if (el.tagName === 'INPUT') el.value = '';
       if (el.tagName === 'SELECT') el.selectedIndex = 0;
    });
  }
}
