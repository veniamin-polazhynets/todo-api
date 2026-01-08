import { NextFunction, Request, Response } from "express";
import { ApiError } from "../application/errors/api.error";

export const errorMiddleware = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    console.error(error);

    if (error instanceof ApiError) {
        return res.status(error.statusCode).json({ error: error.message });
    }

    return res.status(500).json({ error: "Internal server error" });
};
