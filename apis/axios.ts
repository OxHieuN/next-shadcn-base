/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { STORAGE_KEYS } from "@/constant/app";
import { ENVS } from "@/constant/env";
import { LocalStorage } from "@/services/localStorage";
import axios, { AxiosResponse } from "axios";

export const apiBaseUrl = ENVS.API_URL;

declare module "axios" {
  export interface AxiosResponse<T = any> extends Promise<T> {}
}

const TIMEOUT = 5 * 60 * 1000; // 5 minutes

// let isFetchingNewToken = false;

const request = axios.create({
  baseURL: apiBaseUrl,
  timeout: TIMEOUT,
  paramsSerializer: {
    // This will ensure arrays are serialized as repeated parameters
    // e.g., ?id=1&id=2 instead of ?id=1,2
    indexes: null, // This prevents array indexes in param names
    serialize: (params: Record<string, any>) => {
      const parts: string[] = [];

      Object.entries(params).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          // Handle array values
          value.forEach((item) => {
            parts.push(
              `${encodeURIComponent(key)}=${encodeURIComponent(item)}`
            );
          });
        } else if (value !== null && value !== undefined) {
          // Handle non-array values
          parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        }
      });

      return parts.join("&");
    },
  },
});

// Request interceptor for API calls
request.interceptors.request.use(async (request) => {
  const token = LocalStorage.get(STORAGE_KEYS.AUTH_TOKEN);

  //@ts-ignore
  request.headers = {
    ...request.headers,
  };

  try {
    request.headers.language =
      typeof window === undefined
        ? "en"
        : window.location?.pathname?.split("/")?.[1];
  } catch (error) {
    console.log(error);
  }

  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }

  return request;
});

request.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  async (error) => {
    const { data } = error?.response || {};
    return Promise.reject(data);
  }
);

export { request };
