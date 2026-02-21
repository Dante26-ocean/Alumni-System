import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  deptname: string = 'IT';
  className: string = 'warning';
  inpuType="checkbox";

  showMessage() {
    alert('Warning: This is a warning message!');
  }
  changeCourse() {
    alert('Course has been changed!');
  }
}
