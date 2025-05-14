/* eslint-disable @next/next/no-img-element */
"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

interface AppImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  skeleton?: boolean;
  blur?: boolean;
  fallback?: string;
  src?: string;
}

export const AppImage = ({
  src = "",
  alt,
  skeleton = true,
  blur = false,
  fallback = "/images/default-img.jpg",
  className,
  ...props
}: AppImageProps) => {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const showSkeleton = skeleton && !loaded && !hasError;

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* Skeleton placeholder with same class as image */}
      {showSkeleton && (
        <div
          className={cn(
            "bg-[#E5E7EB] animate-pulse absolute inset-0",
            className
          )}
        />
      )}

      <img
        src={hasError || !src ? fallback : src}
        alt={alt}
        className={cn(
          "transition-opacity duration-500 w-full h-full object-cover",
          blur && !loaded && "blur-md scale-105",
          !loaded ? "opacity-0" : "opacity-100"
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        {...props}
      />
    </div>
  );
};
