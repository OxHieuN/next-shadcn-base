import * as React from "react";

import { cn } from "@/lib/utils";

function Input({
  className,
  type,
  isError,
  ...props
}: React.ComponentProps<"input"> & {
  isError?: boolean;
}) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "placeholder:text-disable selection:text-primary-foreground border-stroke-default flex h-12 w-full min-w-0 rounded-xl border bg-white px-4 py-1 text-base transition outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        isError
          ? "focus-visible:border-error shadow-[0px_0px_3px_2px_#FF6868]"
          : "focus-visible:border-black/20 shadow-[none]",
        "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

export { Input };
