import { Component } from '@angular/core';
import { Doctors } from '../interfaces/doctors';
import { Patients } from '../interfaces/patients';
import { HospitalCount } from '../services/hospital-count';

@Component({
  selector: 'ambulance',
  standalone: false,
  templateUrl: './ambulance.html',
  styleUrl: './ambulance.css',
})
export class Ambulance {
  count: number = 0;
  constructor(private hospitalCount:HospitalCount){
    this.count = this.hospitalCount.totalCount();
  }
}
