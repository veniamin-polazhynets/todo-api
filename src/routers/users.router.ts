import { NextFunction, Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { usersService } from "../service/users.service";
import { deleteUserSchema } from "../schemas/users/delete-user.schema";
import { validate } from "../middleware/validation.middleware";
import { updateUserSchema } from "../schemas/users/update-user.schema";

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
    validate(updateUserSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await usersService.updateMyProfile(
                req.user.id,
                req.body,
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
    validate(deleteUserSchema),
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
