import { NextFunction, Request, Response } from "express";
import emailValidator from "email-validator";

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
        return res.status(400).json({ error: "Email or login is required" });
    }

    if (emailOrLogin.includes("@")) {
        const isEmailValid = emailValidator.validate(emailOrLogin);

        if (!isEmailValid) {
            return res.status(400).json({
                error: "Email is incorrect. Example: user@domain.com",
            });
        }
    } else {
        if (emailOrLogin.length < 3 || emailOrLogin.length > 30) {
            return res
                .status(400)
                .json({ error: "Login must be 3-30 characters length" });
        }
    }

    if (!password || typeof password !== "string" || password.trim() === "") {
        return res.status(400).json({ error: "Password is required" });
    }

    if (password.length < 8 || password.length > 30) {
        return res
            .status(400)
            .json({ error: "Password must be 8-30 characters length" });
    }

    next();
};
