import { Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { usersService } from "../service/users.service";
import { loginChangeValidation } from "../validation/login-change.validation";
import { accountDeletionValidation } from "../validation/account-deletion.validation";

export const usersRouter = Router();

usersRouter.get("/", authMiddleware, async (req: Request, res: Response) => {
    try {
        const user = await usersService.getMyProfile(req.user.id);
        res.status(200).json(user);
    } catch (error: any) {
        console.error(error);

        if (error.message === "User not found") {
            res.status(404).json({ error: error.message });
        } else if (error.message === "User login is not set") {
            res.status(400).json({ error: error.message });
        } else {
            res.status(500).json({ error: "Server error" });
        }
    }
});

usersRouter.put(
    "/",
    authMiddleware,
    loginChangeValidation,
    async (req: Request, res: Response) => {
        try {
            const user = await usersService.updateMyProfile(
                req.user.id,
                req.body.newLogin,
                req.body.password,
            );
            res.status(200).json(user);
        } catch (error: any) {
            console.error(error);

            if (error.message === "User not found") {
                res.status(404).json({ error: error.message });
            } else if (
                error.message === "User with this login already exists" ||
                error.message === "You are already using this login" ||
                error.message === "Invalid password"
            ) {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: "Server error" });
            }
        }
    },
);

usersRouter.delete(
    "/",
    authMiddleware,
    accountDeletionValidation,
    async (req: Request, res: Response) => {
        try {
            const deletedUserId = req.user.id;
            await usersService.deleteMyAccount(
                deletedUserId,
                req.body.password,
            );
            res.status(200).json({ deletedUserId });
        } catch (error: any) {
            console.error(error);

            if (error.message === "User not found") {
                res.status(404).json({ error: error.message });
            } else if (error.message === "Invalid password") {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: "Server error" });
            }
        }
    },
);
