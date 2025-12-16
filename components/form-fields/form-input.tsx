import { ComponentProps, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface FormInputProps extends ComponentProps<'input'> {
  name: string
  label?: string
  type?: string
  placeholder?: string
  wrapperClassName?: string
  required?: boolean
  hideError?: boolean
}

export function FormInput({
  name,
  label,
  type = 'text',
  placeholder,
  wrapperClassName,
  required = false,
  hideError = false,
  ...props
}: FormInputProps) {
  const { control } = useFormContext()
  const [showPassword, setShowPassword] = useState(false)

  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn('relative', wrapperClassName)}>
          {label && (
            <FormLabel className='gap-0.5'>
              {required && <span className='text-error'>*</span>}
              {label}
            </FormLabel>
          )}
          <FormControl>
            <div className='relative'>
              <Input
                type={inputType}
                placeholder={placeholder || label}
                isError={!!fieldState?.error?.message}
                {...props}
                {...field}
              />
              {isPassword && (
                <button
                  type='button'
                  className='text-muted-foreground hover:text-foreground absolute top-1/2 right-4 -translate-y-1/2'
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className='h-5 w-5' color='#828EAE' />
                  ) : (
                    <Eye className='h-5 w-5' color='#828EAE' />
                  )}
                </button>
              )}
            </div>
          </FormControl>
          {!hideError && <FormMessage />}
        </FormItem>
      )}
    />
  )
}
