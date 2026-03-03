import { NextFunction, Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { usersService } from "../services/users.service";
import { deleteUserSchema } from "../schemas/users/delete-user.schema";
import { validateBody } from "../middleware/body-validation.middleware";
import { updateUserSchema } from "../schemas/users/update-user.schema";

export const usersRouter = Router();

/**
 * @swagger
 * /me:
 *   get:
 *     summary: Get current user profile
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully got user profile
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserResponse'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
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

/**
 * @swagger
 * /me:
 *   put:
 *     summary: Update current user login
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserProfile'
 *     responses:
 *       200:
 *         description: Successfully updated user login
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserResponse'
 *             example:
 *               id: 1
 *               email: user@domain.com
 *               login: Cool_User
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       409:
 *         $ref: '#/components/responses/Conflict'
 */
usersRouter.put(
    "/",
    authMiddleware,
    validateBody(updateUserSchema),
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

/**
 * @swagger
 * /me:
 *   delete:
 *     summary: Delete current user account
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DeleteUserAccount'
 *     responses:
 *       200:
 *         description: Successfully deleted user account
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DeleteUserResponse'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
usersRouter.delete(
    "/",
    authMiddleware,
    validateBody(deleteUserSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const deletedUserId = req.user.id;
            await usersService.deleteMyAccount(deletedUserId, req.body);
            res.status(200).json({ deletedUserId });
        } catch (error) {
            next(error);
        }
    },
);
