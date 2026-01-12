import { tasksRepository } from "../db/tasks.repository";
import { CreateTaskDto } from "../types/task";

export const tasksService = {
    async createTask(dto: CreateTaskDto, userId: number) {
        const task = await tasksRepository.createTask({
            text: dto.text,
            isDone: false,
            userId: userId,
        });

        return task;
    },
};
