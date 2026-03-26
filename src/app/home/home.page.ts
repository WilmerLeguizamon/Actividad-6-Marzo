import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',  // Cambiar a 'app-home'
  templateUrl: './home.page.html',  // Cambiar a './home.page.html'
  styleUrls: ['./home.page.scss'],  // Cambiar a './home.page.scss'
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class HomePage {
  mensaje = 'Bienvenido a la tienda';
}