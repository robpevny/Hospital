import { Injectable } from '@angular/core';
import { Doctors } from '../interfaces/doctors';
import { Patients } from '../interfaces/patients';
import { HospitalPatients } from './hospital-patients';
import { HospitalDoctors } from './hospital-doctors'
 
@Injectable({
  providedIn: 'root',
})
export class HospitalCount {
  constructor(
    private hospitalPatients:HospitalPatients, private HospitalDoctors:HospitalDoctors)
    {}
    totalCount(): number {
      return (
        this.hospitalPatients.CountPatients() + 
        this.HospitalDoctors.CountDoctors()
      );
    }
}
