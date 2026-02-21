import { Component, signal } from '@angular/core';
import { DataBinding } from './components/data-binding/data-binding';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DataBinding],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal("Dante's website");

  count = 0;

  increase() {
    this.count += 2;
    console.log(this.count);
  }
}
