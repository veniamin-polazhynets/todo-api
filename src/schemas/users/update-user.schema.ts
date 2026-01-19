import * as z from "zod";

export const updateUserSchema = z.object({
    newLogin: z.string().min(3).max(30).trim(),
    password: z.string().min(8).max(60),
});

export type UpdateUserDto = z.infer<typeof updateUserSchema>;
