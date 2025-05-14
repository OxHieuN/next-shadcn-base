"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { PopoverPortal } from "@radix-ui/react-popover";
import { ChevronDown, Search } from "lucide-react";
import { CheckBrokenIcon } from "@/icons/check-broken";
import { cn } from "@/lib/utils";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import { useState } from "react";

type Option = {
  label: string;
  value: string | number;
};

interface FormSelectProps {
  name: string;
  label?: string;
  placeholder?: string;
  icon?: React.ReactNode;
  options: Option[];
  wrapperClassName?: string;
  required?: boolean;
  searchValue?: string;
  onSearch?: (search: string) => void;
  isSearching?: boolean;
}

export const FormSelect = ({
  name,
  label,
  placeholder = "Select",
  icon,
  options,
  wrapperClassName,
  required = false,
  onSearch,
  searchValue,
  isSearching,
}: FormSelectProps) => {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <FormField
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const selected = options.find((opt) => opt.value === field.value);
        const filtered = options.filter((opt) =>
          opt.label.toLowerCase().includes(search.toLowerCase())
        );

        const handleSelect = (opt: Option) => {
          field.onChange(opt.value);
          setOpen(false);
        };

        return (
          <FormItem className={cn("relative", wrapperClassName)}>
            {label && (
              <FormLabel className="gap-0.5">
                {required && <span className="text-error">*</span>}
                {label}
              </FormLabel>
            )}
            <FormControl>
              <Popover open={open} onOpenChange={setOpen} modal={true}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "flex items-center justify-between gap-2 w-full rounded-xl border px-3 py-3.5 h-12 text-sm",
                      "transition",
                      fieldState.error
                        ? "border-error shadow-[0px_0px_3px_2px_#FF6666]"
                        : "border-[#ECEEF2]",
                      open && "border-brand shadow-[0px_4px_4px_0px_#FE653B33]"
                    )}
                  >
                    <div
                      className={cn(
                        "flex items-center gap-2",
                        selected || !!searchValue
                          ? "text-black"
                          : "text-[#828EAE]"
                      )}
                    >
                      {icon}
                      <span className="line-clamp-1 text-left">
                        {selected?.label ?? (searchValue || placeholder)}
                      </span>
                    </div>
                    <ChevronDown className="size-4 text-gray-500" />
                  </button>
                </PopoverTrigger>

                <PopoverPortal>
                  <PopoverContent
                    side="bottom"
                    align="end"
                    className="max-w-[330px] p-0 z-50 space-y-1"
                  >
                    <div className="p-3">
                      <div className="flex items-center bg-[#B6BAC326] py-3.5 px-3 rounded-xl text-sm border border-[#ECEEF2]">
                        <Search className="size-5 mr-2 text-[#FD6A2B]" />
                        <input
                          type="text"
                          placeholder="Search"
                          value={searchValue ?? search}
                          onChange={(e) =>
                            onSearch
                              ? onSearch?.(e.target.value)
                              : setSearch(e.target.value)
                          }
                          className="w-full bg-transparent outline-none placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    <div className="max-h-[300px] overflow-y-auto pr-1 space-y-1 px-1 pb-3">
                      {isSearching ? (
                        <div className="flex items-center justify-center my-6">
                          <div className="w-5 h-5 border-2 border-brand border-t-transparent rounded-full animate-spin" />
                        </div>
                      ) : filtered.length > 0 ? (
                        filtered.map((opt) => (
                          <button
                            key={opt.value}
                            className={cn(
                              "w-full flex items-center text-left justify-between px-3 py-2.5 hover:bg-gray-50 font-medium",
                              field.value === opt.value && "text-brand"
                            )}
                            onClick={() => handleSelect(opt)}
                          >
                            {opt.label}
                            {field.value === opt.value && <CheckBrokenIcon />}
                          </button>
                        ))
                      ) : (
                        <p className="text-center my-6 text-sm text-text-sub">
                          {searchValue
                            ? "No result found"
                            : "Start typing to search"}
                        </p>
                      )}
                    </div>
                  </PopoverContent>
                </PopoverPortal>
              </Popover>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
