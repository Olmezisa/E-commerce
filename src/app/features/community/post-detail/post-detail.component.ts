import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommunityMockService } from '../../../core/services/community-mock.service';
import { BadgeComponent } from '../../../shared/ui/badge/badge.component';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, BadgeComponent, FormsModule],
  template: `
    <div class="page-container" *ngIf="post$ | async as post; else notFound">
      
      <button class="btn btn-secondary mb-4" (click)="goBack()">← Back to Forums</button>

      <!-- Main Post Thread -->
      <div class="card thread-card mb-6">
         <!-- Left Upvotes -->
         <div class="upvote-col">
            <button class="up-btn" (click)="upvotePost(post.id)">▲</button>
            <span class="count">{{ post.upvotes }}</span>
         </div>

         <!-- Right Content -->
         <div class="post-content">
            <div class="post-meta">
               <span class="category-tag">{{ post.category }}</span>
               <span class="author">Posted by {{ post.author.name }} ({{ post.author.reputationPoints }})</span>
               <span class="date">{{ post.dateAdded | date:'medium' }}</span>
            </div>
            
            <h1 class="post-title">{{ post.title }}</h1>
            <div class="post-body">
               <p>{{ post.content }}</p>
            </div>
            
            <div class="post-tags mt-4">
               <app-badge *ngFor="let tag of post.tags" variant="neutral">{{ tag }}</app-badge>
            </div>
            
            <div class="post-actions">
               <button class="btn-text">Share</button>
               <button class="btn-text" (click)="report()">Report</button>
            </div>
         </div>
      </div>

      <!-- Answers/Comments Section -->
      <div class="answers-header mb-4">
         <h3>{{ post.comments.length }} Answers</h3>
      </div>

      <div class="comment-list">
         <div class="card thread-card comment-card mb-4" 
              *ngFor="let comment of post.comments"
              [class.accepted-answer]="comment.isAcceptedAnswer">
            
            <div class="upvote-col">
               <button class="up-btn" (click)="upvoteComment(post.id, comment.id)">▲</button>
               <span class="count">{{ comment.upvotes }}</span>
               <div class="accepted-badge" *ngIf="comment.isAcceptedAnswer">✔️</div>
            </div>

            <div class="post-content pt-2">
               <div class="post-meta">
                  <span class="author">{{ comment.author.name }} ({{ comment.author.reputationPoints }})</span>
                  <span class="date">{{ comment.dateAdded | date:'medium' }}</span>
               </div>
               <div class="post-body mb-2">
                  <p>{{ comment.content }}</p>
               </div>
               <div class="post-actions p-0 border-none">
                  <button class="btn-text">Reply</button>
                  <button class="btn-text" (click)="report()">Report</button>
               </div>
            </div>
         </div>
      </div>

      <!-- Add Comment Box -->
      <div class="card p-4 mt-6">
         <h4 style="margin-top: 0;">Add your answer</h4>
         <textarea [(ngModel)]="newCommentContent" class="ui-input mb-4" rows="4" placeholder="Type your response..."></textarea>
         <div class="form-actions text-right">
            <button class="btn btn-primary" 
               [disabled]="!newCommentContent.trim()" 
               (click)="submitComment(post.id)">
               Post Answer
            </button>
         </div>
      </div>

    </div>
    
    <ng-template #notFound>
      <div class="page-container empty-state">
         <h2>Post not found</h2>
         <p>This discussion may have been removed.</p>
         <button class="btn btn-primary" (click)="goBack()">Return to Community</button>
      </div>
    </ng-template>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 900px; margin: 0 auto; }
    
    .mb-4 { margin-bottom: 1rem; }
    .mb-6 { margin-bottom: 1.5rem; }
    .mt-4 { margin-top: 1rem; }
    .mt-6 { margin-top: 1.5rem; }
    .pt-2 { padding-top: 0.5rem; }
    .p-4 { padding: 1.5rem; }
    .p-0 { padding: 0 !important; }
    .text-right { text-align: right; }
    .border-none { border: none !important; }

    /* Thread Card Layout (Shared between Post & comments) */
    .thread-card {
      display: flex; gap: 1.5rem; padding: 1.5rem;
    }

    .upvote-col {
      display: flex; flex-direction: column; align-items: center; gap: 0.25rem; min-width: 45px;
      .up-btn { background: none; border: none; font-size: 2rem; color: var(--text-muted); cursor: pointer; padding: 0; line-height: 1; }
      .up-btn:hover { color: var(--primary); }
      .count { font-weight: 800; font-size: 1.25rem; color: var(--text-muted); }
      .accepted-badge { margin-top: 1rem; color: var(--success); font-size: 1.5rem; }
    }

    .post-content { flex-grow: 1; min-width: 0; }
    .post-meta {
      display: flex; align-items: center; gap: 0.75rem; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem; flex-wrap: wrap;
      .category-tag { font-weight: 700; color: var(--primary); text-transform: uppercase; }
      .date { margin-left: auto; }
      .author { font-weight: 600; color: var(--text-main); }
    }

    .post-title { margin: 0 0 1rem 0; font-size: 1.75rem; font-weight: 800; color: var(--text-main); line-height: 1.3; }
    .post-body { color: var(--text-main); line-height: 1.6; font-size: 1.05rem; }
    
    .post-tags { display: flex; gap: 0.5rem; flex-wrap: wrap; }

    .post-actions {
       display: flex; gap: 1rem; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid #e2e8f0;
       .btn-text { background: none; border: none; font-size: 0.85rem; font-weight: 700; color: var(--text-muted); cursor: pointer; padding: 0; text-transform: uppercase; }
       .btn-text:hover { color: var(--text-main); }
    }

    .answers-header { border-bottom: 2px solid var(--border); padding-bottom: 0.5rem; h3 { margin: 0; font-weight: 700; font-size: 1.25rem; } }
    
    /* Comments specifics */
    .comment-card { padding: 1rem 1.5rem; }
    .accepted-answer { border-color: var(--success); background-color: #f0fdf4; box-shadow: 4px 4px 0px 0px var(--success); }

    .empty-state { text-align: center; padding: 4rem 2rem; }
  `]
})
export class PostDetailComponent {
  private forumService = inject(CommunityMockService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Observable binding directly from ID in URL params
  postId$ = this.route.paramMap;
  post$ = this.forumService.getPostById(this.route.snapshot.paramMap.get('id') || '');
  
  newCommentContent = '';

  goBack() {
    this.router.navigate(['/community']);
  }

  submitComment(postId: string) {
    if (this.newCommentContent.trim()) {
      this.forumService.addComment(postId, this.newCommentContent.trim());
      this.newCommentContent = ''; // clear input
    }
  }

  upvotePost(id: string) {
    this.forumService.toggleUpvotePost(id);
  }

  upvoteComment(postId: string, commentId: string) {
    this.forumService.toggleUpvoteComment(postId, commentId);
  }

  report() {
    alert("Content reported for moderator review.");
  }
}
