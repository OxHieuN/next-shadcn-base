import { IResponse } from "./../../types/common";
export enum UserRole {
  STUDENT = 1,
  TEACHER = 2,
}

export interface Account {
  id: string;
  deviceToken?: string;
  userName: string;
  email: string;
  emailConfirmed: boolean;
  twoFactorEnabled: boolean;
  isOnline: boolean;
  language: {
    code: string;
    id: number;
    name: string;
  };
  createdDate: string;
  modifiedDate: string | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export type LoginResponse = IResponse<{ user: Account; token: string | null }>;

export type RegisterResponse = IResponse<{ user: Account }>;

export type VerifyOTPResponse = IResponse<{
  user: Account;
  token: string | null;
}>;

export interface RegisterPayload {
  email: string;
  password: string;
  language: 1;
}

export interface VerifyAccountOTPPayload {
  email: string;
  verifyType: number;
  otp: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  password: string;
  otp: string;
}

export interface UpdatePasswordPayload {
  password: string;
  newPassword: string;
}

export interface UpdateAccountPayload {
  deviceToken: string;
  timezone: string;
  deviceOS: string;
  language: number;
  twoFactorEnabled: boolean;
}
