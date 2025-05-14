import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form";
import { Input } from "./input";
import { ComponentProps, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormInputProps extends ComponentProps<"input"> {
  name: string;
  label?: string;
  type?: string;
  placeholder?: string;
  wrapperClassName?: string;
  required?: boolean;
  hideError?: boolean;
}

export function FormInput({
  name,
  label,
  type = "text",
  placeholder,
  wrapperClassName,
  required = false,
  hideError = false,
  ...props
}: FormInputProps) {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn("relative", wrapperClassName)}>
          {label && (
            <FormLabel className="gap-0.5">
              {required && <span className="text-error">*</span>}
              {label}
            </FormLabel>
          )}
          <FormControl>
            <div className="relative">
              <Input
                type={inputType}
                placeholder={placeholder || label}
                isError={!!fieldState?.error?.message}
                {...props}
                {...field}
              />
              {isPassword && (
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" color="#828EAE" />
                  ) : (
                    <Eye className="w-5 h-5" color="#828EAE" />
                  )}
                </button>
              )}
            </div>
          </FormControl>
          {!hideError && <FormMessage />}
        </FormItem>
      )}
    />
  );
}
