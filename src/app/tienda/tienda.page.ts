import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-tienda',
  templateUrl: './tienda.page.html',
  styleUrls: ['./tienda.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class TiendaPage implements OnInit {
  productos = [
    { id: 1, nombre: 'Producto 1', precio: 100 },
    { id: 2, nombre: 'Producto 2', precio: 200 },
    { id: 3, nombre: 'Producto 3', precio: 300 }
  ];
  
  carrito: any[] = [];
  total: number = 0;

  constructor(private storage: Storage) {}

  async ngOnInit() {
    await this.storage.create();
    await this.cargarCarrito();
  }

  async cargarCarrito() {
    const carritoGuardado = await this.storage.get('carrito');
    const totalGuardado = await this.storage.get('total');
    
    if (carritoGuardado) {
      this.carrito = carritoGuardado;
    }
    if (totalGuardado) {
      this.total = totalGuardado;
    }
  }

  async guardarCarrito() {
    await this.storage.set('carrito', this.carrito);
    await this.storage.set('total', this.total);
  }

  async agregar(p: any) {
    this.carrito.push(p);
    this.total += p.precio;
    await this.guardarCarrito();
  }

  async eliminar(index: number) {
    this.total -= this.carrito[index].precio;
    this.carrito.splice(index, 1);
    await this.guardarCarrito();
  }
}