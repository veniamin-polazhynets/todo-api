import { NextFunction, Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { usersService } from "../service/users.service";
import { loginChangeValidation } from "../validation/users/login-change.validation";
import { accountDeletionValidation } from "../validation/users/account-deletion.validation";

export const usersRouter = Router();

usersRouter.get(
    "/",
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await usersService.getMyProfile(req.user.id);
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    },
);

usersRouter.put(
    "/",
    authMiddleware,
    loginChangeValidation,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await usersService.updateMyProfile(
                req.user.id,
                req.body.newLogin,
                req.body.password,
            );
            res.status(200).json(user);
        } catch (error) {
            next(error);
        }
    },
);

usersRouter.delete(
    "/",
    authMiddleware,
    accountDeletionValidation,
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const deletedUserId = req.user.id;
            await usersService.deleteMyAccount(
                deletedUserId,
                req.body.password,
            );
            res.status(200).json({ deletedUserId });
        } catch (error) {
            next(error);
        }
    },
);
