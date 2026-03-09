import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudySessionFormComponent } from './study-session-form.component';

describe('StudySessionFormComponent', () => {
  let component: StudySessionFormComponent;
  let fixture: ComponentFixture<StudySessionFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudySessionFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudySessionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
