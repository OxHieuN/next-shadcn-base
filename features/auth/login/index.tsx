/* eslint-disable @next/next/no-img-element */
'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

import { useGetMe, useLogin } from '@/apis/account'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { FormInput } from '@/components/form-fields/form-input'
import { STORAGE_KEYS } from '@/constant/app'
import { Paths } from '@/constant/path'
import { email_required_schema, string_schema } from '@/form/schema'
import { LocalStorage } from '@/services/localStorage'
import { VerifyOTPModal } from '../register/components/VerifyOTPModal'

export default function LoginPage() {
  const t = useTranslations()
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const [showVerifyModal, setShowVerifyModal] = useState(false)
  const { refetch } = useGetMe()

  const formSchema = z.object({
    email: email_required_schema,
    password: string_schema.nonempty('password_required')
  })

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  })

  const { mutate: login, isPending } = useLogin({
    onSuccess: (response) => {
      if (response.message === 'CHECK_YOUR_EMAIL') {
        setShowVerifyModal(true)
        return
      }
      LocalStorage.set(STORAGE_KEYS.AUTH_TOKEN, response.data?.token)
      refetch()
    },
    onError: (error) => {
      toast.error(t(error.message || 'login_failed'))
    }
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    login(values)
  }

  return (
    <>
      <div className='mx-auto w-full lg:max-w-md'>
        <div className='text-text-sub absolute top-8 right-8 text-end text-sm'>
          {t('register_new_account')}{' '}
          <Link href={Paths.Register} className='text-brand font-semibold hover:underline'>
            {t('sign_up')}
          </Link>
        </div>

        <h2 className='mb-8 text-[32px] font-bold max-md:mt-10 md:mb-12'>{t('sign_in')}</h2>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-5'>
            <FormInput name='email' label={t('email')} type='email' placeholder={t('email_placeholder')} />
            <FormInput name='password' label={t('password')} type='password' placeholder={t('password_placeholder')} />

            <Button ref={btnRef} isLoading={isPending} type='submit' className='mt-3 w-full'>
              {t('sign_in')}
            </Button>
          </form>
        </Form>

        <Link className='mt-6 block text-center text-sm font-medium underline' href={Paths.ForgotPassword}>
          {t('forgot_password')}
        </Link>

        {false && (
          <>
            <div className='mt-12 flex items-center gap-3 text-center'>
              <div className='h-[1px] flex-1 bg-[#B6BAC31A]' />
              <p className='text-text-sub text-sm font-medium'>{t('sign_up_with')}</p>
              <div className='h-[1px] flex-1 bg-[#B6BAC31A]' />
            </div>

            <div className='mt-6 flex justify-center gap-2'>
              <Link
                href='/'
                className='flex h-12 w-12 items-center justify-center rounded-full border border-[#ECEEF2]'
              >
                <img src='/google-icon.svg' alt='Google' className='h-6 w-6' />
              </Link>
              <Link href='' className='flex h-12 w-12 items-center justify-center rounded-full border border-[#ECEEF2]'>
                <img src='/linkedin-icon.svg' alt='LinkedIn' className='h-6 w-6' />
              </Link>
            </div>
          </>
        )}
      </div>

      <VerifyOTPModal
        isOpen={showVerifyModal}
        onClose={() => setShowVerifyModal(false)}
        onSuccess={() => {
          setShowVerifyModal(false)
          btnRef.current?.click()
        }}
        payload={{
          email: form.getValues('email'),
          verifyType: 1
        }}
      />
    </>
  )
}
