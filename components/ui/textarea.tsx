import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({
  className,
  isError,
  ...props
}: React.ComponentProps<"textarea"> & {
  isError?: boolean;
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "placeholder:text-disable selection:text-primary-foreground border-stroke-default flex w-full min-w-0 rounded-xl border bg-white px-3.5 py-3 text-base transition outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        isError
          ? "focus-visible:border-error shadow-[0px_0px_3px_2px_#FF6868]"
          : "focus-visible:border-black/20 shadow-[0px_1px_2px_0px_#1018280D]",
        "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
