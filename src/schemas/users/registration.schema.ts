import * as z from "zod";

export const registrationSchema = z.object({
    email: z.string().email().max(255).toLowerCase().trim(),
    password: z.string().min(8).max(60),
    login: z.string().min(3).max(30).trim().nullable(),
});

export type RegistrationDto = z.infer<typeof registrationSchema>;
