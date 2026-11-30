import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(80, "Use 80 characters or fewer.")
    .regex(/^[^<>\p{Cc}]*$/u, "Remove any < or > characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Enter a valid email address, like name@example.com.")),
  topic: z.enum(["general", "partnership", "press", "privacy"]),
  message: z
    .string()
    .trim()
    .min(10, "Add a little more detail (at least 10 characters).")
    .max(3000, "Use 3000 characters or fewer."),
  website: z.string().max(0).optional(),
});

export type ContactInput = z.output<typeof contactSchema>;
