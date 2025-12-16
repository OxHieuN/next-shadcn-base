/* eslint-disable @next/next/no-img-element */
'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'
import { useTranslations } from 'next-intl'

import { useForgotPassword } from '@/apis/account'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { FormInput } from '@/components/form-fields/form-input'
import { email_required_schema } from '@/form/schema'

interface Props {
  onSuccess?: (email: string) => void
}

export default function ForgotPassword({ onSuccess }: Props) {
  const t = useTranslations()

  const formSchema = z.object({
    email: email_required_schema
  })

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: ''
    }
  })

  const { mutate: forgotPassword, isPending } = useForgotPassword({
    onSuccess: () => {
      onSuccess?.(form.getValues('email'))
    },
    onError: (error) => {
      toast.error(t(error.message || 'login_failed'))
    }
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    forgotPassword(values)
  }

  return (
    <>
      <h2 className='mb-2 text-[32px] font-bold'>{t('forgot_password')}</h2>
      <p className='text-text-sub mb-12 text-sm'>{t('please_enter_email_for_password_reset')}</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FormInput name='email' type='email' placeholder={t('email_placeholder')} />

          <Button isLoading={isPending} type='submit' className='mt-8 w-full' disabled={!form.watch('email')}>
            {t('next')}
          </Button>
        </form>
      </Form>
    </>
  )
}
