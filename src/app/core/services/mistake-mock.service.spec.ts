import { TestBed } from '@angular/core/testing';

import { MistakeMockService } from './mistake-mock.service';

describe('MistakeMockService', () => {
  let service: MistakeMockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MistakeMockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
