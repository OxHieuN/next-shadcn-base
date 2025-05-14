/* eslint-disable @typescript-eslint/no-explicit-any */
import { UseMutationOptions, useMutation } from "@tanstack/react-query";
import {
  forgotPassword,
  login,
  register,
  resetPassword,
  updateAccount,
  updatePassword,
  verifyOTP,
} from "./request";
import {
  ForgotPasswordPayload,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
  UpdateAccountPayload,
  UpdatePasswordPayload,
  VerifyAccountOTPPayload,
  VerifyOTPResponse,
} from "./types";

export const useLogin = (
  options?: UseMutationOptions<LoginResponse, any, LoginPayload, any>
) => {
  return useMutation({
    mutationFn: login,
    ...options,
  });
};

export const useRegister = (
  options?: UseMutationOptions<RegisterResponse, any, RegisterPayload, any>
) => {
  return useMutation({
    mutationFn: register,
    ...options,
  });
};

export const useForgotPassword = (
  options?: UseMutationOptions<any, any, ForgotPasswordPayload, any>
) => {
  return useMutation({
    mutationFn: forgotPassword,
    ...options,
  });
};

export const useVerifyOTP = (
  option?: UseMutationOptions<
    VerifyOTPResponse,
    any,
    VerifyAccountOTPPayload,
    any
  >
) => {
  return useMutation({
    mutationFn: verifyOTP,
    ...option,
  });
};

export const useResetPassword = (
  options?: UseMutationOptions<any, any, ResetPasswordPayload, any>
) => {
  return useMutation({
    mutationFn: resetPassword,
    ...options,
  });
};

export const useUpdatePassword = (
  options?: UseMutationOptions<any, any, UpdatePasswordPayload, any>
) => {
  return useMutation({
    mutationFn: updatePassword,
    ...options,
  });
};

export const useUpdateAccount = (
  options?: UseMutationOptions<any, any, Partial<UpdateAccountPayload>, any>
) => {
  return useMutation({
    mutationFn: updateAccount,
    ...options,
  });
};
