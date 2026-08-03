import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthState } from './auth-state.service';

@Component({
  selector: 'app-auth',
  imports: [FormsModule,],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  mode: 'login' | 'signup' = 'login';

  loginData = { email: '', password: '' };
  signupData = { name: '', email: '', phone: '', password: '', confirmPassword: '' };

constructor(private router: Router, private authState: AuthState) {}

  onLogin() {
    console.log('Login data:', this.loginData);
    this.authState.login();       
    this.router.navigate(['/home']);
  }

  onSignup() {
    if (this.signupData.password !== this.signupData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    console.log('Signup data:', this.signupData);
    this.mode = 'login';
  }
}