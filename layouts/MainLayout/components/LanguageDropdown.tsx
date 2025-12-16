/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
'use client'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { usePathname, useRouter } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { QueryClient, useQueryClient } from '@tanstack/react-query'
import { ChevronDown } from 'lucide-react'
import { useParams, useSearchParams } from 'next/navigation'
import { useEffect, useTransition } from 'react'

const LOCALES = [
  {
    locale: 'en',
    flag: 'https://flagcdn.com/gb.svg',
    name: 'English'
  },
  {
    locale: 'fr',
    flag: 'https://flagcdn.com/fr.svg',
    name: 'French'
  }
]

export const LanguageDropdown = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const queryClient = useQueryClient()

  const pathname = usePathname()
  const params = useParams()
  const searchParams = useSearchParams()
  const query = Object.fromEntries(searchParams.entries())

  const onLanguageChange = (value: string) => {
    startTransition(() => {
      router.replace({ pathname, query, params } as any, { locale: value })
    })
  }

  const currentLocale = LOCALES.find((locale) => locale.locale === params.locale)

  useEffect(() => {
    if (params.locale) {
      // Add a small delay to ensure locale change has been processed
      const timer = setTimeout(() => {
        queryClient.invalidateQueries({
          refetchType: 'all'
        })
      }, 1)

      return () => clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.locale])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='ghost'
          className={cn('text-brand ml-2 rounded-full !px-1.5 py-1.5 text-2xl focus:outline-none')}
        >
          <div className={cn('flex items-center gap-1 px-2')}>
            <img src={currentLocale?.flag} alt='flag' className='h-5 w-5 rounded-full object-cover' />
            <span className='ml-1 text-sm font-semibold max-lg:hidden'>{currentLocale?.name}</span>
            <ChevronDown className='!h-6 !w-6' />
          </div>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className='w-44 px-4 py-3' align='end'>
        {LOCALES.map((locale) => (
          <DropdownMenuItem
            key={locale.locale}
            className='flex items-center gap-3'
            onClick={() => onLanguageChange(locale.locale)}
          >
            <img src={locale.flag} alt={`${locale.name} flag`} className='h-5 w-5 rounded-full object-cover' />
            {locale.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
