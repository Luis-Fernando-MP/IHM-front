export const API_CONFIG = {
  /*
   * Cambia esta URL para apuntar a tu backend Spring Boot.
   * Ejemplo:
   * baseUrl: 'http://localhost:8080/api'
   */
  baseUrl: 'http://localhost:8080/api',
  endpoints: {
    login: '/auth/login',
    incidencias: '/incidencias'
  }
} as const;
