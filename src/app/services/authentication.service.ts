// angular import
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';

// project import

// Import the 'map' operator from 'rxjs/operators'
import { catchError } from 'rxjs/operators';
// import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject, throwError } from 'rxjs';
import { StorageService } from './storage.service';
import { LocalUser, UsuarioDTO } from '../models/usuario.dto';
import { API_CONFIG, GLOBALS } from '../app-config';
import { ToastrService } from 'ngx-toastr';


@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  jwtHelperService: JwtHelperService = new JwtHelperService();

  user: UsuarioDTO = {};
  usuario!: UsuarioDTO;
  user$ = (new BehaviorSubject<UsuarioDTO>(this.user));

  perfis0!: string;
  perfis1!: string;

  private router = inject(Router);
  private http = inject(HttpClient);
  private storage = inject(StorageService);
  private toast = inject(ToastrService);


  constructor() { }

  login(email: string, password: string) {
    return this.http.post(`${API_CONFIG.baseUrl}/login`, { email, password },
      {
        observe: 'response',
        responseType: 'text'
      });
  }

  refreshToken() {
    return this.http.post(
      `${API_CONFIG.baseUrl}/auth/refresh_token`, {},
      {
        observe: 'response',
        responseType: 'text'
      });
  }

  successfulLogin(authorizationValue: any) {
    const tok = authorizationValue?.substring(7);
    const email = this.jwtHelperService.decodeToken(tok).sub;
    const user: LocalUser = {
      email: this.jwtHelperService.decodeToken(tok).sub,
      name: this.user.name,
      perfil: GLOBALS.perfil,
      imageUrl: ''
    };

    this.storage.setLocalToken(tok);
    this.storage.setLocalUser(user);

    if (email) {
      this.http.get<any>(`${API_CONFIG.baseUrl}/usuarios/email?value=${email}`)
        .subscribe({
          next: (response) => {
            this.usuario = response;
            this.perfis0 = response['perfis'][0]
            this.perfis1 = response['perfis'][1]
            this.perfil();

            const user: LocalUser = {
              email: this.usuario.email,
              name: this.usuario.name,
              perfil: GLOBALS.perfil,
              imageUrl: this.usuario.imageUrl
            };
            this.user = user;
            this.storage.setLocalUser(user);

            return user;
          },
          error: () => {
            catchError((error) => {
              return throwError(() => error);
            });
          }
        })
    }
  }

  private perfil() {// perfil de ADMIN
    if (this.perfis0 === 'ADMIN' || this.perfis1 === 'ADMIN') { // Se for ADMIN
      GLOBALS.perfil = 'ADMIN'
    } else { // Se for USUARIO
      GLOBALS.perfil = 'USUARIO'
    }
  }

  checkLocalUser() {
    const localUser = this.storage.getLocalUser();
    if (localUser && localUser.email) {
      const email = localUser.email;
       this.http.get(`${API_CONFIG.baseUrl}/users/email?value=${email}`)
    }
  }
  

  logout() {
    this.storage.setLocalToken('');
    this.storage.setLocalUser('');
    this.storage.setLocalIgreja('');
    GLOBALS.igrejaId = 0;
    GLOBALS.nomeUsuario = 'IEAD';
    GLOBALS.nomeUsuario = '';
    GLOBALS.perfil = '';
    this.toast.info('Usuario desconectado com sucesso.')
    this.router.navigate(['/login']);
  }
}
