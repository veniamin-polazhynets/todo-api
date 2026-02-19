import { NextFunction, Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { tasksService } from "../services/tasks.service";
import { validate } from "../middleware/validation.middleware";
import { createTaskSchema } from "../schemas/tasks/create-task.schema";
import { updateTaskSchema } from "../schemas/tasks/update-task.schema";

export const tasksRouter = Router();

/**
 * @swagger
 * /me/tasks:
 *   post:
 *     summary: Create new task
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTask'
 *     responses:
 *       201:
 *         description: Successfully created task
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskResponse'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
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

/**
 * @swagger
 * /me/tasks:
 *   get:
 *     summary: Get tasks
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully got tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TaskResponse'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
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

/**
 * @swagger
 * /me/tasks/{id}:
 *   put:
 *     summary: Update task
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *           required: true
 *           example: 1
 *           description: The id of the task you want to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateTask'
 *     responses:
 *       200:
 *         description: Successfully updated task
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TaskResponse'
 *             example:
 *               id: 1
 *               text: Clean the room
 *               isDone: true
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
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

/**
 * @swagger
 * /me/tasks/{id}:
 *   delete:
 *     summary: Delete task
 *     tags:
 *       - Tasks
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *           required: true
 *           example: 1
 *           description: The id of the task you want to delete
 *     responses:
 *       204:
 *         description: Successfully deleted task
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 */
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
