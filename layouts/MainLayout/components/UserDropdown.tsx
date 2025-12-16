/* eslint-disable @next/next/no-img-element */
'use client'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Paths } from '@/constant/path'
import { useLogout } from '@/hooks/useLogout'
import { cn } from '@/lib/utils'
import { ChevronDown, ChevronRightIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

const MENU_GROUPS = [
  [
    {
      label: 'update_profile_information',
      icon: '/images/file.svg',
      value: `update`
    },
    {
      label: 'package_management',
      icon: '/images/package.svg'
    }
  ],
  [
    {
      label: 'confidentiality',
      icon: '/images/security-safe.svg',
      value: 'password'
    },
    {
      label: 'notifications_settings',
      icon: '/images/notification.svg',
      value: 'notifications'
    }
  ]
]

export const UserDropdown = () => {
  const { logout } = useLogout()
  const t = useTranslations()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className={cn(
            'ml-2 rounded-full !px-1.5 py-1.5 text-2xl transition focus:outline-none max-md:h-10',
            'bg-brand/30 hover:bg-brand/20 text-brand'
          )}
        >
          <img src={'/images/default-avatar.jpg'} alt='avatar' className='h-7 w-7 rounded-full md:h-10 md:w-10' />
          <ChevronDown className='!h-6 !w-6' />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className='max-w-[100vw] md:max-w-[420px] md:min-w-[394px]' align='end'>
        {MENU_GROUPS[0].map((item, index) => (
          <Link href={`${Paths.Register}?tab=${item.value}`} key={index}>
            <DropdownMenuItem className='flex items-center justify-between' key={index}>
              <div className='mr-10 flex items-center gap-3'>
                <div className='bg-orange-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full'>
                  <img className='h-5 w-5' src={item.icon} alt='' />
                </div>
                {t(item.label)}
              </div>

              <ChevronRightIcon />
            </DropdownMenuItem>
          </Link>
        ))}

        <DropdownMenuSeparator />

        {MENU_GROUPS[1].map((item, index) => (
          <Link href={`${Paths.Register}?tab=${item.value}`} key={index}>
            <DropdownMenuItem className='flex items-center justify-between' key={index}>
              <div className='mr-10 flex items-center gap-3'>
                <img className='h-6 w-6' src={item.icon} alt='' />
                {t(item.label)}
              </div>

              <ChevronRightIcon />
            </DropdownMenuItem>
          </Link>
        ))}

        <div className='text-text-sub mt-6 mb-3 text-center text-[13px]'>{t('app_version')}: 1.1</div>
        <Button className='w-full' variant='secondary-gray' onClick={logout}>
          {t('log_out')}
          <img className='h-5 w-5' src='/images/logout.svg' alt='' />
        </Button>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
