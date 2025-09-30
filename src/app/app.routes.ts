import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        redirectTo: '',
        pathMatch: 'full'
      },
      {
        path: '',
        loadChildren: () => import('./features/home/router').then(m => m.routes)
      },
      {
        path: 'lucky/:id',

        loadChildren: () => import('./features/lucky-draw/router').then(m => m.routes)
      },
      {
        path: 'random-drow',
        loadChildren: () => import('./features/random-draw/router').then(m => m.routes)
      },
      {
        path: 'gerenciar',
        loadChildren: () => import('./features/gerenciador/router').then(m => m.routes)
      },

    ]

  },
  {
    path: '**',
    redirectTo: '/',
    pathMatch: 'full'
  }
];

