"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex items-center h-5 w-8 shrink-0 cursor-pointer rounded-full border-0 px-1 transition-colors",
        "data-[state=checked]:bg-[#F26722]",
        "data-[state=unchecked]:bg-[#E9E9F0]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",

        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "block size-4 rounded-full bg-white shadow-md",
          "transition-transform will-change-transform duration-200 ease-in-out",
          "data-[state=checked]:translate-x-[10px]",
          "data-[state=unchecked]:translate-x-[-2px]"
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
