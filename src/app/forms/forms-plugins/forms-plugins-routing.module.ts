// project import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// project import

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'picker',
        loadComponent: () => import('./forms-picker/forms-picker.component'),
      },
      {
        path: 'color-picker',
        loadComponent: () => import('./color-picker/color-picker.component'),
      },
      {
        path: 'select',
        loadComponent: () =>
          import('./forms-select/forms-select.component').then(
            (c) => c.FrmSelectComponent
          ),
      },
      {
        path: 're-captcha',
        loadComponent: () =>
          import('./re-captcha/re-captcha.component').then(
            (c) => c.ReCaptchaComponent
          ),
      },
      {
        path: 'input-mask',
        loadComponent: () =>
          import('./input-mask/input-mask.component').then(
            (c) => c.InputMaskComponent
          ),
      },
      {
        path: 'clipboard',
        loadComponent: () =>
          import('./clipboard/clipboard.component').then(
            (c) => c.ClipboardComponent
          ),
      },
      {
        path: 'typeahead',
        loadComponent: () =>
          import('./typeahead/typeahead.component').then(
            (c) => c.TypeaheadComponent
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FormsPluginsRoutingModule {}
