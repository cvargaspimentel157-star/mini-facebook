import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { TimelineComponent } from './timeline/timeline';
import { PerfilComponent } from './perfil/perfil';
import { HomeComponent } from './home/home';
import { AmigosComponent } from './amigos/amigos';
import { MensajesComponent } from './mensajes/mensajes';


export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'timeline', component: TimelineComponent },
  { path: 'perfil', component: PerfilComponent },
  { path: 'home', component: HomeComponent },
  { path: 'amigos', component: AmigosComponent },
  { path: 'mensajes', component: MensajesComponent },

];

