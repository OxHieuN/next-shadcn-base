/* eslint-disable @next/next/no-img-element */
'use client'

import { Container } from '@/components/ui/container'
import { IconButton } from '@/components/ui/icon-button'
import { Paths } from '@/constant/path'
import { MessageIcon } from '@/icons/message'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { LanguageDropdown } from './components/LanguageDropdown'
import { UserDropdown } from './components/UserDropdown'

const Header = () => {
  return (
    <header className={cn('w-full', 'from-brand to-brand/30 relative bg-gradient-to-r')}>
      <Container className='relative z-10 flex max-w-7xl items-center justify-between py-2'>
        <Link className='text-2xl font-bold' href={Paths.Home}>
          <>LOGO</>
        </Link>

        {/* Right Section */}
        <div className='flex items-center'>
          <LanguageDropdown />
          <UserDropdown />
        </div>
      </Container>
    </header>
  )
}

export default Header
