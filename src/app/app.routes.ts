import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'csr', pathMatch: 'full' },
  {
    path: 'csr',
    loadComponent: () => import('./csr.component').then(m => m.CsrComponent),
  },
  {
    path: 'ssr',
    loadComponent: () => import('./ssr.component').then(m => m.SsrComponent),
  },
  {
    path: 'ssg',
    loadComponent: () => import('./ssg.component').then(m => m.SsgComponent),
  },
  { path: '**', redirectTo: 'ssr' }
];
