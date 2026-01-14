import {
    ForbiddenError,
    NotFoundError,
} from "../application/errors/http.errors";
import { tasksRepository } from "../db/tasks.repository";
import { CreateTaskDto, TaskResponse, UpdateTaskDto } from "../types/task";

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

    async updateTask(
        taskId: number,
        dto: UpdateTaskDto,
        userId: number,
    ): Promise<TaskResponse> {
        const task = await tasksRepository.findTaskById(taskId);

        if (!task) {
            throw new NotFoundError("Task not found");
        }

        if (task.userId !== userId) {
            throw new ForbiddenError("Access denied");
        }

        const updatedTask = await tasksRepository.updateTask(taskId, dto);

        return updatedTask;
    },

    async deleteTask(taskId: number, userId: number): Promise<void> {
        const task = await tasksRepository.findTaskById(taskId);

        if (!task) {
            throw new NotFoundError("Task not found");
        }

        if (task.userId !== userId) {
            throw new ForbiddenError("Access denied");
        }

        await tasksRepository.deleteTask(taskId);
    },
};
