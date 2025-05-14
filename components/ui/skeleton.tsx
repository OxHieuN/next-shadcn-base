import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SkeletonProps extends React.ComponentProps<"div"> {
  loading?: boolean;
  children?: ReactNode;
}

function Skeleton({ className, loading, children, ...props }: SkeletonProps) {
  return (
    <div className={cn("relative min-w-10", className)} {...props}>
      <div className={cn({ invisible: loading })}>{children}</div>
      {loading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-md loading-bg" />
      )}
    </div>
  );
}

export { Skeleton };
