import { NextFunction, Request, Response, Router } from "express";
import { authService } from "../service/auth.service";
import { validate } from "../middleware/validation.middleware";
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
 *             type: object
 *             properties:
 *               email: 
 *                 type: string
 *                 example: user@domain.com
 *               password:
 *                 type: string
 *                 example: 12345abc
 *               login:
 *                 type: string
 *                 example: User
 *                 description: "Login (username) is optional. If not provided, the application will generate a default login: User_id"
 *             required:
 *               - email
 *               - password
 *     responses:
 *       201:
 *         description: User registered
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 email:
 *                   type: string
 *                   example: user@domain.com
 *                 login:
 *                   type: string    
 *                   example: User
 *       400:
 *         $ref: '#/components/responses/BadRequest'       
 */
authRouter.post(
    "/register",
    validate(registrationSchema),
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
 *     summary: Login
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               emailOrLogin:
 *                 type: string
 *                 example: user@domain.com
 *               password:
 *                 type: string
 *                 example: 12345abc
 *             required:
 *               - emailOrLogin
 *               - password
 *     responses:
 *       200:
 *         description: User logged in
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       400:
 *         $ref: '#/components/responses/BadRequest' 
 */
authRouter.post(
    "/login",
    validate(loginSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = await authService.login(req.body);
            res.status(200).json({ token });
        } catch (error) {
            next(error);
        }
    },
);
