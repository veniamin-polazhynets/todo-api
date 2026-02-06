import { NextFunction, Request, Response, Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { usersService } from "../service/users.service";
import { deleteUserSchema } from "../schemas/users/delete-user.schema";
import { validate } from "../middleware/validation.middleware";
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
 *             type: object
 *             properties:
 *               newLogin:
 *                 type: string
 *                 example: Cool_User
 *               password:
 *                 type: string
 *                 example: 12345abc
 *             required:
 *               - newLogin
 *               - password
 *     responses:
 *       200:
 *         description: Successfully updated user login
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
 *                   example: Cool_User
 *       400:
 *         $ref: '#/components/responses/BadRequest' 
 *       401:
 *         $ref: '#/components/responses/Unauthorized' 
 */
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
 *             type: object
 *             properties:
 *               password:
 *                 type: string
 *                 example: 12345abc
 *             required:
 *               - password
 *     responses:
 *       200:
 *         description: Successfully deleted user account
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *       400:
 *         $ref: '#/components/responses/BadRequest' 
 *       401:
 *         $ref: '#/components/responses/Unauthorized' 
 */
usersRouter.delete(
    "/",
    authMiddleware,
    validate(deleteUserSchema),
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const deletedUserId = req.user.id;
            await usersService.deleteMyAccount(
                deletedUserId,
                req.body,
            );
            res.status(200).json({ deletedUserId });
        } catch (error) {
            next(error);
        }
    },
);
