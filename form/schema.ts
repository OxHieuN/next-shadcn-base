import * as z from "zod";

export const string_schema = z.string();
export const string_required_schema = z.string().nonempty("string_required");

export const email_schema = z.string().email("invalid_email");
export const email_required_schema = z
  .string()
  .nonempty("email_required")
  .email("invalid_email");

export const password_schema = z.string().min(6, "password_too_short");
export const password_required_schema = z
  .string()
  .nonempty("password_required")
  .min(6, "password_too_short");

export const number_schema = z.number();
export const number_required_schema = z.number({
  required_error: "number_required",
  invalid_type_error: "invalid_number",
});

export const boolean_schema = z.boolean();
export const boolean_required_schema = z.boolean({
  required_error: "boolean_required",
  invalid_type_error: "invalid_boolean",
});

export const date_schema = z.date();
export const date_required_schema = z.date({
  required_error: "date_required",
  invalid_type_error: "invalid_date",
});

export const array_schema = z.array(z.any());
export const array_required_schema = z.array(z.any(), {
  required_error: "array_required",
  invalid_type_error: "invalid_array",
});
