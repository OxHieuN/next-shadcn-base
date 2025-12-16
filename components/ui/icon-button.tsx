import { cn } from '@/lib/utils'
import { ComponentProps } from 'react'

interface Props extends ComponentProps<'div'> {
  icon: React.ReactNode
}

export const IconButton = ({ icon, className, ...props }: Props) => (
  <div
    className={cn(
      'bg-orange-1 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition hover:brightness-95',
      className
    )}
    {...props}
  >
    {icon}
  </div>
)
