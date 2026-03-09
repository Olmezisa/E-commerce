import { TestBed } from '@angular/core/testing';

import { StudyMockService } from './study-mock.service';

describe('StudyMockService', () => {
  let service: StudyMockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudyMockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
