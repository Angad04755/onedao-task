import { z } from "zod";

export const RegiterSchema = z.object({
  email: z
    .email(),

  password: z
    .string()
    .nonempty("Password is required"),

   confirm_password: z.string().nonempty("re-typed password required") 
}).refine((data) => data.confirm_password === data.password, {message: "Password not matched", path: ["confirm_password"]});

export type RegisterFormData = z.infer<typeof RegiterSchema>;