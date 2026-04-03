import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { routes } from './app.routes';

/**
 * Configuração global da aplicação Angular
 * Inclui providers para roteamento, HTTP client e tratamento de erros
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    /**
     * Habilita HttpClient com suporte a interceptadores
     * Pronto para consumir APIs (como Spring Boot)
     *
     * withInterceptorsFromDi() permite usar interceptadores via DI
     * Útil para adicionar headers, autenticação, etc.
     */
    provideHttpClient(
      withInterceptorsFromDi()
    )
  ]
};
