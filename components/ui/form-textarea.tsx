import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form";
import { Textarea } from "./textarea";

interface FormTextareaProps {
  name: string;
  label?: string;
  placeholder?: string;
  rows?: number;
}

export function FormTextarea({
  name,
  label,
  placeholder,
  rows = 5,
}: FormTextareaProps) {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <Textarea
              rows={rows}
              placeholder={placeholder || label}
              className="resize-none"
              isError={!!fieldState?.error?.message}
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
