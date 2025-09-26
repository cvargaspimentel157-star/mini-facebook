import { Component } from '@angular/core';
import { Routes } from '@angular/router'; 
import { TimelineComponent } from '../timeline/timeline';
import { LoginComponent } from '../login/login';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  
}

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'timeline', component: TimelineComponent }
    ]
  }
];
