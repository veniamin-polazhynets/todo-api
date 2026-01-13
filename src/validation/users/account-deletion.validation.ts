import { NextFunction, Request, Response } from "express";
import { BadRequestError } from "../../application/errors/http.errors";

export const accountDeletionValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { password } = req.body;

    if (!password || typeof password !== "string" || password.trim() === "") {
        throw new BadRequestError("Password is required");
    }

    if (password.trim().length < 8 || password.trim().length > 30) {
        throw new BadRequestError("Password must be 8-30 characters length");
    }

    next();
};
