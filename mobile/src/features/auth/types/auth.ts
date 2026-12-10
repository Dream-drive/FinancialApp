export type SessionUser = {
  id: number;
  full_name: string;
  email: string;
};

export type AuthSession = {
  token: string;
  user: SessionUser;
};

export type RegisteredUser = {
  id?: number;
  full_name: string;
  email: string;
};

export type LoggedInUser = {
  id: number;
  full_name: string;
  email: string;
};
