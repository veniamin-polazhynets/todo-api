import { NextFunction, Request, Response } from "express";

export const loginChangeValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { newLogin, password } = req.body;

    if (!newLogin || typeof newLogin !== "string" || newLogin.trim() === "") {
        return res.status(400).json({ error: "Enter new login" });
    }

    if (newLogin.length < 3 || newLogin.length > 30) {
        return res
            .status(400)
            .json({ error: "Login must be 3-30 characters length" });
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
