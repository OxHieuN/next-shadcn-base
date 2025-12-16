import { cn } from '@/lib/utils'

export const Container = ({
  className,
  children,
  ...props
}: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => {
  return (
    <div className={cn('mx-auto w-full max-w-6xl px-4', className)} {...props}>
      {children}
    </div>
  )
}
