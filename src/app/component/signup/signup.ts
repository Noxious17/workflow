import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from "../navbar/navbar";

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup {

  username = '';
  email = '';
  password = '';
  role = 'freelancer';

  constructor(private router: Router) {}

  onSignup() {
    if (this.username && this.email && this.password) {

      localStorage.setItem('user', this.username);
      localStorage.setItem('role', this.role);

      alert('Signup Successful 🚀');

      this.router.navigate(['/']);

    } else {
      alert('Please fill all fields');
    }
  }
}
