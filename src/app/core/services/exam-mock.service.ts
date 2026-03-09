import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, of } from 'rxjs';
import { MockExam } from '../../shared/models/exam.model';
import { ChartData } from '../../shared/reusable/bar-chart/bar-chart.component';

@Injectable({
  providedIn: 'root'
})
export class ExamMockService {
  // Seeded mock data
  private initialExams: MockExam[] = [
    {
      id: 'e1', userId: 'mock-id-123', name: 'YKS Trial 1', date: new Date(Date.now() - 30 * 86400000).toISOString(), totalNetScore: 55.5,
      results: [
        { subject: 'Math', correct: 20, incorrect: 6, blank: 14, netScore: 18.5 },
        { subject: 'Turkish', correct: 30, incorrect: 5, blank: 5, netScore: 28.75 },
        { subject: 'Science', correct: 10, incorrect: 7, blank: 3, netScore: 8.25 }
      ]
    },
    {
      id: 'e2', userId: 'mock-id-123', name: 'YKS Trial 2', date: new Date(Date.now() - 15 * 86400000).toISOString(), totalNetScore: 68.25,
      results: [
        { subject: 'Math', correct: 26, incorrect: 4, blank: 10, netScore: 25 },
        { subject: 'Turkish', correct: 32, incorrect: 3, blank: 5, netScore: 31.25 },
        { subject: 'Science', correct: 14, incorrect: 8, blank: 0, netScore: 12 }
      ]
    }
  ];

  private examsSubject = new BehaviorSubject<MockExam[]>(this.initialExams);
  public exams$ = this.examsSubject.asObservable();

  saveExamResult(exam: Omit<MockExam, 'id'>) {
    const currentExams = this.examsSubject.value;
    const newExam: MockExam = {
      ...exam,
      id: Math.random().toString(36).substring(2, 9),
      date: new Date().toISOString()
    };
    this.examsSubject.next([...currentExams, newExam]);
  }

  // Analytics helper driving Chart Component
  getSubjectAnalysisChart(): Observable<ChartData> {
    return this.exams$.pipe(
      map(exams => {
        if (!exams.length) return { labels: [], datasets: [] };

        // Determine all unique subjects across exams (usually static, but safe calculation)
        const subjects = new Set<string>();
        exams.forEach(e => e.results.forEach(r => subjects.add(r.subject)));
        
        const labels = Array.from(subjects);
        let averageData: number[] = [];

        // Calculate average net for each subject
        labels.forEach(sub => {
          let sum = 0;
          let count = 0;
          exams.forEach(exam => {
            const subjectResult = exam.results.find(r => r.subject === sub);
            if (subjectResult) {
              sum += subjectResult.netScore;
              count++;
            }
          });
          averageData.push(count > 0 ? sum / count : 0);
        });

        return {
          labels: labels,
          datasets: [{
             label: 'Average Net per Subject',
             data: averageData.map(d => parseFloat(d.toFixed(2)))
          }]
        };
      })
    );
  }
}
