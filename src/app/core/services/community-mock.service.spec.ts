import { TestBed } from '@angular/core/testing';

import { CommunityMockService } from './community-mock.service';

describe('CommunityMockService', () => {
  let service: CommunityMockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CommunityMockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
