/* eslint-disable @next/next/no-img-element */
'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { useRegister } from '@/apis/account'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { FormInput } from '@/components/form-fields/form-input'
import { Paths } from '@/constant/path'
import { email_required_schema, password_required_schema, string_schema } from '@/form/schema'
import Link from 'next/link'
import { useState } from 'react'
import { toast } from 'sonner'
import { VerifyOTPModal } from './components/VerifyOTPModal'

export default function SignupPage() {
  const t = useTranslations()
  const [showVerifyModal, setShowVerifyModal] = useState(false)

  const formSchema = z
    .object({
      email: email_required_schema,
      password: password_required_schema,
      confirmPassword: string_schema
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('passwords_not_match'),
      path: ['confirmPassword']
    })

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: ''
    }
  })

  const { mutate: register, isPending } = useRegister({
    onSuccess: () => {
      setShowVerifyModal(true)
    },
    onError: (error) => {
      toast.error(t(error.message || 'registration_failed'))
    }
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    register({
      email: values.email,
      password: values.password,
      language: 1
    })
  }

  return (
    <>
      <div className='mx-auto w-full lg:max-w-md'>
        <div className='text-text-sub absolute top-8 right-8 text-end text-sm'>
          {t('already_have_account')}{' '}
          <Link href={Paths.Login} className='text-brand font-semibold hover:underline'>
            {t('sign_in')}
          </Link>
        </div>

        <h2 className='mb-8 text-[32px] font-bold max-md:mt-10 md:mb-12'>{t('create_account')}</h2>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-5'>
            <FormInput name='email' label={t('email')} type='email' placeholder={t('email_placeholder')} />
            <FormInput name='password' label={t('password')} type='password' placeholder={t('password_placeholder')} />
            <FormInput
              name='confirmPassword'
              label={t('reenter_new_password')}
              type='password'
              placeholder={t('reenter_password_placeholder')}
            />

            <Button type='submit' className='mt-3 w-full' isLoading={isPending}>
              {t('sign_up')}
            </Button>
          </form>
        </Form>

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
        payload={{
          email: form.getValues('email'),
          verifyType: 1
        }}
      />
    </>
  )
}
