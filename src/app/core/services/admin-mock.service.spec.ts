import { TestBed } from '@angular/core/testing';

import { AdminMockService } from './admin-mock.service';

describe('AdminMockService', () => {
  let service: AdminMockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminMockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
