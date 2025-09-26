import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { TimelineComponent } from './timeline/timeline.component';
import { PerfilComponent } from './perfil/perfil.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'timeline', component: TimelineComponent },
  { path: 'perfil/:id', component: PerfilComponent },
];

