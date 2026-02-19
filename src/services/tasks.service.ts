import {
    ForbiddenError,
    NotFoundError,
} from "../application/errors/http.errors";
import { tasksRepository } from "../repositories/tasks.repository";
import { CreateTaskDto } from "../schemas/tasks/create-task.schema";
import { UpdateTaskDto } from "../schemas/tasks/update-task.schema";
import { TaskResponse, UpdateTaskDao } from "../types/task";

export const tasksService = {
    async createTask(
        dto: CreateTaskDto,
        userId: number,
    ): Promise<TaskResponse> {
        const task = await tasksRepository.createTask({
            text: dto.text.trim(),
            isDone: false,
            userId: userId,
        });

        return {
            id: task.id,
            text: task.text,
            isDone: task.isDone,
        };
    },

    async getMyTasks(userId: number): Promise<TaskResponse[]> {
        const tasks = await tasksRepository.findTasksByUserId(userId);

        return tasks.map(({ userId, ...task }) => task);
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

        const updateData: UpdateTaskDao = {};

        if (dto.text !== undefined) {
            updateData.text = dto.text.trim();
        }

        if (dto.isDone !== undefined) {
            updateData.isDone = dto.isDone;
        }

        const updatedTask = await tasksRepository.updateTask(
            taskId,
            updateData,
        );

        return {
            id: updatedTask.id,
            text: updatedTask.text,
            isDone: updatedTask.isDone,
        };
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
