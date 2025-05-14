/* eslint-disable @next/next/no-img-element */
"use client";

import { useGetMe } from "@/apis/account";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Paths } from "@/constant/path";
import { useLogout } from "@/hooks/useLogout";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

const MENU_GROUPS = [
  [
    {
      label: "update_profile_information",
      icon: "/images/file.svg",
      value: `update`,
    },
    {
      label: "companies_saved",
      icon: "/images/folder.svg",
      value: "saved",
    },
    {
      label: "package_management",
      icon: "/images/package.svg",
    },
  ],
  [
    {
      label: "confidentiality",
      icon: "/images/security-safe.svg",
      value: "password",
    },
    {
      label: "notifications_settings",
      icon: "/images/notification.svg",
      value: "notifications",
    },
  ],
];

export const UserDropdown = () => {
  const { logout } = useLogout();
  const { data: me } = useGetMe();
  const t = useTranslations();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className={cn(
            "max-md:h-10 rounded-full !px-1.5 py-1.5 ml-2 focus:outline-none text-2xl transition",
            "bg-orange-1 hover:bg-brand/20 text-brand"
          )}
        >
          <img
            src={"/images/default-avatar.jpg"}
            alt="avatar"
            className="rounded-full w-7 h-7 md:w-10 md:h-10"
          />
          <ChevronDown className="!w-6 !h-6" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="md:min-w-[394px] max-w-[100vw] md:max-w-[420px]"
        align="end"
      >
        {!me && (
          <>
            <div>
              <p className="font-semibold mb-6">
                {t("sign_in_to_unlock_your_exclusive_offers")}
              </p>
              <div className="flex gap-3 mb-4">
                <Link className="flex-1" href={Paths.Login}>
                  <Button className="w-full">{t("sign_in")}</Button>
                </Link>
                <Link className="flex-1" href={Paths.Register}>
                  <Button className="w-full" variant="secondary">
                    {t("sign_up")}
                  </Button>
                </Link>
              </div>
            </div>

            <DropdownMenuSeparator />
          </>
        )}

        {MENU_GROUPS[0].map((item, index) => (
          <Link href={`${Paths.Register}?tab=${item.value}`} key={index}>
            <DropdownMenuItem
              className="flex items-center justify-between"
              key={index}
            >
              <div className="flex items-center gap-3 mr-10">
                <div className="w-8 h-8 rounded-full bg-orange-1 flex items-center justify-center shrink-0">
                  <img className="w-5 h-5" src={item.icon} alt="" />
                </div>
                {t(item.label)}
              </div>

              <ChevronRightIcon />
            </DropdownMenuItem>
          </Link>
        ))}

        <DropdownMenuSeparator />

        {MENU_GROUPS[1].map((item, index) => (
          <Link href={`${Paths.Register}?tab=${item.value}`} key={index}>
            <DropdownMenuItem
              className="flex items-center justify-between"
              key={index}
            >
              <div className="flex items-center gap-3 mr-10">
                <img className="w-6 h-6" src={item.icon} alt="" />
                {t(item.label)}
              </div>

              <ChevronRightIcon />
            </DropdownMenuItem>
          </Link>
        ))}

        <div className="text-[13px] text-text-sub mb-3 mt-6 text-center">
          {t("app_version")}: 1.1
        </div>
        <Button className="w-full" variant="secondary-gray" onClick={logout}>
          {t("log_out")}
          <img className="w-5 h-5" src="/images/logout.svg" alt="" />
        </Button>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
