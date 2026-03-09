import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudyMockService } from '../../core/services/study-mock.service';
import { StudySessionFormComponent } from './study-session-form/study-session-form.component';
import { ConfirmDialogComponent } from '../../shared/ui/confirm-dialog/confirm-dialog.component';
import { StudySession } from '../../shared/models/study.model';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';

@Component({
  selector: 'app-study-sessions',
  standalone: true,
  imports: [CommonModule, StudySessionFormComponent, ConfirmDialogComponent, BadgeComponent],
  templateUrl: './study-sessions.component.html',
  styleUrls: ['./study-sessions.component.scss']
})
export class StudySessionsComponent {
  private studyService = inject(StudyMockService);

  sessions$ = this.studyService.getSessions();
  
  // UI State
  showForm = false;
  selectedSession: StudySession | null = null;
  
  // Dialog State
  showDeleteDialog = false;
  sessionToDelete: string | null = null;

  openAddForm() {
    this.selectedSession = null;
    this.showForm = true;
  }

  openEditForm(session: StudySession) {
    this.selectedSession = session;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.selectedSession = null;
  }

  handleSave(event: { session: Partial<StudySession>, isEdit: boolean }) {
    if (event.isEdit && this.selectedSession) {
      this.studyService.updateSession(this.selectedSession.id, event.session);
    } else {
      this.studyService.addSession(event.session as Omit<StudySession, 'id' | 'userId'>);
    }
    this.closeForm();
  }

  // Delete flow
  requestDelete(id: string) {
    this.sessionToDelete = id;
    this.showDeleteDialog = true;
  }

  confirmDelete() {
    if (this.sessionToDelete) {
      this.studyService.deleteSession(this.sessionToDelete);
    }
    this.showDeleteDialog = false;
    this.sessionToDelete = null;
  }

  cancelDelete() {
    this.showDeleteDialog = false;
    this.sessionToDelete = null;
  }
}
