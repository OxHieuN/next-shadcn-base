/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

import { getMe } from "./request";
import { QueryKeysEnum } from "@/types/queryKeyEnum";
import { Account } from "./types";

export const useGetMe = (options?: UseQueryOptions<any, any, Account, any>) => {
  const data = useQuery({
    queryKey: [QueryKeysEnum.GET_ME],
    queryFn: async () => {
      const data = await getMe();

      return data;
    },
    staleTime: Infinity,
    ...options,
  });

  return data;
};
