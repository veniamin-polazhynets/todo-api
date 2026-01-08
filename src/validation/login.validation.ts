import { NextFunction, Request, Response } from "express";
import emailValidator from "email-validator";
import { BadRequestError } from "../application/errors/http.errors";

export const loginValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { emailOrLogin, password } = req.body;

    if (
        !emailOrLogin ||
        typeof emailOrLogin !== "string" ||
        emailOrLogin.trim() === ""
    ) {
        throw new BadRequestError("Email or login is required");
    }

    if (emailOrLogin.includes("@")) {
        const isEmailValid = emailValidator.validate(emailOrLogin);

        if (!isEmailValid) {
            throw new BadRequestError(
                "Email is incorrect. Example: user@domain.com",
            );
        }
    } else {
        if (emailOrLogin.length < 3 || emailOrLogin.length > 30) {
            throw new BadRequestError("Login must be 3-30 characters length");
        }
    }

    if (!password || typeof password !== "string" || password.trim() === "") {
        throw new BadRequestError("Password is required");
    }

    if (password.length < 8 || password.length > 30) {
        throw new BadRequestError("Password must be 8-30 characters length");
    }

    next();
};
