import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudySession } from '../../../shared/models/study.model';

@Component({
  selector: 'app-study-session-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="form-container card">
      <h3 style="margin-top: 0;">{{ isEditing ? 'Edit Session' : 'Add New Session' }}</h3>
      <form [formGroup]="studyForm" (ngSubmit)="onSubmit()">
        
        <div class="form-group">
          <label>Subject *</label>
          <input type="text" formControlName="subject" class="ui-input" placeholder="e.g. Mathematics">
          <span class="error" *ngIf="studyForm.get('subject')?.touched && studyForm.get('subject')?.invalid">
            Subject is required
          </span>
        </div>

        <div class="form-group">
          <label>Topic *</label>
          <input type="text" formControlName="topic" class="ui-input" placeholder="e.g. Integration">
          <span class="error" *ngIf="studyForm.get('topic')?.touched && studyForm.get('topic')?.invalid">
            Topic is required
          </span>
        </div>

        <div class="form-group grid-2">
          <div>
            <label>Duration (Minutes) *</label>
            <input type="number" formControlName="durationMinutes" class="ui-input" min="1">
            <span class="error" *ngIf="studyForm.get('durationMinutes')?.touched && studyForm.get('durationMinutes')?.invalid">
              Valid duration required
            </span>
          </div>
          <div>
            <label>Date *</label>
            <input type="date" formControlName="date" class="ui-input">
            <span class="error" *ngIf="studyForm.get('date')?.touched && studyForm.get('date')?.invalid">
              Date is required
            </span>
          </div>
        </div>

        <div class="form-group">
          <label>Notes</label>
          <textarea formControlName="notes" class="ui-input" rows="3" placeholder="Any takeaways..."></textarea>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-secondary" (click)="onCancel()">Cancel</button>
          <button type="submit" class="btn btn-primary" [disabled]="studyForm.invalid">
            {{ isEditing ? 'Update Session' : 'Save Session' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container { max-width: 600px; margin-bottom: 2rem; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem; }
  `]
})
export class StudySessionFormComponent implements OnInit {
  @Input() initialData?: StudySession | null;
  @Output() save = new EventEmitter<{ session: Partial<StudySession>, isEdit: boolean }>();
  @Output() cancel = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  studyForm!: FormGroup;
  isEditing = false;

  ngOnInit() {
    const today = new Date().toISOString().split('T')[0];
    
    this.studyForm = this.fb.group({
      subject: ['', Validators.required],
      topic: ['', Validators.required],
      durationMinutes: [60, [Validators.required, Validators.min(1)]],
      date: [today, Validators.required],
      notes: ['']
    });

    if (this.initialData) {
      this.isEditing = true;
      const formattedDate = new Date(this.initialData.date).toISOString().split('T')[0];
      this.studyForm.patchValue({
        subject: this.initialData.subject,
        topic: this.initialData.topic,
        durationMinutes: this.initialData.durationMinutes,
        date: formattedDate,
        notes: this.initialData.notes || ''
      });
    }
  }

  onSubmit() {
    if (this.studyForm.valid) {
      // Convert date string back to ISO timestamp maintaining rough day
      const formValue = this.studyForm.value;
      const dateObj = new Date(formValue.date);
      formValue.date = dateObj.toISOString();
      
      this.save.emit({ session: formValue, isEdit: this.isEditing });
    }
  }

  onCancel() {
    this.cancel.emit();
  }
}
