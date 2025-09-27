import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-amigos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './amigos.html',
  styleUrls: ['./amigos.css']
})
export class AmigosComponent {
  amigos = [
    { nombre: 'Juan Pérez', imagen: 'assets/amigo1.jpg' },
    { nombre: 'Ana Torres', imagen: 'assets/amigo2.jpg' },
    { nombre: 'Carlos Díaz', imagen: 'assets/amigo3.jpg' }
  ];
}
