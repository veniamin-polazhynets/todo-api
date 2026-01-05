import { NextFunction, Request, Response } from "express";
import emailValidator from "email-validator";

export const registerValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { email, password, login } = req.body;

    if (!emailValidator.validate(email)) {
        return res
            .status(400)
            .json({ error: "Email is incorrect. Example: user@domain.com" });
    }

    if (!email || typeof email !== "string" || email.trim() === "") {
        return res.status(400).json({ error: "Email is required" });
    }

    if (!password || typeof password !== "string" || password.trim() === "") {
        return res.status(400).json({ error: "Password is required" });
    }

    if (password.length < 8 || password.length > 30) {
        return res
            .status(400)
            .json({ error: "Password must be 8-30 characters length" });
    }

    if (login) {
        if (login.length < 3 || login.length > 30) {
            return res
                .status(400)
                .json({ error: "Login must be 3-30 characters length" });
        }
    }

    next();
};
