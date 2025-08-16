// Angular imports
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// project import

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'error-404',
        loadComponent: () =>
          import('./error/error.component').then((c) => c.ErrorComponent),
      },
      {
        path: 'error-500',
        loadComponent: () =>
          import('./error-two/error-two.component').then(
            (c) => c.ErrorTwoComponent
          ),
      },
      {
        path: 'error-401',
        loadComponent: () =>
          import('./unauthorize-error/unauthorize-error.component').then(
            (c) => c.UnauthorizeErrorComponent
          ),
      },
      {
        path: 'coming-soon',
        loadComponent: () =>
          import('./coming-soon/coming-soon.component').then(
            (c) => c.ComingSoonComponent
          ),
      },
      {
        path: 'under-construct',
        loadComponent: () =>
          import('./under-construct/under-construct.component').then(
            (c) => c.UnderConstructComponent
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MaintenanceRoutingModule {}
