import * as z from "zod";

const emailOrLogin = z.preprocess(
    (val) => (typeof val === "string" ? val.trim() : val),
    z.union([
        z
            .string()
            .email()
            .transform((e) => e.toLowerCase()),
        z.string().min(3).max(30),
    ]),
);

export const loginSchema = z.object({
    emailOrLogin,
    password: z.string().min(8).max(60),
});

export type LoginDto = z.infer<typeof loginSchema>;
