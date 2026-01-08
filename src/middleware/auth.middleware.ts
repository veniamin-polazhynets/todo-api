import { NextFunction, Request, Response } from "express";
import { jsonwebtoken } from "../application/jwt";
import { UnauthorizedError } from "../application/errors/http.errors";

export const authMiddleware = (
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

    try {
        const payload = jsonwebtoken.verifyToken(token);

        req.user = { id: payload.userId };

        next();
    } catch {
        throw new UnauthorizedError("Invalid or expired token");
    }
};
