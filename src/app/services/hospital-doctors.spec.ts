import { TestBed } from '@angular/core/testing';

import { HospitalDoctors } from './hospital-doctors';

describe('HospitalDoctors', () => {
  let service: HospitalDoctors;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HospitalDoctors);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
