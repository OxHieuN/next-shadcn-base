import { useQueryClient } from "@tanstack/react-query";

import { STORAGE_KEYS } from "@/constant/app";
import { useRouter } from "next/navigation";
import { Paths } from "@/constant/path";

export const useLogout = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    queryClient.clear();
    router.push(Paths.Login);
  };

  return { logout };
};
