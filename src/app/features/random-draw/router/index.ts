import { Routes } from "@angular/router";


export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('../random-draw.component').then(m => m.RandomDrawComponent)
  }
]
