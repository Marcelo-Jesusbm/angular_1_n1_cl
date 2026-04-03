import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

/**
 * Interceptador HTTP para tratamento de erros
 *
 * Responsabilidades:
 * - Capturar erros de requisições HTTP
 * - Log de erros para debugging
 * - Tratamento centralizado de erros
 * - Futuro: Refresh de token, retry automático, etc.
 *
 * Para usar este interceptador, adicione em app.config.ts:
 * @example
 * import { HTTP_INTERCEPTORS } from '@angular/common/http';
 * import { HttpErrorInterceptor } from './shared/interceptors/http-error.interceptor';
 *
 * providers: [
 *   { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true }
 * ]
 */
@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        // Log do erro no console para debugging
        console.error('Erro HTTP:', {
          status: error.status,
          statusText: error.statusText,
          message: error.message,
          url: error.url,
          error: error.error
        });

        // Tratamento específico por status de erro
        switch (error.status) {
          case 0:
            // Erro de conexão (servidor não respondendo)
            console.warn('Não foi possível conectar ao servidor API');
            break;
          case 400:
            // Bad Request
            console.error('Requisição inválida');
            break;
          case 401:
            // Unauthorized - token expirado ou inválido
            console.error('Não autorizado. Faça login novamente.');
            // Futura implementação: redirecionar para login
            break;
          case 403:
            // Forbidden - sem permissão
            console.error('Acesso negado');
            break;
          case 404:
            // Not Found
            console.error('Recurso não encontrado');
            break;
          case 500:
            // Internal Server Error
            console.error('Erro interno do servidor');
            break;
          default:
            console.error(`Erro HTTP ${error.status}`);
        }

        // Propaga o erro para ser tratado nos componentes/serviços
        return throwError(() => error);
      })
    );
  }
}

