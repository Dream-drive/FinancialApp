export type AppScreen =
  | 'splash'
  | 'welcome'
  | 'auth'
  | 'register'
  | 'login'
  | 'dashboard';

export type RegisteredUser = {
  id?: number;
  full_name: string;
  email: string;
};
