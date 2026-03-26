import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'tienda',
    loadComponent: () => import('./tienda/tienda.page').then((m) => m.TiendaPage),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];