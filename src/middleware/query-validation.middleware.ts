import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";
import { BadRequestError } from "../application/errors/http.errors";

export const validateQuery =
    (schema: ZodObject<any>) =>
    (req: Request, res: Response, next: NextFunction) => {
        const parsed = schema.safeParse(req.query);

        if (!parsed.success) {
            const message = parsed.error.issues
                .map((e) => `${e.path.join(".")}: ${e.message}`)
                .join("; ");

            return next(new BadRequestError(message));
        }

        req.validatedQuery = parsed.data;
        next();
    };
