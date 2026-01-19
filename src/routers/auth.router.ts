import { NextFunction, Request, Response, Router } from "express";
import { authService } from "../service/auth.service";
import { validate } from "../middleware/validation.middleware";
import { registrationSchema } from "../schemas/users/registration.schema";
import { loginSchema } from "../schemas/users/login.schema";

export const authRouter = Router();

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

authRouter.post(
    "/login",
    validate(loginSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = await authService.login(req.body);
            res.status(200).json(token);
        } catch (error) {
            next(error);
        }
    },
);
