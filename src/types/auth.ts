export type UserRole = 'MANAGER' | 'STORE_KEEPER';

export interface User {
  email: string;
  role: UserRole;
  token: string;
}
