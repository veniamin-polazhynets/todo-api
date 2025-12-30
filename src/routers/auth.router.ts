import { Request, Response, Router } from "express";
import { authService } from "../service/auth.service";
import { registerValidation } from "../validation/register.validation";
import { loginValidation } from "../validation/login.validation";

export const authRouter = Router();

authRouter.post(
    "/register",
    registerValidation,
    async (req: Request, res: Response) => {
        try {
            const user = await authService.registration(req.body);
            res.status(201).json(user);
        } catch (error: any) {
            console.error(error);

            if (
                error.message === "User with this email already exists" ||
                error.message === "User with this login already exists"
            ) {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: "Server error" });
            }
        }
    },
);

authRouter.post(
    "/login",
    loginValidation,
    async (req: Request, res: Response) => {
        try {
            const token = await authService.login(req.body);
            res.status(200).json(token);
        } catch (error: any) {
            console.error(error);

            if (
                error.message === "User does not exist" ||
                error.message === "Invalid password"
            ) {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: "Server error" });
            }
        }
    },
);
