import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

interface Props extends ComponentProps<"div"> {
  icon: React.ReactNode;
}

export const IconButton = ({ icon, className, ...props }: Props) => (
  <div
    className={cn(
      "bg-orange-1 rounded-full w-12 h-12 flex items-center justify-center cursor-pointer hover:brightness-95 transition",
      className
    )}
    {...props}
  >
    {icon}
  </div>
);
