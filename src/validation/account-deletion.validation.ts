import { NextFunction, Request, Response } from "express";

export const accountDeletionValidation = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { password } = req.body;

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
