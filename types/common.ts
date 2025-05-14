export interface IResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface GetParams {
  pageIndex?: number;
  pageSize?: number;
  search?: string;
}

export type ObjectStringType<T> = {
  [Property in keyof T]: string;
};

export enum ERROR {
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
}

export interface ListRes<T> {
  items: Array<T>;
  pageCount: number;
  pageIndex: number;
  pageSize: number;
  totalRecords: number;
}
