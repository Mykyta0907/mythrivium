import { z } from "zod";

export const formSchema = z.object({
  email: z.string().email("Valid email is required"),
  message: z
      .string()
      .trim()
      .min(5, "Message should be at least 5 characters"),
  checkBox: z.literal(true, {
    errorMap: () => ({ message: "Select chekBox" }),
  }),
});
