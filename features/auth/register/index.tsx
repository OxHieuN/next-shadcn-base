/* eslint-disable @next/next/no-img-element */
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { useRegister } from "@/apis/account";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/ui/form-input";
import { Paths } from "@/constant/path";
import {
  email_required_schema,
  password_required_schema,
  string_schema,
} from "@/form/schema";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { VerifyOTPModal } from "./components/VerifyOTPModal";

export default function SignupPage() {
  const t = useTranslations();
  const [showVerifyModal, setShowVerifyModal] = useState(false);

  const formSchema = z
    .object({
      email: email_required_schema,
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
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const { mutate: register, isPending } = useRegister({
    onSuccess: () => {
      setShowVerifyModal(true);
    },
    onError: (error) => {
      toast.error(t(error.message || "registration_failed"));
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    register({
      email: values.email,
      password: values.password,
      language: 1,
    });
  }

  return (
    <>
      <div className="w-full lg:max-w-md mx-auto">
        <div className="text-end text-sm absolute top-8 right-8 text-text-sub">
          {t("already_have_account")}{" "}
          <Link
            href={Paths.Login}
            className="text-brand font-semibold hover:underline"
          >
            {t("sign_in")}
          </Link>
        </div>

        <h2 className="text-[32px] font-bold mb-8 md:mb-12 max-md:mt-10">
          {t("create_account")}
        </h2>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormInput
              name="email"
              label={t("email")}
              type="email"
              placeholder={t("email_placeholder")}
            />
            <FormInput
              name="password"
              label={t("password")}
              type="password"
              placeholder={t("password_placeholder")}
            />
            <FormInput
              name="confirmPassword"
              label={t("reenter_new_password")}
              type="password"
              placeholder={t("reenter_password_placeholder")}
            />

            <Button type="submit" className="w-full mt-3" isLoading={isPending}>
              {t("sign_up")}
            </Button>
          </form>
        </Form>

        {false && (
          <>
            <div className="flex items-center gap-3 text-center mt-12">
              <div className="h-[1px] flex-1 bg-[#B6BAC31A]" />
              <p className="text-sm text-text-sub font-medium">
                {t("sign_up_with")}
              </p>
              <div className="h-[1px] flex-1 bg-[#B6BAC31A]" />
            </div>

            <div className="flex justify-center gap-2 mt-6">
              <Link
                href="/"
                className="w-12 h-12 border border-[#ECEEF2] rounded-full flex items-center justify-center"
              >
                <img src="/google-icon.svg" alt="Google" className="w-6 h-6" />
              </Link>
              <Link
                href=""
                className="w-12 h-12 border border-[#ECEEF2] rounded-full flex items-center justify-center"
              >
                <img
                  src="/linkedin-icon.svg"
                  alt="LinkedIn"
                  className="w-6 h-6"
                />
              </Link>
            </div>
          </>
        )}
      </div>

      <VerifyOTPModal
        isOpen={showVerifyModal}
        onClose={() => setShowVerifyModal(false)}
        payload={{
          email: form.getValues("email"),
          verifyType: 1,
        }}
      />
    </>
  );
}
