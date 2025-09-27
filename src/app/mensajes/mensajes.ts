import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Mensaje {
  de: string;
  contenido: string;
  fecha: Date;
}

@Component({
  selector: 'app-mensajes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mensajes.html',
  styleUrls: ['./mensajes.css']
})
export class MensajesComponent {
  mensajes: Mensaje[] = [
    { de: 'Juan', contenido: 'Hola, ¿cómo estás?', fecha: new Date() },
    { de: 'Ana', contenido: '¿Vas a conectarte después?', fecha: new Date() }
  ];

  nuevoMensaje = '';

  enviarMensaje() {
    if (this.nuevoMensaje.trim()) {
      this.mensajes.push({
        de: 'Yo',
        contenido: this.nuevoMensaje,
        fecha: new Date()
      });
      this.nuevoMensaje = '';
    }
  }
}
