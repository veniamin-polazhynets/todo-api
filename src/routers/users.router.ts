import { Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { usersService } from "../service/users.service";

export const usersRouter = Router();

usersRouter.get("/", authMiddleware, async (req: Request, res: Response) => {
    try {
        const user = await usersService.getMyProfile(req.user.id);
        res.status(200).json(user);
    } catch (error: any) {
        console.error(error);

        if (error.message === "User not found") {
            res.status(404).json({ error: error.message });
        } else {
            res.status(500).json({ error: "Server error" });
        }
    }
});
