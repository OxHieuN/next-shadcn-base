"use client";

import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";

export const SearchBox = () => {
  const t = useTranslations();

  return (
    <div className="flex items-center bg-white rounded-full p-2 pl-3 shadow-md w-full cursor-text max-h-14">
      <div className="flex items-center flex-1">
        <Search className="text-brand w-5 h-5 mr-2" />
        <input
          type="text"
          placeholder="Search"
          className="w-full outline-none bg-transparent py-4 text-sm placeholder:text-text-sub"
        />
      </div>

      <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center mx-2 cursor-pointer transition">
        <SlidersHorizontal className="text-gray-500 w-5 h-5" />
      </button>

      <Button
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="bg-[linear-gradient(106.85deg,_#FFA51E_0.2%,_#FF275A_94.71%)] h-[38px]"
      >
        {t("search")}
      </Button>
    </div>
  );
};
