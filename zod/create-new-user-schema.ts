import { z } from "zod";

export const createNewUserSchema = z.object({
  name: z.string().optional(),
  client_id: z.string().email(),
  password: z
    .string()
    .min(8)
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/),
  is_admin: z.boolean(),
});
