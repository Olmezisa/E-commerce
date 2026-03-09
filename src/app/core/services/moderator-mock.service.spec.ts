import { TestBed } from '@angular/core/testing';

import { ModeratorMockService } from './moderator-mock.service';

describe('ModeratorMockService', () => {
  let service: ModeratorMockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModeratorMockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
