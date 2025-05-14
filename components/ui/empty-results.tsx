import React from "react";
import { cn } from "@/lib/utils";

interface EmptyResultsProps {
  message?: string;
  className?: string;
}

export const EmptyResults: React.FC<EmptyResultsProps> = ({
  message = "No results found",
  className,
}) => {
  return (
    <div className={cn("text-center py-12 rounded-lg", className)}>
      <p className="text-text-sub font-medium">{message}</p>
    </div>
  );
};
