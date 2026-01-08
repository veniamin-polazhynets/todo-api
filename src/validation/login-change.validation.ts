import { NextFunction, Request, Response } from "express";
import { BadRequestError } from "../application/errors/http.errors";

export const loginChangeValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { newLogin, password } = req.body;

    if (!newLogin || typeof newLogin !== "string" || newLogin.trim() === "") {
        throw new BadRequestError("Enter new login");
    }

    if (newLogin.length < 3 || newLogin.length > 30) {
        throw new BadRequestError("Login must be 3-30 characters length");
    }

    if (!password || typeof password !== "string" || password.trim() === "") {
        throw new BadRequestError("Password is required");
    }

    if (password.length < 8 || password.length > 30) {
        throw new BadRequestError("Password must be 8-30 characters length");
    }

    next();
};
