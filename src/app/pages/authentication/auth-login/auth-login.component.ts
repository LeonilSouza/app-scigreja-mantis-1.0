// Angular import
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router, ActivatedRoute } from '@angular/router';
import {
  FormBuilder,
  FormControl,
  FormGroup,
} from '@angular/forms';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { GLOBALS } from 'src/app/app-config';

// rxjs import

// icons
import { IconService } from '@ant-design/icons-angular';
import { UsuarioDTO } from 'src/app/models/usuario.dto';
import { StorageService } from 'src/app/services/storage.service';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/services/authentication.service';
import { UsuarioService } from 'src/app/services/usuario.service';
import { EyeInvisibleOutline, EyeOutline } from '@ant-design/icons-angular/icons';

@Component({
  selector: 'app-auth-login',
  standalone: true,
  imports: [CommonModule, RouterModule, SharedModule],
  templateUrl: './auth-login.component.html',
  styleUrls: ['./auth-login.component.scss'],
})
export class AuthLoginComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  authenticationService = inject(AuthenticationService);
  private iconService = inject(IconService);
  private storage = inject(StorageService);
  private toast = inject(ToastrService);
  private usuarioService = inject(UsuarioService);

  // public method
  showPassword: boolean = false;
  loginForm!: FormGroup;

  usuario: UsuarioDTO = new UsuarioDTO();
  setorId!: number;
  nome!: any;
  email!: any;
  acessoId!: number;
  perfis0!: string;
  perfis1!: string;

  loading = false;
  submitted = false;
  error = '';
  classList!: { toggle: (arg0: string) => void };

  // constructor
  constructor() {
    this.iconService.addIcon(...[EyeOutline, EyeInvisibleOutline]);
  } 
  
  // gancho do ciclo de vida
  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      id: [null],
      name: [null],
      email: ['leonilsouza@gmail.com'],
      password: ['01020102'],
      perfil: [null],
      imageUrl: [null],
    });
  }

  // public method
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
    const password = document.querySelector('#password');
    const type =
      password?.getAttribute('type') === 'password' ? 'text' : 'password';
    password?.setAttribute('type', type);
  }

  // convenience getter for easy access to form fields
  get formValues() {
    return this.loginForm.controls;
  }

  ionViewDidEnter() {
    // Código para ser executado quando entrar na pagina  e renovar o login. Não consegui achar um evento igual a este do Ionic
    this.authenticationService.refreshToken().subscribe((response) => {
      this.authenticationService.successfulLogin(
        response.headers.get('Authorization')
      );
      this.router.navigate(['/dashboard/default']);
    }),
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      () => {};
  }

  onSubmit() {
    this.submitted = true;

    this.error = '';
    // pare aqui se o formulário for inválido
    if (this.loginForm.invalid) {
      return;
    }
    this.login();
  }

  login(): void {
    this.error = '';
    this.loading = true;
    this.authenticationService
      .login(
        this.formValues?.['email']?.value,
        this.formValues?.['password']?.value
      )
      .subscribe({
        next: (response) => {
          this.authenticationService.successfulLogin(
            response.headers.get('Authorization')
          );
          this.checkAcesso();
          this.router.navigate(['/dashboard/default']);
        },
        error: (error) => {
          this.error = error.message;
          this.loading = false;
        },
      });
  }

  checkAcesso() {
    //VERIFICA SE O USUARIO TEM ACESSO, OU SEJA, IGREJA CADASTRADO NO CADASTRO DE ACESSO DE USUARIO
    const localToken = this.storage.getLocalToken();
    const localUser = this.storage.getLocalUser();
    if (localToken && localUser.email) {
      const email = localUser.email;
      this.usuarioService.getUsuarioFromEmail(email).subscribe({
        next: (response) => {
          this.usuario = response;
          this.acessoId = response['acesso'].length;
          if (this.acessoId === 0) {
            this.toast.warning('Usuario não possui Igreja Cadastrada');
            this.router.navigate(['/dashboard/default']);
          }
          if (this.acessoId !== 0) {
            this.checkLocalUser();
          }
        },
         error: (error) => {
            if (error.status == 403) {
              this.router.navigate(['login'])

            } else {
              this.router.navigate(['login'])
            }
          }
        });
    } else {
      this.router.navigate(['login'])
    }
  }

  checkLocalUser() {
    const localToken = this.storage.getLocalToken();
    const localUser = this.storage.getLocalUser();
    if (localToken && localUser.email) {
      const email = localUser.email;
      this.usuarioService.getUsuarioFromEmail(email).subscribe({
        next: (response) => {
          this.usuario = response;
          this.setorId = response['igrejas'][0].setor.id;
          this.perfis0 = response['perfis'][0];
          this.perfis1 = response['perfis'][1];
          this.nome = this.usuario.name;
          this.email = this.usuario.email;

          GLOBALS.nomeUsuario = this.usuario.name;
          GLOBALS.setorId = this.setorId;
          this.perfil();

          if (
            this.usuario.igrejaAtivaId === null &&
            this.usuario.igrejaAtivaNome === null
          ) {
            GLOBALS.igrejaId = response['igrejas'][0].id;
            (GLOBALS.setorId = response['igrejas'][0].setor.id),
              (GLOBALS.nomeIgreja = response['igrejas'][0].nome);
          } else {
            GLOBALS.igrejaId = this.usuario.igrejaAtivaId;
            (GLOBALS.setorId = response['igrejas'][0].setor.id),
              (GLOBALS.nomeIgreja = this.usuario.igrejaAtivaNome);
          }

          // Grava no locaStorage
          const igr: any = {
            igrejaId: response['igrejas'][0].id,
            setorId: response['igrejas'][0].setor.id,
            nomeIgreja: response['igrejas'][0].nome,
            nomeUser: this.usuario.name,
            perfil: GLOBALS.perfil,
          };
          this.storage.setLocalIgreja(igr);
        },
        error: (error) => {
          if (error.status == 403) {
            this.router.navigate(['login']);
          } else {
            this.router.navigate(['login']);
          }
        },
      });
    } else {
      this.router.navigate(['/login']);
    }
  }

  private perfil() {
    // perfil de ADMIN
    if (this.perfis0 === 'ADMIN' || this.perfis1 === 'ADMIN') {
      // Se for ADMIN
      GLOBALS.perfil = 'ADMIN';
    } else {
      // Se for USUARIO
      GLOBALS.perfil = 'USUARIO';
    }
  }

  socialMedia = [
    { name: 'Google', logo: 'google.svg' },
    { name: 'Twitter', logo: 'twitter.svg' },
    { name: 'Face', logo: 'facebook.svg' },
  ];
}

export function emailValidator(
  control: FormControl
): { [key: string]: any } | null {
  const emailRegexp = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$/;
  if (control.value && !emailRegexp.test(control.value)) {
    return { invalidEmail: true };
  }
  return null;
}
