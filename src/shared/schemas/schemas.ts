import { z } from "zod";


export const formSchema = z.object({
  email: z.string().email("Valid email is required"),
  message: z
  .string()
  .trim()
  .min(5, "Message should be at least 5 characters"),
  checkBox: z.boolean().refine(val => val === true, {
    message: "Select chekBox",
  }),
});

export const contactRequestSchema = formSchema.pick({ email: true, message: true });
