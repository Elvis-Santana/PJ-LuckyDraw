import { Routes } from "@angular/router";



export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('../gerenciador.component').then(m => m.GerenciadorComponent)
  }
]
