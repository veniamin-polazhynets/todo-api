import * as z from "zod";

export const registrationSchema = z.object({
    email: z.string().email().max(255).toLowerCase().trim(),
    password: z.string().min(8).max(60),
    login: z.string().trim().min(3).max(30).optional(),
});

export type RegistrationDto = z.infer<typeof registrationSchema>;
