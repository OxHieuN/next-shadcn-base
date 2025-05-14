/* eslint-disable @next/next/no-img-element */
import { toast } from "sonner";

import { RegisterPayload, useRegister } from "@/apis/account";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslations } from "next-intl";
export const ConfirmRegisterModal = ({
  isOpen,
  onClose,
  onSuccess,
  payload,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  payload: RegisterPayload;
}) => {
  const t = useTranslations();

  const { mutate: register, isPending } = useRegister({
    onSuccess: () => {
      onSuccess();
      onClose();
      toast.success("Registration successful, please check your email");
    },
    onError: (error) => {
      toast.error(t(error.message || "Registration failed"));
    },
  });

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="">
        <img
          className="w-[140px] mb-8 mx-auto"
          src="/images/poup_illustration.webp"
          alt=""
        />

        <DialogTitle className="mb-3">Verify OTP</DialogTitle>
        <p className="text-text-sub text-xl text-center mb-8">
          A verification code will be sent to this phone number via text
          message.
        </p>
        <DialogFooter className="grid grid-cols-2">
          <Button variant="outline" disabled={isPending}>
            Cancel
          </Button>
          <Button onClick={() => register(payload)} isLoading={isPending}>
            Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
