import { NextFunction, Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { tasksService } from "../service/tasks.service";
import { validate } from "../middleware/validation.middleware";
import { createTaskSchema } from "../schemas/tasks/create-task.schema";
import { updateTaskSchema } from "../schemas/tasks/update-task.schema";

export const tasksRouter = Router();

tasksRouter.post(
    "/",
    authMiddleware,
    validate(createTaskSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task = await tasksService.createTask(req.body, req.user.id);
            res.status(201).json(task);
        } catch (error) {
            next(error);
        }
    },
);

tasksRouter.get(
    "/",
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const tasks = await tasksService.getMyTasks(req.user.id);
            res.status(200).json(tasks);
        } catch (error) {
            next(error);
        }
    },
);

tasksRouter.put(
    "/:id",
    authMiddleware,
    validate(updateTaskSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task = await tasksService.updateTask(
                +req.params.id,
                req.body,
                req.user.id,
            );
            res.status(200).json(task);
        } catch (error) {
            next(error);
        }
    },
);

tasksRouter.delete(
    "/:id",
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            await tasksService.deleteTask(+req.params.id, req.user.id);
            res.sendStatus(204);
        } catch (error) {
            next(error);
        }
    },
);
