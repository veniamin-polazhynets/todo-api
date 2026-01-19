import z from "zod";

export const updateTaskSchema = z.object({
    text: z.string().min(3).max(255).optional(),
    isDone: z.boolean().optional(),
});

export type UpdateTaskDto = z.infer<typeof updateTaskSchema>;
