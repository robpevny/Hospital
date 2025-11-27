import { TestBed } from '@angular/core/testing';

import { HospitalPatients } from './hospital-patients';

describe('HospitalPatients', () => {
  let service: HospitalPatients;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HospitalPatients);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
