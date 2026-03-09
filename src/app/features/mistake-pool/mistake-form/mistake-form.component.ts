import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MistakeMockService } from '../../../core/services/mistake-mock.service';

@Component({
  selector: 'app-mistake-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="card form-container">
      <h3 style="margin-top: 0;">Log a Mistake</h3>
      <form [formGroup]="mistakeForm" (ngSubmit)="onSubmit()">

        <div class="form-group grid-2">
          <div>
            <label>Subject *</label>
            <select formControlName="subject" class="ui-input">
              <option value="" disabled>Select Subject</option>
              <option *ngFor="let sub of subjects" [value]="sub">{{ sub }}</option>
            </select>
            <span class="error" *ngIf="mistakeForm.get('subject')?.touched && mistakeForm.get('subject')?.invalid">
              Selection required
            </span>
          </div>
          <div>
            <label>Topic / Sub-topic *</label>
            <input type="text" formControlName="topic" class="ui-input" placeholder="e.g. Limit Properties">
             <span class="error" *ngIf="mistakeForm.get('topic')?.touched && mistakeForm.get('topic')?.invalid">
               Topic required
             </span>
          </div>
        </div>

        <div class="form-group">
          <label>What went wrong? *</label>
          <textarea formControlName="description" class="ui-input" rows="4" 
            placeholder="Describe your trap or miscalculation..."></textarea>
          <span class="error" *ngIf="mistakeForm.get('description')?.touched && mistakeForm.get('description')?.invalid">
            Description is required
          </span>
        </div>

        <div class="form-group">
          <label>Attach Image (Optional)</label>
          <div class="image-upload-placeholder" (click)="triggerFakeUpload()">
            <span *ngIf="!fakeUploadedImage">📸 Click to upload question image</span>
            <span *ngIf="fakeUploadedImage">✅ Image attached: {{ fakeUploadedImage }}</span>
          </div>
        </div>

        <div class="form-actions">
           <button type="button" class="btn btn-secondary" (click)="onCancel()">Cancel</button>
           <button type="submit" class="btn btn-primary" [disabled]="mistakeForm.invalid">Add to Pool</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container { padding: 2rem; margin-bottom: 2rem; border-color: var(--text-main); }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    
    .image-upload-placeholder {
      border: 2px dashed var(--border);
      padding: 2rem;
      text-align: center;
      color: var(--text-muted);
      border-radius: var(--radius);
      cursor: pointer;
      background: #f8fafc;
      transition: all 0.2s;

      &:hover {
        background: #f1f5f9;
        border-color: var(--primary);
      }
    }

    .form-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1.5rem; }
  `]
})
export class MistakeFormComponent {
  private fb = inject(FormBuilder);
  private mistakeService = inject(MistakeMockService);

  @Output() cancel = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  subjects = ['Math', 'Physics', 'Chemistry', 'Biology', 'Turkish', 'Science'];
  fakeUploadedImage: string | null = null;
  
  mistakeForm: FormGroup = this.fb.group({
    subject: ['', Validators.required],
    topic: ['', Validators.required],
    description: ['', Validators.required]
  });

  triggerFakeUpload() {
    this.fakeUploadedImage = 'question_screenshot_v1.png';
  }

  onSubmit() {
    if (this.mistakeForm.valid) {
      const formValue = this.mistakeForm.value;
      this.mistakeService.addMistake({
        subject: formValue.subject,
        topic: formValue.topic,
        description: formValue.description,
        imageUrl: this.fakeUploadedImage || undefined,
        isResolved: false
      });
      this.saved.emit();
    }
  }

  onCancel() {
    this.cancel.emit();
  }
}
