import { NextFunction, Request, Response, Router } from "express";
import { authService } from "../services/auth.service";
import { validateBody } from "../middleware/body-validation.middleware";
import { registrationSchema } from "../schemas/users/registration.schema";
import { loginSchema } from "../schemas/users/login.schema";

export const authRouter = Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registration
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Register'
 *     responses:
 *       201:
 *         description: User registered
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserResponse'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       409:
 *         $ref: '#/components/responses/Conflict'
 */
authRouter.post(
    "/register",
    validateBody(registrationSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await authService.registration(req.body);
            res.status(201).json(user);
        } catch (error) {
            next(error);
        }
    },
);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Log in
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       200:
 *         description: User logged in
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Token'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
authRouter.post(
    "/login",
    validateBody(loginSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = await authService.login(req.body);
            res.status(200).json({ token });
        } catch (error) {
            next(error);
        }
    },
);
