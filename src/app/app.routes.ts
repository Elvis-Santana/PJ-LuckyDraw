import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        loadChildren: () => import('./features/home/router/router').then(m => m.routes)
      },
      {
        path: 'lucky/:id',

        loadChildren: () => import('./features/lucky-draw/router/router').then(m => m.routes)
      }
    ]
  }
];
