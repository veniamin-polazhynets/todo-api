import { NextFunction, Request, Response } from "express";
import { ZodError, ZodObject } from "zod";
import { BadRequestError } from "../application/errors/http.errors";

export const validateBody =
    (schema: ZodObject) =>
    (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = schema.parse(req.body);
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const message = error.issues
                    .map((e) => `${e.path.join(".")}: ${e.message}`)
                    .join("; ");

                throw new BadRequestError(message);
            }

            throw error;
        }
    };
