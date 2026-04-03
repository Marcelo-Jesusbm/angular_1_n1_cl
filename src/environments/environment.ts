/**
 * Configuração de Ambiente - Development
 *
 * Este arquivo é usado durante o desenvolvimento (npm start)
 * Para produção, use environment.prod.ts
 */
export const environment = {
  /** Se está em modo production */
  production: false,

  /** URL base da API do backend (Spring Boot) */
  apiUrl: 'http://localhost:8080/api',

  /** Configurações de requisições HTTP */
  http: {
    /** Timeout padrão para requisições (ms) */
    timeout: 30000,

    /** Se deve fazer retry automático em falhas */
    retryEnabled: true,

    /** Número de retries */
    retryCount: 3,

    /** Delay entre retries (ms) */
    retryDelay: 1000
  },

  /** Configurações de logging */
  logging: {
    /** Se deve fazer log de requisições HTTP */
    logHttpRequests: true,

    /** Se deve fazer log de erros HTTP */
    logHttpErrors: true,

    /** Nível de log (debug, info, warn, error) */
    logLevel: 'debug'
  }
};

/**
 * Exemplo de uso:
 *
 * import { environment } from '../environments/environment';
 *
 * export class ProdutoService {
 *   private apiUrl = `${environment.apiUrl}/produtos`;
 *
 *   constructor(private http: HttpClient) {
 *     if (environment.logging.logHttpRequests) {
 *       console.log('Conectando à API:', this.apiUrl);
 *     }
 *   }
 * }
 */

