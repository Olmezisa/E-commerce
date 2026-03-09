import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CommunityMockService } from '../../../core/services/community-mock.service';
import { BadgeComponent } from '../../../shared/ui/badge/badge.component';

@Component({
  selector: 'app-community-feed',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  template: `
    <div class="page-container">
      <div class="header-row">
        <div>
          <h2>Community Forums</h2>
          <p>Discuss, ask questions, and share resources.</p>
        </div>
        <button class="btn btn-primary" (click)="goToCreate()">+ New Post</button>
      </div>

      <!-- Feed Container -->
      <div class="feed-layout">
        <div class="main-feed">
           
           <div class="post-card card" *ngFor="let post of posts$ | async" (click)="viewPost(post.id)">
              
              <!-- Left: Upvotes column -->
              <div class="upvote-col">
                 <button class="up-btn" (click)="upvote(post.id, $event)">▲</button>
                 <span class="count">{{ post.upvotes }}</span>
              </div>

              <!-- Right: Content Column -->
              <div class="post-content">
                 <div class="post-meta">
                   <span class="category-tag">{{ post.category }}</span>
                   <span class="author">Posted by {{ post.author.name }} ({{ post.author.reputationPoints }} pts)</span>
                   <span class="date">{{ post.dateAdded | date:'shortTime' }} • {{ post.dateAdded | date:'shortDate' }}</span>
                 </div>
                 
                 <h3 class="post-title">{{ post.title }}</h3>
                 <p class="post-preview">{{ post.content | slice:0:150 }}{{ post.content.length > 150 ? '...' : '' }}</p>

                 <div class="post-footer">
                   <div class="tags">
                     <app-badge *ngFor="let tag of post.tags" variant="neutral">{{ tag }}</app-badge>
                   </div>
                   <div class="comments-count">
                     💬 {{ post.comments.length }} comments
                   </div>
                 </div>
              </div>

           </div>

        </div>

        <div class="sidebar-info">
           <div class="card mb-6 info-card">
              <h3>Community Rules</h3>
              <ul>
                 <li>Be respectful to peers.</li>
                 <li>Search before asking.</li>
                 <li>No exam cheating or sharing active answers.</li>
              </ul>
           </div>
           
           <div class="card info-card">
              <h3>Top Contributors</h3>
              <div class="contributor">1. Ali S. (3400 pts)</div>
              <div class="contributor">2. Mehmet K. (2100 pts)</div>
              <div class="contributor">3. Zeynep B. (1900 pts)</div>
           </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 2rem; max-width: 1200px; margin: 0 auto; }
    
    .header-row {
      display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem;
      h2 { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--text-main); }
      p { color: var(--text-muted); margin: 0; }
    }

    .feed-layout { display: grid; grid-template-columns: 2.5fr 1fr; gap: 2rem; }
    @media (max-width: 900px) { .feed-layout { grid-template-columns: 1fr; } }
    
    .main-feed { display: flex; flex-direction: column; gap: 1rem; }

    /* Post Card */
    .post-card {
      display: flex; gap: 1rem; padding: 1.5rem; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
      
      &:hover {
         transform: translateY(-2px);
         box-shadow: 4px 6px 0px 0px var(--border);
      }
    }

    .upvote-col {
      display: flex; flex-direction: column; align-items: center; gap: 0.25rem; min-width: 40px;
      .up-btn { background: none; border: none; font-size: 1.5rem; color: var(--text-muted); cursor: pointer; padding: 0; }
      .up-btn:hover { color: var(--primary); }
      .count { font-weight: 700; font-size: 1.125rem; }
    }

    .post-content { flex-grow: 1; min-width: 0; }
    .post-meta {
      display: flex; align-items: center; gap: 0.75rem; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.5rem; flex-wrap: wrap;
      .category-tag { font-weight: 600; color: var(--text-main); text-transform: uppercase; }
      .date { margin-left: auto; }
    }

    .post-title { margin: 0 0 0.5rem 0; font-size: 1.25rem; font-weight: 700; color: var(--primary); }
    .post-preview { margin: 0 0 1rem 0; color: var(--text-main); line-height: 1.5; }

    .post-footer {
      display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #e2e8f0; padding-top: 0.75rem;
      .tags { display: flex; gap: 0.5rem; flex-wrap: wrap; }
      .comments-count { font-weight: 600; color: var(--text-muted); font-size: 0.875rem; }
    }

    /* Sidebar info */
    .mb-6 { margin-bottom: 1.5rem; }
    .info-card {
      padding: 1.5rem;
      h3 { margin-top: 0; font-size: 1.125rem; border-bottom: 2px solid var(--border); padding-bottom: 0.5rem; }
      ul { padding-left: 1.25rem; margin-bottom: 0; }
      li { margin-bottom: 0.5rem; font-size: 0.9rem; color: var(--text-muted); }
      .contributor { border-bottom: 1px dashed #e2e8f0; padding: 0.5rem 0; font-weight: 600; font-size: 0.95rem; }
      .contributor:last-child { border: none; }
    }
  `]
})
export class CommunityFeedComponent {
  private forumService = inject(CommunityMockService);
  private router = inject(Router);

  posts$ = this.forumService.getPosts();

  goToCreate() {
    this.router.navigate(['/community/create']);
  }

  viewPost(id: string) {
    this.router.navigate(['/community/post', id]);
  }

  upvote(id: string, event: Event) {
    event.stopPropagation(); // Prevent card click
    this.forumService.toggleUpvotePost(id);
  }
}
