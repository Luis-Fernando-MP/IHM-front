import { Routes } from '@angular/router';

import { ROLES } from './core/constants/roles.constants';
import { authGuard } from './core/guards/auth.guard';
import { redirectAuthenticatedGuard } from './core/guards/redirect-authenticated.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login'
  },
  {
    path: 'login',
    canActivate: [redirectAuthenticatedGuard],
    loadComponent: () =>
      import('./features/auth/pages/login-page/login-page.component').then(
        (m) => m.LoginPageComponent
      )
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/shell/app-shell.component').then((m) => m.AppShellComponent),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard-page/dashboard-page.component').then(
            (m) => m.DashboardPageComponent
          )
      },
      {
        path: 'incidencias',
        canActivate: [roleGuard],
        data: {
          roles: [ROLES.admin, ROLES.soporte]
        },
        loadComponent: () =>
          import('./features/incidencias/pages/incidencias-list-page/incidencias-list-page.component').then(
            (m) => m.IncidenciasListPageComponent
          )
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
