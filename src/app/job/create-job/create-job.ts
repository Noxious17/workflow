import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-job',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-job.html',
  styleUrls: ['./create-job.css'],
})
export class CreateJob {

  constructor(private router: Router) {} // 🔥 correct injection

  jobData = {
    title: '',
    description: '',
    budget: '',
    skills: '',
    deadline: ''
  };

  onCreateJob() {

    // validation
    if (!this.jobData.title || !this.jobData.budget) {
      alert('Fill required fields ❌');
      return;
    }

    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');

    jobs.push(this.jobData);

    localStorage.setItem('jobs', JSON.stringify(jobs));

    alert('Job Posted Successfully 🚀');

    // reset
    this.jobData = {
      title: '',
      description: '',
      budget: '',
      skills: '',
      deadline: ''
    };

    // 🔥 REDIRECT BACK TO EMPLOYER
    this.router.navigate(['/employer-dashboard']);
  }
}
