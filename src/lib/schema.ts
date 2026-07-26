import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Min 2 char length"),
  password: z.string().min(6, "Passrord must be min 6 characters"),
  email: z.string().email("min 8 characters"),
});

export type UserFormData = z.infer<typeof userSchema>;
