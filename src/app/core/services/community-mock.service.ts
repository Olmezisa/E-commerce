import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Post, Comment, UserMeta } from '../../shared/models/community.model';

@Injectable({
  providedIn: 'root'
})
export class CommunityMockService {
  
  private currentUser: UserMeta = {
    id: 'mock-id-123',
    name: 'You (Student)',
    reputationPoints: 1250
  };

  private posts: Post[] = [
    {
      id: 'p1',
      title: 'How to manage time in TYT Turkish?',
      content: 'I always run out of time when solving paragraph questions. Any skimming tips or strategies?',
      author: { id: 'u2', name: 'Ayşe Y.', reputationPoints: 850 },
      dateAdded: new Date(Date.now() - 3600000).toISOString(),
      tags: ['TYT', 'Turkish', 'Time Management'],
      upvotes: 24,
      category: 'Question',
      comments: [
        {
          id: 'c1',
          author: { id: 'u3', name: 'Mehmet K.', reputationPoints: 2100 },
          content: 'Read the question root first, then the paragraph. Highlight transition words.',
          dateAdded: new Date(Date.now() - 1800000).toISOString(),
          upvotes: 12,
          isAcceptedAnswer: true
        }
      ]
    },
    {
      id: 'p2',
      title: 'Integral Formula Cheat Sheet (PDF)',
      content: 'Compiled all AYT integral formulas into a single page. Hope this helps!',
      author: { id: 'u4', name: 'Ali S.', reputationPoints: 3400 },
      dateAdded: new Date(Date.now() - 86400000).toISOString(),
      tags: ['AYT', 'Math', 'Resources'],
      upvotes: 156,
      category: 'Resource',
      comments: []
    }
  ];

  private postsSubject = new BehaviorSubject<Post[]>(this.posts);
  
  // Expose global stream
  getPosts(): Observable<Post[]> {
    return this.postsSubject.asObservable();
  }

  getPostById(id: string): Observable<Post | undefined> {
    return this.postsSubject.pipe(
      map(posts => posts.find(p => p.id === id))
    );
  }

  createPost(draft: Omit<Post, 'id' | 'author' | 'dateAdded' | 'upvotes' | 'comments'>) {
    const newPost: Post = {
      ...draft,
      id: Math.random().toString(36).substring(2, 9),
      author: this.currentUser,
      dateAdded: new Date().toISOString(),
      upvotes: 0,
      comments: []
    };
    this.posts = [newPost, ...this.posts];
    this.postsSubject.next(this.posts);
  }

  addComment(postId: string, content: string) {
    const newComment: Comment = {
      id: Math.random().toString(36).substring(2, 9),
      author: this.currentUser,
      content,
      dateAdded: new Date().toISOString(),
      upvotes: 0
    };

    this.posts = this.posts.map(p => {
      if (p.id === postId) {
        return { ...p, comments: [...p.comments, newComment] };
      }
      return p;
    });
    this.postsSubject.next(this.posts);
  }

  toggleUpvotePost(postId: string) {
    // Simplified simulation: +1 upvote 
    this.posts = this.posts.map(p => 
      p.id === postId ? { ...p, upvotes: p.upvotes + 1 } : p
    );
    this.postsSubject.next(this.posts);
  }

  toggleUpvoteComment(postId: string, commentId: string) {
    this.posts = this.posts.map(p => {
      if (p.id === postId) {
        const updatedComments = p.comments.map(c => 
          c.id === commentId ? { ...c, upvotes: c.upvotes + 1 } : c
        );
        return { ...p, comments: updatedComments };
      }
      return p;
    });
    this.postsSubject.next(this.posts);
  }
}
