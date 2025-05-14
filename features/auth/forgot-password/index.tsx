"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

import { Paths } from "@/constant/path";
import EnterEmailStep from "./components/EnterEmailStep";
import VerifyEmailStep from "./components/VerifyEmailStep";

enum ForgotPasswordStep {
  EnterEmail = 1,
  VerifyEmail,
}

const ForgotPassword: React.FC = () => {
  const queryParams = useSearchParams();
  const router = useRouter();

  const stepParam = queryParams.get("step");

  const initialStep = stepParam
    ? parseInt(stepParam)
    : ForgotPasswordStep.EnterEmail;

  const handleNextStep = (email: string) => {
    const nextStep = initialStep + 1;
    router.push(`${Paths.ForgotPassword}?step=${nextStep}&email=${email}`);
  };

  const renderStep = () => {
    switch (initialStep) {
      case ForgotPasswordStep.EnterEmail:
        return <EnterEmailStep onSuccess={handleNextStep} />;
      case ForgotPasswordStep.VerifyEmail:
        return <VerifyEmailStep />;
      default:
        return null;
    }
  };

  return <div className="w-full lg:max-w-md mx-auto">{renderStep()}</div>;
};

export default ForgotPassword;
