import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('../lucky-draw.component').then(m => m.LuckyDrawComponent)
  }
]
