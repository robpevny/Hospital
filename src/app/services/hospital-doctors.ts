import { Injectable } from '@angular/core';
import { Doctors } from '../interfaces/doctors';

@Injectable({
  providedIn: 'root',
})
export class HospitalDoctors {
  hospitalDoctors: Doctors [] = [
    {name: "Dr. House", specialization: "Anesthesiology"},
    {name: "Dr. Strange", specialization: "Cardiology"}
  ];
  CountDoctors(): number {
    return this.hospitalDoctors.length;
  }
}
