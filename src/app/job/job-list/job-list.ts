import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Footer } from "../../component/footer/footer";
import { Navbar } from "../../component/navbar/navbar";

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, Footer, Navbar],
  templateUrl: './job-list.html',
  styleUrls: ['./job-list.css']
})
export class JobList implements OnInit {

  jobs: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    const data = localStorage.getItem('jobs');
    this.jobs = data ? JSON.parse(data) : [];
  }

  viewJob(index: number) {
    this.router.navigate(['/job-detail', index]); // 👈 ID pass
  }
}
