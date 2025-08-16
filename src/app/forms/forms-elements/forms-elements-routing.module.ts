// Angular imports
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// project import

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'form-basic',
        loadComponent: () => import('./form-basic/form-basic.component').then((c) => c.FormBasicComponent),
      
      },
      {
        path: 'form-options',
        loadComponent: () => import('./form-options/form-options.component').then((c) => c.FormOptionsComponent),
      
      },
      {
        path: 'input-group',
        loadComponent: () => import('./input-group/input-group.component').then((c) => c.InputGroupComponent),
      
      },
      {
        path: 'checkbox',
        loadComponent: () => import('./frm-checkbox/frm-checkbox.component').then((c) => c.FrmCheckboxComponent),
      
      },
      {
        path: 'radio',
        loadComponent: () => import('./frm-radio/frm-radio.component').then((c) => c.FrmRadioComponent),
      
      },
      {
        path: 'switch',
        loadComponent: () => import('./frm-switch/frm-switch.component').then((c) => c.FrmSwitchComponent),
      
      },
      {
        path: 'mega-option',
        loadComponent: () => import('./mega-option/mega-option.component').then((c) => c.MegaOptionComponent),
      
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FormsElementsRoutingModule {}
