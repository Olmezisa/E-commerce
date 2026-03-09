import { TestBed } from '@angular/core/testing';

import { LeaderboardMockService } from './leaderboard-mock.service';

describe('LeaderboardMockService', () => {
  let service: LeaderboardMockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LeaderboardMockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
