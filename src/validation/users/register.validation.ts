import { NextFunction, Request, Response } from "express";
import emailValidator from "email-validator";
import { BadRequestError } from "../../application/errors/http.errors";

export const registerValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { email, password, login } = req.body;

    if (!emailValidator.validate(email)) {
        throw new BadRequestError(
            "Email is incorrect. Example: user@domain.com",
        );
    }

    if (!email || typeof email !== "string" || email.trim() === "") {
        throw new BadRequestError("Email is required");
    }

    if (!password || typeof password !== "string" || password.trim() === "") {
        throw new BadRequestError("Password is required");
    }

    if (password.trim().length < 8 || password.trim().length > 30) {
        throw new BadRequestError("Password must be 8-30 characters length");
    }

    if (login) {
        if (login.trim().length < 3 || login.trim().length > 30) {
            throw new BadRequestError("Login must be 3-30 characters length");
        }
    }

    next();
};
