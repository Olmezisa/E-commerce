import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ExamMockService } from '../../core/services/exam-mock.service';

@Component({
  selector: 'app-mock-exams',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './mock-exams.component.html',
  styleUrls: ['./mock-exams.component.scss']
})
export class MockExamsComponent {
  private fb = inject(FormBuilder);
  private examService = inject(ExamMockService);

  @Output() saved = new EventEmitter<void>();

  examForm: FormGroup;
  totalNet: number = 0;

  constructor() {
    this.examForm = this.fb.group({
      examName: ['', Validators.required],
      mathCorrect: [0, [Validators.min(0)]],
      mathIncorrect: [0, [Validators.min(0)]],
      turkishCorrect: [0, [Validators.min(0)]],
      turkishIncorrect: [0, [Validators.min(0)]]
    });

    // Auto calculate net score on changes
    this.examForm.valueChanges.subscribe(val => {
      const mathNet = (val.mathCorrect || 0) - ((val.mathIncorrect || 0) * 0.25);
      const turkNet = (val.turkishCorrect || 0) - ((val.turkishIncorrect || 0) * 0.25);
      this.totalNet = mathNet + turkNet;
    });
  }

  onSubmit() {
    if (this.examForm.valid) {
      this.examService.saveExamResult({
        ...this.examForm.value,
        totalNetScore: this.totalNet,
        results: [
           { 
             subject: 'Math', 
             correct: this.examForm.value.mathCorrect, 
             incorrect: this.examForm.value.mathIncorrect, 
             blank: 40 - (this.examForm.value.mathCorrect + this.examForm.value.mathIncorrect),
             netScore: (this.examForm.value.mathCorrect || 0) - ((this.examForm.value.mathIncorrect || 0) * 0.25)
           },
           { 
             subject: 'Turkish', 
             correct: this.examForm.value.turkishCorrect, 
             incorrect: this.examForm.value.turkishIncorrect, 
             blank: 40 - (this.examForm.value.turkishCorrect + this.examForm.value.turkishIncorrect),
             netScore: (this.examForm.value.turkishCorrect || 0) - ((this.examForm.value.turkishIncorrect || 0) * 0.25)
           }
        ]
      });
      this.examForm.reset({
        mathCorrect: 0,
        mathIncorrect: 0,
        turkishCorrect: 0,
        turkishIncorrect: 0
      });
      this.saved.emit();
    }
  }
}
