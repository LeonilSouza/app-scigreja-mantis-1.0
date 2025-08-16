// Angular Imports
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// project import
import { AdminLayout } from './theme/layout/admin-layout/admin-layout.component';
import { GuestLayouts } from './theme/layout/guest-layout/guest-layout.component';
import { AuthGuardChild } from './theme/shared//_helpers/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: GuestLayouts,
    children: [
      {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full',
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/authentication/auth-login/auth-login.component').then(
            (c) => c.AuthLoginComponent
          ),
      },
      {
        path: 'auth',
        canActivateChild: [AuthGuardChild],
        loadChildren: () =>
          import('./pages/authentication/authentication.module').then(
            (m) => m.AuthenticationModule
          ),
      },
      {
        path: 'maintenance',
        canActivateChild: [AuthGuardChild],
        loadChildren: () =>
          import('./pages/maintenance/maintenance.module').then(
            (m) => m.MaintenanceModule
          ),
      },
    ],
  },
  {
    path: '',
    component: AdminLayout,
    canActivateChild: [AuthGuardChild],
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
      },

      {
        path: 'layout',
        loadChildren: () =>
          import('./layouts/layouts.module').then((m) => m.LayoutsModule),
      },
      {
        path: 'disciplinas',
        loadChildren: () =>
          import('./pages/cadastro/disciplina/disciplina.routes').then(
            (d) => d.DISCIPLINA_ROUTES
          ),
      },
      {
        path: 'form-basic',
        loadComponent: () => import('../app/forms/forms-elements/form-basic/form-basic.component'
          ).then((c) => c.FormBasicComponent),
      },
      {
        path: 'forms-layouts',
        loadComponent: () => import('../app/forms/forms-layouts/form-multicolumn/form-multicolumn.component'
          ).then((c) => c.FormMulticolumnComponent),
      },
    ],
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import(
        './pages/maintenance/unauthorize-error/unauthorize-error.component'
      ).then((c) => c.UnauthorizeErrorComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/maintenance/error/error.component').then(
        (c) => c.ErrorComponent
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
