import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { Mistake, StatusFilter, SubjectFilter } from '../../shared/models/mistake.model';

@Injectable({
  providedIn: 'root'
})
export class MistakeMockService {

  private mistakes: Mistake[] = [
    {
      id: 'm1', userId: 'mock-id-123', subject: 'Math', topic: 'Derivatives', 
      description: 'Forgot the chain rule on the second step of the complex equation.',
      isResolved: false, dateAdded: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 'm2', userId: 'mock-id-123', subject: 'Physics', topic: 'Momentum', 
      description: 'Used scalar addition instead of vector addition for collision.',
      isResolved: false, dateAdded: new Date(Date.now() - 172800000).toISOString()
    },
    {
      id: 'm3', userId: 'mock-id-123', subject: 'Turkish', topic: 'Paragraphs', 
      description: 'Misidentified the main idea in a descriptive paragraph block.',
      isResolved: true, dateAdded: new Date(Date.now() - 400000000).toISOString()
    }
  ];

  private mistakesSubject = new BehaviorSubject<Mistake[]>(this.mistakes);
  
  // Filter States
  private searchTermSubject = new BehaviorSubject<string>('');
  private subjectFilterSubject = new BehaviorSubject<SubjectFilter>('All');
  private statusFilterSubject = new BehaviorSubject<StatusFilter>('Active');

  constructor() { }

  // Expose raw actions
  setSearchTerm(term: string) { this.searchTermSubject.next(term); }
  setSubjectFilter(subject: SubjectFilter) { this.subjectFilterSubject.next(subject); }
  setStatusFilter(status: StatusFilter) { this.statusFilterSubject.next(status); }

  getFilterState() {
     return combineLatest({
       searchTerm: this.searchTermSubject.asObservable(),
       subject: this.subjectFilterSubject.asObservable(),
       status: this.statusFilterSubject.asObservable()
     });
  }

  // Expose Filtered stream
  getFilteredMistakes(): Observable<Mistake[]> {
    return combineLatest([
      this.mistakesSubject.asObservable(),
      this.searchTermSubject.asObservable(),
      this.subjectFilterSubject.asObservable(),
      this.statusFilterSubject.asObservable()
    ]).pipe(
      map(([mistakes, search, subject, status]) => {
        let filtered = mistakes;

        // Apply Status Filter
        if (status === 'Active') filtered = filtered.filter(m => !m.isResolved);
        if (status === 'Resolved') filtered = filtered.filter(m => m.isResolved);

        // Apply Subject Filter
        if (subject !== 'All') filtered = filtered.filter(m => m.subject === subject);

        // Apply Search (Topic or Description)
        if (search.trim()) {
           const term = search.toLowerCase();
           filtered = filtered.filter(m => 
             m.topic.toLowerCase().includes(term) || 
             m.description.toLowerCase().includes(term)
           );
        }

        return filtered;
      })
    );
  }

  // CRUD Operations
  addMistake(mistake: Omit<Mistake, 'id' | 'userId' | 'dateAdded'>) {
    const newMistake: Mistake = {
      ...mistake,
      id: Math.random().toString(36).substring(2, 9),
      userId: 'mock-id-123',
      dateAdded: new Date().toISOString()
    };
    this.mistakes = [newMistake, ...this.mistakes];
    this.mistakesSubject.next(this.mistakes);
  }

  markResolved(id: string, isResolved: boolean) {
    this.mistakes = this.mistakes.map(m => 
      m.id === id ? { ...m, isResolved } : m
    );
    this.mistakesSubject.next(this.mistakes);
  }

  deleteMistake(id: string) {
    this.mistakes = this.mistakes.filter(m => m.id !== id);
    this.mistakesSubject.next(this.mistakes);
  }
}
