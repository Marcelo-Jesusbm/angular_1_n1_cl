/**
 * Configuração de Ambiente - Production
 *
 * Este arquivo é usado em produção (npm run build)
 * Otimizado para performance e segurança
 */
export const environment = {
  /** Se está em modo production */
  production: true,

  /** URL base da API do backend (Spring Boot) */
  apiUrl: 'https://api.seudominio.com/api',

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
    logHttpRequests: false,

    /** Se deve fazer log de erros HTTP */
    logHttpErrors: true,

    /** Nível de log (debug, info, warn, error) */
    logLevel: 'error'
  }
};

/**
 * IMPORTANTE: Atualize a URL da API para o seu domínio de produção
 * Exemplo: https://api.seudominio.com/api
 *
 * ⚠️ NUNCA deixe URLs de localhost ou development aqui!
 */

