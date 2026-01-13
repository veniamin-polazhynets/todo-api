import { NextFunction, Request, Response, Router } from "express";
import { authService } from "../service/auth.service";
import { registerValidation } from "../validation/users/register.validation";
import { loginValidation } from "../validation/users/login.validation";

export const authRouter = Router();

authRouter.post(
    "/register",
    registerValidation,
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
    loginValidation,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = await authService.login(req.body);
            res.status(200).json(token);
        } catch (error) {
            next(error);
        }
    },
);
