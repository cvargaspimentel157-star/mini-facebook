import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  usuario = '';
  password = '';

  

   onLogin(loginForm: NgForm) {
  if (!loginForm.valid) return;

  if (this.usuario === 'admin' && this.password === '12345') {
    this.router.navigate(['/billet']);
  } else {
    alert('Usuario o contraseña incorrectos');
  }
}

 
}
