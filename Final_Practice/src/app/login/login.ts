import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../core/services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    const success = this.authService.login(this.username, this.password);

    if (success) {
      this.router.navigate(['/dashboard/event-binding']);
    } else {
      this.errorMessage = 'Invalid credentials';
    }
  }
}