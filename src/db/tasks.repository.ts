import { CreateTaskDao } from "../types/task";
import { db } from "./db";
import { tasksTable } from "./schema";

export const tasksRepository = {
    async createTask(dao: CreateTaskDao) {
        const [task] = await db.insert(tasksTable).values(dao).returning();
        return task;
    },
};
