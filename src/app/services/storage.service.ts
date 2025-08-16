import { HttpClient } from '@angular/common/http';
import { Injectable } from "@angular/core";
import { Router } from '@angular/router';
import { UsuarioDTO } from '../models/usuario.dto';
import { STORAGE_KEYS, GLOBALS } from '../app-config';

 


@Injectable({ providedIn: 'root' })
export class StorageService {

    usuario!: UsuarioDTO;

    constructor(
        public http: HttpClient,
        private router: Router,

    ) {
    }

    getLocalToken(): string {
        let tok = localStorage.getItem(STORAGE_KEYS.localToken);
        if (tok === null) {
            return '';
        }
        else {
            return JSON.parse(tok);
        }
    }


    setLocalToken(obj: string) {
        if (obj === null) {
            localStorage.removeItem(STORAGE_KEYS.localToken);
        }
        else {
            localStorage.setItem(STORAGE_KEYS.localToken, JSON.stringify(obj));
        }
    }


    getLocalUser(): any { // Obter um usuario que está no localUser
        let user = localStorage.getItem(STORAGE_KEYS.localUser);
        if (user === null) {
            return null;
        }
        else {
            return JSON.parse(user);
        }
    }

    setLocalUser(obj: any) {  // Armazenar um dado objeto no  localUser
        if (obj === null) {
            localStorage.removeItem(STORAGE_KEYS.localUser);
        }
        else {
            localStorage.setItem(STORAGE_KEYS.localUser, JSON.stringify(obj));
        }
    }


    getLocalIgreja(): any { // Obter um id da igreja que está no localIgreja
        let igr = localStorage.getItem(STORAGE_KEYS.localIgreja);
        if (igr === null) {
            return null;
        }
        else {
            return JSON.parse(igr);
        }
    }

    setLocalIgreja(obj: string) {  // Armazenar um id  objeto no  localIgreja
        if (obj === null) {
            localStorage.removeItem(STORAGE_KEYS.localIgreja);
        }
        else {
            localStorage.setItem(STORAGE_KEYS.localIgreja, JSON.stringify(obj));
        }
    }

    resetLogin() {// Prevene atualização do navegador e Seta os valores Globais
        let igreja = localStorage.getItem(STORAGE_KEYS.localIgreja);
        if (!igreja) {
            this.router.navigate(['login']) //  esta path tstá sincrinizada con app-routing.modules
        } else {
            GLOBALS.igrejaId = this.getLocalIgreja().igrejaId;
            GLOBALS.setorId = this.getLocalIgreja().setorId;
            GLOBALS.nomeIgreja = this.getLocalIgreja().nomeIgreja;
            GLOBALS.nomeUsuario = this.getLocalIgreja().nomeUser;
            GLOBALS.imageUrl = this.getLocalUser().imageUrl;
            GLOBALS.perfil = this.getLocalIgreja().perfil;
        }
    }

}
