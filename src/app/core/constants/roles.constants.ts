export const ROLES = {
  admin: 'ADMIN',
  soporte: 'SOPORTE',
  usuario: 'USUARIO'
} as const;

export type AppRole = (typeof ROLES)[keyof typeof ROLES];
