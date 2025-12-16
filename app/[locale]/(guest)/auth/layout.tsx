/* eslint-disable @next/next/no-img-element */
'use client'

import { ReactNode } from 'react'
import { motion } from 'motion/react'

interface AuthLayoutProps {
  children: ReactNode
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className='bg-[#ecedf6]'>
      {/* Right content (children) with animation */}
      <motion.div
        variants={fadeInUp}
        initial='hidden'
        animate='visible'
        transition={{ delay: 0.1 }}
        className='relative flex min-h-screen flex-col justify-center rounded-[24px] bg-gradient-to-br from-white via-[rgba(79,23,53,0.05)] to-white p-8'
      >
        {children}
      </motion.div>
    </div>
  )
}
