import { asc, count, eq } from "drizzle-orm";
import {
    CreateTaskDao,
    QueryTaskDao,
    Task,
    TaskArray,
    UpdateTaskDao,
} from "../types/task";
import { db } from "../db/db";
import { tasksTable } from "../db/schema";

export const tasksRepository = {
    async createTask(dao: CreateTaskDao): Promise<Task> {
        const [task] = await db.insert(tasksTable).values(dao).returning();

        return task;
    },

    async findTasksByUserId(
        userId: number,
        dao: QueryTaskDao,
    ): Promise<TaskArray> {
        const totalResult = await db
            .select({ count: count() })
            .from(tasksTable)
            .where(eq(tasksTable.userId, userId));

        const total = Number(totalResult[0].count);

        const totalPages =
            dao.pageSize > 0 ? Math.ceil(total / dao.pageSize) : 0;

        const tasks = await db
            .select()
            .from(tasksTable)
            .where(eq(tasksTable.userId, userId))
            .orderBy(asc(tasksTable.id))
            .limit(dao.pageSize)
            .offset((dao.page - 1) * dao.pageSize);

        return {
            data: tasks,
            meta: {
                total,
                page: dao.page,
                pageSize: dao.pageSize,
                totalPages,
            },
        };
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
