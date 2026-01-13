import { eq } from "drizzle-orm";
import { CreateTaskDao, Task } from "../types/task";
import { db } from "./db";
import { tasksTable } from "./schema";

export const tasksRepository = {
    async createTask(dao: CreateTaskDao): Promise<Task> {
        const [task] = await db.insert(tasksTable).values(dao).returning();
        return task;
    },

    async findTasksByUserId(userId: number): Promise<Task[]> {
        const tasks = await db
            .select()
            .from(tasksTable)
            .where(eq(tasksTable.userId, userId));

        return tasks;
    },
};
