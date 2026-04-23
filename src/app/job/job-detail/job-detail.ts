import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [NgIf],
  templateUrl: './job-detail.html',
  styleUrls: ['./job-detail.css']
})
export class JobDetail implements OnInit {

  job: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');
    console.log('Route ID:', id); // 🔥 DEBUG

    const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
    console.log('All jobs:', jobs); // 🔥 DEBUG

    const index = Number(id);

    if (!isNaN(index) && jobs.length > index) {
      this.job = jobs[index];
      console.log('Selected job:', this.job); // 🔥 DEBUG
    } else {
      console.error('Job not found ❌');
    }
  }
  
}
