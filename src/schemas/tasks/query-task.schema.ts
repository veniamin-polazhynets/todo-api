import z from "zod";

export const queryTaskSchema = z.object({
    page: z.coerce.number().int().min(1).optional(),
    pageSize: z.coerce.number().int().min(2).max(50).optional(),
});

export type QueryTaskDto = z.infer<typeof queryTaskSchema>;
