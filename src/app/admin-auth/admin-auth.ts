import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-auth',
  imports: [FormsModule,CommonModule],
  templateUrl: './admin-auth.html',
  styleUrl: './admin-auth.css'
})
export class AdminAuth {
  activeTab: 'login' | 'signup' = 'login';
  loginEmail = '';
  loginPassword = '';
  signupEmail = '';
  signupPassword = '';
  signupConfirmPassword = '';
  adminKey = '';
  error = '';
  loading = false;

  constructor(public http: HttpClient) {}

  handleLogin() {
    if (!this.loginEmail || !this.loginPassword) {
      this.error = 'Please fill in all fields';
      return;
    }

    this.loading = true;
    this.error = '';

    this.http.post<any>('http://localhost/backend/login.php', {
      email: this.loginEmail,
      password: this.loginPassword
    }).subscribe({
      next: res => {
        if (!res.success) {
          this.error = 'Invalid email or password';
        }
        this.loading = false;
      },
      error: () => {
        this.error = 'Server error';
        this.loading = false;
      }
    });
  }

  handleSignup() {
    if (!this.signupEmail || !this.signupPassword || !this.signupConfirmPassword || !this.adminKey) {
      this.error = 'Please fill in all fields';
      return;
    }
    if (this.signupPassword !== this.signupConfirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }
    if (this.signupPassword.length < 6) {
      this.error = 'Password must be at least 6 characters long';
      return;
    }

    this.loading = true;
    this.error = '';

    this.http.post<any>('http://localhost/backend/signup.php', {
      email: this.signupEmail,
      password: this.signupPassword,
      adminKey: this.adminKey
    }).subscribe({
      next: res => {
        if (!res.success) {
          this.error = 'Invalid admin key or signup failed';
        }
        this.loading = false;
      },
      error: () => {
        this.error = 'Server error';
        this.loading = false;
      }
    });
  }
}
