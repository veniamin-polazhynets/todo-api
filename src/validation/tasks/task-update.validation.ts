import { NextFunction, Request, Response } from "express";
import { BadRequestError } from "../../application/errors/http.errors";

export const taskUpdateValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { text, isDone } = req.body;

    if (text !== undefined) {
        if (typeof text !== "string" || text.trim() === "") {
            throw new BadRequestError("Enter new task text");
        }

        if (text.trim().length < 3 || text.trim().length > 255) {
            throw new BadRequestError(
                "Task text must be 3-255 characters length",
            );
        }
    }

    if (isDone !== undefined && typeof isDone !== "boolean") {
        throw new BadRequestError("isDone must be boolean");
    }

    if (text === undefined && isDone === undefined) {
        throw new BadRequestError("Nothing to update");
    }

    next();
};
