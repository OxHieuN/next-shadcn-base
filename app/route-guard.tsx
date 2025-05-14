"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import { useGetMe } from "@/apis/account";
import { Spinner } from "@/components/ui/spinner";
import { AUTH_PATHS, PRIVATE_PATHS, Paths } from "@/constant/path";

interface Props {
  children?: React.ReactNode;
}

export const RouteGuard = ({ children }: Props) => {
  const { isFetchedAfterMount, data: user } = useGetMe();
  const [isChecked, setIsChecked] = useState(false);
  const { locale } = useParams();

  const router = useRouter();
  const pathname = usePathname();

  const pathnameWithoutLng = "/" + pathname?.split("/")?.slice(2)?.join("/");
  const isPrivatePath = PRIVATE_PATHS.includes(pathnameWithoutLng as Paths);
  const isAuthPath = AUTH_PATHS.includes(pathnameWithoutLng as Paths);
  const isRegisterPath = Paths.Register === pathnameWithoutLng;
  const userLng = user?.language?.code || locale || "en";

  const checkAuthorization = () => {
    if (!isFetchedAfterMount && !user) return;

    setIsChecked(true);

    if (isPrivatePath) {
      if (!user) {
        router.push(Paths.Login);
      }
    }

    if (isAuthPath) {
      if (user) {
        setIsChecked(true);
        router.push(`/${userLng}${Paths.Home}`);
      }
    }

    setIsChecked(true);
  };

  useEffect(() => {
    checkAuthorization();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pathnameWithoutLng,
    isFetchedAfterMount,
    user,
    isPrivatePath,
    isAuthPath,
    isRegisterPath,
  ]);

  if (!isChecked)
    return (
      <div className="w-screen h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );

  // if user has logged in but in the auth path
  if (user && isAuthPath) {
    return null;
  }

  // if user is not logged in but in the auth path
  if (!user && isPrivatePath) {
    return null;
  }

  return children;
};
