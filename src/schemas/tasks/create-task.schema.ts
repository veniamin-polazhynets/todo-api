import z from "zod";

export const createTaskSchema = z.object({
    text: z.string().min(3).max(255),
});

export type CreateTaskDto = z.infer<typeof createTaskSchema>;
