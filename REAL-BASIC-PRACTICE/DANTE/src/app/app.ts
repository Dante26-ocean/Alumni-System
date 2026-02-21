import { Component, signal } from '@angular/core';
import { EmployeeList } from "./page/employee-list/employee-list";
import { Variables } from "./page/variables/variables";
import { DataBinding } from './page/data-binding/data-binding';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,EmployeeList, Variables, DataBinding,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('DANTE');
}
