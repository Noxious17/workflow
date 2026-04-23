import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, Navbar, Footer],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {

  title = 'Freelance Job Portal';
  subtitle = 'Find jobs, hire talent, grow your career';

}
