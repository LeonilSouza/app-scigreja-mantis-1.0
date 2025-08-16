import { Injectable, inject } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';

import { StorageService } from 'src/app/services/storage.service';
import { API_CONFIG } from 'src/app/app-config';

@Injectable()
export class BasicAuthInterceptor implements HttpInterceptor {
  private storage = inject(StorageService);
  
  intercept(request: HttpRequest<string>, next: HttpHandler): Observable<HttpEvent<string>> {
   // adicione o cabeçalho de autenticação com jwt se o usuário estiver logado e a solicitação for para a URL da API
   let localUser = this.storage.getLocalUser();
   let localToken = this.storage.getLocalToken();

    const isApiUrl = request.url.startsWith(API_CONFIG.baseUrl);
     if (localUser && localToken && isApiUrl) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${localToken}`
        }
      });
    }
    return next.handle(request);
  }
}
