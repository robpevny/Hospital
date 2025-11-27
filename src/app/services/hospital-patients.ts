import { Injectable } from '@angular/core';
import { Patients } from '../interfaces/patients';

@Injectable({
  providedIn: 'root',
})
export class HospitalPatients {
  hospitalPatients: Patients [] = [
    {name: "Paul", illness: "flu"},
    {name: "Donna", illness: "cold"}
  ];
  CountPatients(): number {
    return this.hospitalPatients.length;
  }
}
