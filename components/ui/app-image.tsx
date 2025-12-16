/* eslint-disable @next/next/no-img-element */
'use client'

import { cn } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'

interface AppImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  skeleton?: boolean
  blur?: boolean
  fallback?: string
  src?: string
  imageClassName?: string
}

export const AppImage = ({
  src = '',
  alt,
  skeleton = true,
  blur = false,
  fallback = '/images/placeholder.png',
  className,
  imageClassName,
  ...props
}: AppImageProps) => {
  const [loaded, setLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  const showSkeleton = skeleton && !loaded && !hasError

  // Handle cached images - check if image is already loaded
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalHeight !== 0) {
      // Image is already loaded (cached)
      setLoaded(true)
    }
  }, [src])

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Skeleton placeholder with shimmer effect */}
      {showSkeleton && (
        <div className='skeleton-shimmer absolute inset-0 z-0'>
          <div className='skeleton-shimmer-overlay absolute inset-0' />
        </div>
      )}

      <img
        ref={imgRef}
        src={hasError || !src ? fallback : src}
        alt={alt}
        className={cn(
          'relative z-10 h-full w-full object-cover transition-opacity duration-500',
          imageClassName,
          blur && !loaded && 'scale-105 blur-md',
          !loaded ? 'opacity-0' : 'opacity-100'
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        {...props}
      />
    </div>
  )
}
