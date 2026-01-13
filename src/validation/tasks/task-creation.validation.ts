import { NextFunction, Request, Response } from "express";
import { BadRequestError } from "../../application/errors/http.errors";

export const taskCreationValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { text } = req.body;

    if (!text || typeof text !== "string" || text.trim() === "") {
        throw new BadRequestError("Enter new task");
    }

    if (text.trim().length < 3 || text.trim().length > 255) {
        throw new BadRequestError("Task text must be 3-255 characters length");
    }

    next();
};
