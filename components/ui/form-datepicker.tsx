"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { CalendarEditIcon } from "@/icons/calendar-edit";
import { useFormContext } from "react-hook-form";
import { format } from "date-fns";
import { useState } from "react";

interface FormDatepickerProps {
  name: string;
  label?: string;
  placeholder?: string;
  wrapperClassName?: string;
  required?: boolean;
}

export const FormDatePicker = ({
  name,
  label,
  placeholder = "Select date",
  wrapperClassName,
  required = false,
}: FormDatepickerProps) => {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);

  return (
    <FormField
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <FormItem className={cn("relative", wrapperClassName)}>
          {label && (
            <FormLabel className="gap-0.5">
              {required && <span className="text-error mr-1">*</span>}
              {label}
            </FormLabel>
          )}
          <FormControl>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "flex items-center justify-between gap-2 w-full rounded-xl border px-3 py-3.5 h-12 text-sm transition",
                    fieldState.error
                      ? "border-error shadow-[0px_0px_3px_2px_#FF6666]"
                      : "border-[#ECEEF2]",
                    open && "border-brand shadow-[0px_4px_4px_0px_#FE653B33]"
                  )}
                >
                  <span
                    className={cn(
                      field.value ? "text-black" : "text-[#828EAE]",
                      "text-left w-full"
                    )}
                  >
                    {field.value
                      ? format(new Date(field.value), "PPP")
                      : placeholder}
                  </span>
                  <CalendarEditIcon />
                </button>
              </PopoverTrigger>

              <PopoverContent className="w-auto p-0 z-50" align="end">
                <Calendar
                  mode="single"
                  selected={field.value ? new Date(field.value) : undefined}
                  onSelect={(date) => {
                    if (date) {
                      // Set time to noon local time to preserve the date
                      const d = new Date(date);
                      d.setHours(12, 0, 0, 0);
                      field.onChange(d.toISOString());
                    }
                    setOpen(false);
                  }}
                  autoFocus
                />
              </PopoverContent>
            </Popover>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
