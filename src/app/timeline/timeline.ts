import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Post {
  usuario: string;
  contenido: string;
  fecha: Date;
  likes: number;
  comentarios: string[];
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
    {
      usuario: 'Juan',
      contenido: '¡Hola a todos!',
      fecha: new Date(),
      likes: 0,
      comentarios: []
    },
    {
      usuario: 'Ana',
      contenido: 'Disfrutando mi café ☕',
      fecha: new Date(),
      likes: 2,
      comentarios: ['¡Qué rico!', 'Yo también quiero!']
    }
  ];

  nuevoPost: string = '';
  nuevoComentario: string = '';

  agregarPost() {
    if (this.nuevoPost.trim()) {
      this.posts.unshift({
        usuario: 'Yo',
        contenido: this.nuevoPost,
        fecha: new Date(),
        likes: 0,
        comentarios: []
      });
      this.nuevoPost = '';
    }
  }

  darLike(post: Post) {
    post.likes++;
  }

  agregarComentario(post: Post) {
    if (this.nuevoComentario.trim()) {
      post.comentarios.push(this.nuevoComentario);
      this.nuevoComentario = '';
    }
  }
}
