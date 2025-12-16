/* eslint-disable @next/next/no-img-element */
import { useState } from 'react'
import { toast } from 'sonner'

import { VerifyAccountOTPPayload, useGetMe, useVerifyOTP } from '@/apis/account'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogTitle } from '@/components/ui/dialog'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { InfoCircleIcon } from '@/icons/info-circle'
import { useRouter } from 'next/navigation'
import { Paths } from '@/constant/path'
import { LocalStorage } from '@/services/localStorage'
import { STORAGE_KEYS } from '@/constant/app'
import { useTranslations } from 'next-intl'
export const VerifyOTPModal = ({
  isOpen,
  onClose,
  onSuccess,
  payload
}: {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
  payload: Partial<VerifyAccountOTPPayload>
}) => {
  const router = useRouter()
  const { refetch } = useGetMe()
  const t = useTranslations()

  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState<'default' | 'error' | 'success'>('default')

  const { mutate: verifyOTP, isPending } = useVerifyOTP({
    onSuccess: (response) => {
      toast.success('Verification successful')
      onSuccess?.()
      LocalStorage.set(STORAGE_KEYS.AUTH_TOKEN, response.data?.token)
      refetch()
    },
    onError: (error) => {
      setError(t(error.message || 'Verification failed'))
      setStatus('error')
    }
  })

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className=''>
        <DialogTitle className='mb-3'>Enter code</DialogTitle>
        <p className='text-text-sub mb-8 text-center text-xl'>
          {`We've sent a text message with your verification code to `}
          <span className='text-error'>{payload.email || '_'}</span>
        </p>

        <div className='flex justify-center'>
          <InputOTP
            maxLength={6}
            pattern='[0-9]*'
            value={code}
            onChange={(value) => {
              setError(null)
              setStatus('default')
              setCode(value)
            }}
          >
            {[...Array(5)].map((_, index) => (
              <InputOTPGroup key={index}>
                <InputOTPSlot
                  key={index}
                  index={index}
                  className='h-10 w-10 text-2xl md:h-14 md:w-14'
                  status={status}
                />
              </InputOTPGroup>
            ))}
          </InputOTP>
        </div>

        {error && (
          <div className='mx-auto mt-8 flex w-fit items-center gap-1 rounded-md bg-[#F5ACAC66] px-3 py-2 text-center text-sm text-[#E15252]'>
            <InfoCircleIcon />
            <p className='text-error'>{error}</p>
          </div>
        )}

        <DialogFooter className='mt-8'>
          <Button
            disabled={code.length < 5}
            className='w-full'
            onClick={() =>
              status === 'success'
                ? router.push(Paths.Login)
                : verifyOTP({
                    ...(payload as VerifyAccountOTPPayload),
                    verifyType: 1,
                    otp: code
                  })
            }
            isLoading={isPending}
          >
            {status === 'success' ? 'Back to login' : 'Verify'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
