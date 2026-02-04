import jwt from "jsonwebtoken";
import { SECRET_KEY } from "../config/config";
import { JwtPayload } from "../types/jwt";

export const jsonwebtoken = {
    createToken(userId: number) {
        return jwt.sign({ userId }, SECRET_KEY, { expiresIn: "1h" });
    },

    verifyToken(token: string): JwtPayload {
        const payload = jwt.verify(token, SECRET_KEY);

        return payload as JwtPayload;
    },
};
