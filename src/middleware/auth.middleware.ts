import { NextFunction, Request, Response } from "express";
import { jsonwebtoken } from "../application/jwt";

export const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ error: "No authorization header" });
    }

    const [type, token] = authHeader.split(" ");

    if (type !== "Bearer" || !token) {
        return res.status(401).json({ error: "Invalid authorization format" });
    }

    try {
        const payload = jsonwebtoken.verifyToken(token);

        req.user = { id: payload.userId };

        next();
    } catch (error) {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
};
