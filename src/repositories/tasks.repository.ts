import { eq } from "drizzle-orm";
import { CreateTaskDao, Task, UpdateTaskDao } from "../types/task";
import { db } from "../db/db";
import { tasksTable } from "../db/schema";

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

    async findTaskById(taskId: number): Promise<Task | null> {
        const [task] = await db
            .select()
            .from(tasksTable)
            .where(eq(tasksTable.id, taskId));

        return task || null;
    },

    async updateTask(taskId: number, dao: UpdateTaskDao): Promise<Task> {
        const [task] = await db
            .update(tasksTable)
            .set(dao)
            .where(eq(tasksTable.id, taskId))
            .returning();

        return task;
    },

    async deleteTask(taskId: number): Promise<void> {
        await db.delete(tasksTable).where(eq(tasksTable.id, taskId));
    },
};
