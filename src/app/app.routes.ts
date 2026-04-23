import { Routes } from '@angular/router';
import { Login } from './component/login/login';
import { Signup } from './component/signup/signup';
import { EmployerDashboard } from './dashboard/employer-dashboard/employer-dashboard';
import { FreelancerDashboard } from './dashboard/freelancer-dashboard/freelancer-dashboard';
import { Home } from './component/home/home';
import { CreateJob } from './job/create-job/create-job';
import { JobList } from './job/job-list/job-list';
import { JobDetail } from './job/job-detail/job-detail';

export const routes: Routes = [
  { path: '', component: Home },
  {path:'login',component: Login},
  { path: 'signup', component: Signup },
  { path: 'employer-dashboard', component: EmployerDashboard },
  { path: 'freelancer-dashboard', component: FreelancerDashboard },
  { path: 'create-job', component: CreateJob },
  {path:'job-list', component:JobList},
  {path: 'job-detail', component:JobDetail},
  { path: 'job-detail/:id', component: JobDetail },

];
