import { NextFunction, Request, Response } from "express";
import { jsonwebtoken } from "../application/jwt";
import { UnauthorizedError } from "../application/errors/http.errors";
import { usersRepository } from "../repositories/users.repository";

export const authMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        throw new UnauthorizedError("No authorization header");
    }

    const [type, token] = authHeader.split(" ");

    if (type !== "Bearer" || !token) {
        throw new UnauthorizedError("Invalid authorization format");
    }

    let payload;

    try {
        payload = jsonwebtoken.verifyToken(token);
    } catch {
        throw new UnauthorizedError("Invalid or expired token");
    }

    const user = await usersRepository.findUserById(payload.userId);

    if (!user) {
        throw new UnauthorizedError("User no longer exists");
    }

    req.user = user;

    next();
};
