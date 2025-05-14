/* eslint-disable @next/next/no-img-element */
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { useTranslations } from "next-intl";

import { useForgotPassword, useResetPassword } from "@/apis/account";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/ui/form-input";
import { useSearchParams, useRouter } from "next/navigation";
import { Paths } from "@/constant/path";
import { string_required_schema } from "@/form/schema";
import { password_required_schema, string_schema } from "@/form/schema";
import { email_required_schema } from "@/form/schema";

export default function VerifyEmailStep() {
  const t = useTranslations();
  const router = useRouter();
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const queryParams = useSearchParams();

  const [resendDisabled, setResendDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const email = queryParams.get("email") || "";

  const formSchema = z
    .object({
      email: email_required_schema,
      otp: string_required_schema,
      password: password_required_schema,
      confirmPassword: string_schema,
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("passwords_not_match"),
      path: ["confirmPassword"],
    });

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: email,
      otp: "",
      password: "",
    },
  });

  const { mutate: resetPassword, isPending: isResetting } = useResetPassword({
    onSuccess: () => {
      toast.success(t("password_reset_success"));
      router.push(Paths.Login);
    },
    onError: (error) => {
      toast.error(t(error.message || "password_reset_failed"));
    },
  });

  const { mutate: forgotPassword, isPending } = useForgotPassword({
    onSuccess: () => {
      toast.success(t("code_resent_success"));
      setResendDisabled(true);
      setCountdown(60);
    },
    onError: (error) => {
      toast.error(t(error.message || "code_resend_failed"));
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    resetPassword({
      email,
      password: values.password,
      otp: values.otp,
    });
  }

  function handleResend() {
    if (!resendDisabled) {
      forgotPassword({ email });
    }
  }

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (resendDisabled && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setResendDisabled(false);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [resendDisabled, countdown]);

  return (
    <>
      <h2 className="text-[32px] font-bold mb-2">{t("reset_password")}</h2>
      <p className="text-sm text-text-sub mb-12">
        {t("verification_code_sent_message")}{" "}
        <strong className="text-black">{email}</strong>{" "}
        {t("check_email_for_code")}
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormInput
            name="password"
            label={t("new_password")}
            type="password"
            placeholder={t("enter_new_password")}
          />
          <FormInput
            name="confirmPassword"
            label={t("reenter_new_password")}
            type="password"
            placeholder={t("reenter_password_placeholder")}
          />
          <FormInput
            name="otp"
            label={t("otp")}
            type="number"
            placeholder={t("enter_otp")}
          />

          <Button
            ref={btnRef}
            type="submit"
            className="w-full mt-3"
            isLoading={isResetting}
          >
            {t("confirm")}
          </Button>
        </form>
        <Button
          variant="secondary"
          className="w-full mt-3"
          onClick={handleResend}
          disabled={resendDisabled}
          isLoading={isPending}
        >
          {resendDisabled
            ? `${t("resend_code")} (${countdown}s)`
            : t("resend_code")}
        </Button>
      </Form>
    </>
  );
}
