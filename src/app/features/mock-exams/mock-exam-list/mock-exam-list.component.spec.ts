import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MockExamListComponent } from './mock-exam-list.component';

describe('MockExamListComponent', () => {
  let component: MockExamListComponent;
  let fixture: ComponentFixture<MockExamListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MockExamListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MockExamListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
