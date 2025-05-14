export enum Paths {
  Login = "/auth/login",
  Register = "/auth/register",
  ForgotPassword = "/auth/forgot-password",

  Home = "/",
}

export const PRIVATE_PATHS = [Paths.Home];

export const AUTH_PATHS = [Paths.Login, Paths.Register, Paths.ForgotPassword];
