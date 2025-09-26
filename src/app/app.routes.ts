import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { TimelineComponent } from './timeline/timeline';
import { Perfil } from './perfil/perfil';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'timeline', component: TimelineComponent },
  { path: 'perfil/:id', component: Perfil },
];

