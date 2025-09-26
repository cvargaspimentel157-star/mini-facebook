import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  constructor(private router: Router) {}

  login() {
    if (this.username && this.password) {
      // Aquí iría la lógica real de autenticación
      console.log('Usuario logueado:', this.username);
      this.router.navigate(['/timeline']);
    } else {
      alert('Por favor ingrese usuario y contraseña');
    }
  }
}