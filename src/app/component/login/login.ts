import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from "../navbar/navbar";

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [NgIf, RouterLink, FormsModule, Navbar],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {

  showForgot = false;
  email: any;

  username = '';
  password = '';

  constructor(private router: Router) {}

  toggleForgot() {
    this.showForgot = !this.showForgot;
  }

  onLogin() {
  if (this.username && this.password) {

    localStorage.setItem('user', this.username);
    const role = localStorage.getItem('role');

    if (role === 'employer') {
      this.router.navigate(['/employer-dashboard']);
    } else {
      this.router.navigate(['/freelancer-dashboard']);
    }

  } else {
    alert('Fill all fields');
  }
}
  onReset() {
    console.log('Reset link sent');
  }
}
