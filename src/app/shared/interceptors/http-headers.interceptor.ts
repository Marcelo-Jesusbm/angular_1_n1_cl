import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Interceptador HTTP para adicionar headers comuns
 *
 * Responsabilidades:
 * - Adicionar Content-Type padrão
 * - Adicionar headers de autenticação (JWT)
 * - Adicionar headers customizados
 * - Configurar cors
 *
 * Para usar este interceptador, adicione em app.config.ts:
 * @example
 * import { HTTP_INTERCEPTORS } from '@angular/common/http';
 * import { HttpHeadersInterceptor } from './shared/interceptors/http-headers.interceptor';
 *
 * providers: [
 *   { provide: HTTP_INTERCEPTORS, useClass: HttpHeadersInterceptor, multi: true }
 * ]
 */
@Injectable()
export class HttpHeadersInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Cria uma cópia da requisição com headers adicionados
    let modifiedRequest = request.clone({
      setHeaders: {
        // Headers padrão
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    });

    // Adiciona token JWT se disponível (exemplo)
    // const token = localStorage.getItem('auth_token');
    // if (token) {
    //   modifiedRequest = modifiedRequest.clone({
    //     setHeaders: {
    //       'Authorization': `Bearer ${token}`
    //     }
    //   });
    // }

    // Adiciona headers customizados para CORS
    // modifiedRequest = modifiedRequest.clone({
    //   setHeaders: {
    //     'X-Requested-With': 'XMLHttpRequest'
    //   }
    // });

    return next.handle(modifiedRequest);
  }
}

/**
 * EXEMPLO DE USO COM AUTENTICAÇÃO JWT:
 *
 * if (token) {
 *   modifiedRequest = modifiedRequest.clone({
 *     setHeaders: {
 *       'Authorization': `Bearer ${token}`
 *     }
 *   });
 * }
 *
 * Isso será automaticamente incluído em TODAS as requisições HTTP
 */

