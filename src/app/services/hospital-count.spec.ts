import { TestBed } from '@angular/core/testing';

import { HospitalCount } from './hospital-count';

describe('HospitalCount', () => {
  let service: HospitalCount;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HospitalCount);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
