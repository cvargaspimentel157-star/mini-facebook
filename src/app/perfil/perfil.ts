import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css']
})
export class PerfilComponent {
  nombre = 'Usuario Ejemplo';
  descripcion = 'Aquí puedes escribir una pequeña biografía o descripción.';
  imagenPerfil = 'assets/perfil-ejemplo.jpg'; // Puedes cambiarla luego
}
