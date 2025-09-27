import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // ✅ IMPORTANTE

@Component({
  selector: 'app-home',
  standalone: true, // si usas standalone
  imports: [RouterModule], // 
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {}
