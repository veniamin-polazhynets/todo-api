import { NextFunction, Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { tasksService } from "../service/tasks.service";
import { taskCreationValidation } from "../validation/tasks/task-creation.validation";

export const tasksRouter = Router();

tasksRouter.post(
    "/",
    authMiddleware,
    taskCreationValidation,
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
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task = await tasksService.updateTask(
                +req.params.id,
                req.body,
            );
            res.status(200).json(task);
        } catch (error) {
            next(error);
        }
    },
);
