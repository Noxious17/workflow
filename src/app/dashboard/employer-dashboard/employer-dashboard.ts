import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Navbar } from '../../component/navbar/navbar';
import { Footer } from "../../component/footer/footer";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employer-dashboard',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, Navbar, Footer,RouterLink],
  templateUrl: './employer-dashboard.html',
  styleUrls: ['./employer-dashboard.css'],
})
export class EmployerDashboard {

  username = '';
  jobTitle = '';
  company = '';
  budget: number | null = null;

  jobs: any[] = [];


  ngOnInit() {
  const data = localStorage.getItem('jobs');
  this.jobs = data ? JSON.parse(data) : [];
}
  postJob() {
    if (this.jobTitle && this.company && this.budget) {
      this.jobs.push({
        title: this.jobTitle,
        company: this.company,
        budget: this.budget
      });

      this.jobTitle = '';
      this.company = '';
      this.budget = null;
    } else {
      alert('Fill all fields');
    }
  }

  deleteJob(index: number) {
    this.jobs.splice(index, 1);
  }
}
