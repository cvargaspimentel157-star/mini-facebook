import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Post {
  usuario: string;
  contenido: string;
  fecha: Date;
}

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './timeline.html',
  styleUrls: ['./timeline.css']
})
export class TimelineComponent {
  posts: Post[] = [
    { usuario: 'Juan', contenido: '¡Hola a todos!', fecha: new Date() },
    { usuario: 'Ana', contenido: 'Disfrutando mi café ☕', fecha: new Date() }
  ];

  nuevoPost: string = '';

  agregarPost() {
    if (this.nuevoPost.trim()) {
      this.posts.unshift({
        usuario: 'Yo',
        contenido: this.nuevoPost,
        fecha: new Date()
      });
      this.nuevoPost = '';
    }
  }
}