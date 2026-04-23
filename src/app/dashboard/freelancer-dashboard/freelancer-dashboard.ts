import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Footer } from "../../component/footer/footer";
import { Navbar } from "../../component/navbar/navbar";

@Component({
  selector: 'app-freelancer-dashboard',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, Footer, Navbar],
  templateUrl: './freelancer-dashboard.html',
  styleUrls: ['./freelancer-dashboard.css'],
})
export class FreelancerDashboard implements OnInit {

  username = '';
  searchText: string = '';
  selectedCategory = 'all';

  jobs: any[] = [];
  showJobs: boolean = false; // 🔥 toggle

  constructor(private router: Router) {}

  ngOnInit() {
    this.username = localStorage.getItem('user') || '';

    // 🔥 default jobs (first time)
    if (!localStorage.getItem('jobs')) {
      const defaultJobs = [
        {
          id: 1,
          title: 'Frontend Developer',
          company: 'Tech Corp',
          salary: '5 LPA',
          location: 'Remote',
          category: 'frontend',
          skills: ['Angular', 'CSS'],
          description: 'Build UI using Angular'
        },
        {
          id: 2,
          title: 'Backend Developer',
          company: 'Code Pvt Ltd',
          salary: '6 LPA',
          location: 'Bangalore',
          category: 'backend',
          skills: ['Node.js', 'MongoDB'],
          description: 'Work on APIs'
        }
      ];
      localStorage.setItem('jobs', JSON.stringify(defaultJobs));
    }

    this.loadJobs();
  }
  goToJobListPage() {
  this.router.navigate(['/job-list']);
}
  loadJobs() {
    const data = localStorage.getItem('jobs');
    this.jobs = data ? JSON.parse(data) : [];
  }

  // 🔥 button click → show jobs
  toggleJobs() {
    this.showJobs = !this.showJobs;
  }

  // 🔍 filter
  get filteredJobs() {
    return this.jobs.filter(job => {

      const matchText =
        (job.title || '').toLowerCase().includes(this.searchText.toLowerCase()) ||
        (job.company || '').toLowerCase().includes(this.searchText.toLowerCase());

      const matchCategory =
        this.selectedCategory === 'all' ||
        job.category === this.selectedCategory;

      return matchText && matchCategory;
    });
  }

  clearSearch() {
    this.searchText = '';
  }

  applyJob(job: any) {
    alert(`Applied to ${job.title} 🚀`);
  }

  saveJob(job: any) {
    let saved = JSON.parse(localStorage.getItem('savedJobs') || '[]');

    const exists = saved.find((j: any) => j.id === job.id);
    if (!exists) {
      saved.push(job);
      localStorage.setItem('savedJobs', JSON.stringify(saved));
      alert('Saved ✅');
    } else {
      alert('Already Saved ⚠️');
    }
  }

  viewDetails(job: any) {
    this.router.navigate(['/job-detail', job.id]);
  }
}
