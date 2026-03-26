import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class LoginPage {
  usuario: string = '';
  password: string = '';

  constructor(private router: Router) {}

  login() {
    console.log('Login ejecutado', this.usuario, this.password); // Para debug
    
    if (this.usuario && this.password) {
      this.router.navigate(['/tienda']);
    } else {
      alert('Por favor complete todos los campos');
    }
  }
}