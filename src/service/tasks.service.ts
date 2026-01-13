import { tasksRepository } from "../db/tasks.repository";
import { CreateTaskDto, TaskResponse } from "../types/task";

export const tasksService = {
    async createTask(
        dto: CreateTaskDto,
        userId: number,
    ): Promise<TaskResponse> {
        const task = await tasksRepository.createTask({
            text: dto.text,
            isDone: false,
            userId: userId,
        });

        return task;
    },

    async getMyTasks(userId: number): Promise<TaskResponse[]> {
        const tasks = await tasksRepository.findTasksByUserId(userId);

        return tasks;
    },
};
