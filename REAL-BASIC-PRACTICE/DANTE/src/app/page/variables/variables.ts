import { Component } from '@angular/core';

@Component({
  selector: 'app-variables',
  imports: [],
  templateUrl: './variables.html',
  styleUrl: './variables.css',
})
export class Variables {

  emplyeeName: string = 'Danye';
  age : number = 19;
  department : string = 'IT';
  isActive : boolean = false;

  departmentList: string[] = ['IT', 'EMT', 'TCM'];

  empObject = {
    name: 'Danye',
    age: 19,
    department: 'IT',
    isAdmin: true
  };

  constructor() {
    this.department="EMT";
  }

}
