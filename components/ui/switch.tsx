'use client'

import * as React from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'
import { cn } from '@/lib/utils'

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot='switch'
      className={cn(
        'peer inline-flex h-5 w-8 shrink-0 cursor-pointer items-center rounded-full border-0 px-1 transition-colors',
        'data-[state=checked]:bg-[#F26722]',
        'data-[state=unchecked]:bg-[#E9E9F0]',
        'focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',

        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'block size-4 rounded-full bg-white shadow-md',
          'transition-transform duration-200 ease-in-out will-change-transform',
          'data-[state=checked]:translate-x-[10px]',
          'data-[state=unchecked]:translate-x-[-2px]'
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
