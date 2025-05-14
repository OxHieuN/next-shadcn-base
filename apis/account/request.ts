import { STORAGE_KEYS } from "@/constant/app";
import { LocalStorage } from "@/services/localStorage";
import { request } from "../axios";
import {
  Account,
  ForgotPasswordPayload,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
  UpdateAccountPayload,
  UpdatePasswordPayload,
  VerifyAccountOTPPayload,
} from "./types";

export const getMe = async (): Promise<Account | null> => {
  const token = LocalStorage.get(STORAGE_KEYS.AUTH_TOKEN);

  if (!token) return null;

  const res = await request({
    url: `accounts/me`,
    method: "GET",
  });

  return res?.data;
};

export const login = async (payload: LoginPayload): Promise<LoginResponse> => {
  const data = await request({
    url: `accounts/login`,
    method: "POST",
    data: payload,
  });

  return data;
};

export const register = async (
  payload: RegisterPayload
): Promise<RegisterResponse> => {
  const data = await request({
    url: `accounts`,
    method: "POST",
    data: payload,
  });

  return data;
};

export const verifyOTP = async (payload: VerifyAccountOTPPayload) => {
  const data = await request({
    url: `accounts/otp`,
    method: "POST",
    data: payload,
  });

  return data;
};

export const forgotPassword = async (payload: ForgotPasswordPayload) => {
  const data = await request({
    url: `accounts/passwords/forgot`,
    method: "POST",
    data: payload,
  });

  return data;
};

export const resetPassword = async (payload: ResetPasswordPayload) => {
  const data = await request({
    url: `accounts/passwords/reset`,
    method: "POST",
    data: payload,
  });

  return data;
};

export const updatePassword = async (payload: UpdatePasswordPayload) => {
  const data = await request({
    url: `accounts/me/passwords`,
    method: "PUT",
    data: payload,
  });

  return data;
};

export const updateAccount = async (payload: Partial<UpdateAccountPayload>) => {
  const data = await request({
    url: `accounts/me`,
    method: "PUT",
    data: payload,
  });

  return data;
};
