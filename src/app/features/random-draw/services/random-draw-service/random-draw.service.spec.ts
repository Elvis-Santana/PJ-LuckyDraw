import { TestBed } from '@angular/core/testing';

import { RandomDrawService } from './random-draw.service';

describe('RandomDrawService', () => {
  let service: RandomDrawService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RandomDrawService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
