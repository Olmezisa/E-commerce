import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommunityMockService } from '../../../core/services/community-mock.service';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-container">
      <button class="btn btn-secondary mb-4" (click)="goBack()">← Cancel</button>

      <div class="card form-container">
         <div class="header-content mb-6">
            <h2 style="margin-top: 0; margin-bottom: 0.5rem;">New Discussion</h2>
            <p>Ask a question or share a helpful resource with the community.</p>
         </div>

         <form [formGroup]="postForm" (ngSubmit)="onSubmit()">
            
            <div class="form-group grid-2">
               <div>
                  <label>Category *</label>
                  <select formControlName="category" class="ui-input">
                     <option value="Question">Question</option>
                     <option value="Discussion">Discussion</option>
                     <option value="Resource">Resource</option>
                  </select>
               </div>
               <div>
                  <label>Tags (Comma separated) *</label>
                  <input type="text" formControlName="tags" class="ui-input" placeholder="e.g. Math, TYT, Trigonometry">
                  <span class="error" *ngIf="postForm.get('tags')?.touched && postForm.get('tags')?.invalid">
                     At least one tag is required
                  </span>
               </div>
            </div>

            <div class="form-group">
               <label>Title *</label>
               <input type="text" formControlName="title" class="ui-input" placeholder="What is your question about?">
               <span class="error" *ngIf="postForm.get('title')?.touched && postForm.get('title')?.invalid">
                  Title is required and should be descriptive
               </span>
            </div>

            <div class="form-group">
               <label>Details *</label>
               <textarea formControlName="content" class="ui-input" rows="8" 
                  placeholder="Include all the information someone would need to answer your question..."></textarea>
               <span class="error" *ngIf="postForm.get('content')?.touched && postForm.get('content')?.invalid">
                  Content description is required
               </span>
            </div>

            <div class="form-actions">
               <button type="submit" class="btn btn-primary" [disabled]="postForm.invalid">Post to Community</button>
            </div>
         </form>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 900px; margin: 0 auto; }
    .form-container { padding: 2rem; border-color: var(--text-main); }
    
    .mb-4 { margin-bottom: 1.5rem; }
    .mb-6 { margin-bottom: 2rem; }

    .header-content p { color: var(--text-muted); margin: 0; font-size: 0.95rem; }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-actions { display: flex; justify-content: flex-end; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid #e2e8f0; }
  `]
})
export class CreatePostComponent {
  private fb = inject(FormBuilder);
  private forumService = inject(CommunityMockService);
  private router = inject(Router);

  postForm: FormGroup = this.fb.group({
    category: ['Question', Validators.required],
    tags: ['', Validators.required],
    title: ['', [Validators.required, Validators.minLength(10)]],
    content: ['', [Validators.required, Validators.minLength(20)]]
  });

  goBack() {
    this.router.navigate(['/community']);
  }

  onSubmit() {
    if (this.postForm.valid) {
      const rawValues = this.postForm.value;
      const parsedTags = rawValues.tags.split(',').map((t: string) => t.trim()).filter((t: string) => t);
      
      this.forumService.createPost({
        title: rawValues.title,
        content: rawValues.content,
        category: rawValues.category,
        tags: parsedTags
      });

      this.router.navigate(['/community']); // Redirect to feed
    }
  }
}
