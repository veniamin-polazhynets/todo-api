import jwt from "jsonwebtoken";
import { SECRET_KEY } from "../config";

export const jsonwebtoken = {
    createToken(userId: string) {
        const token = jwt.sign({ userId }, SECRET_KEY, { expiresIn: "1h" });
        return token;
    },
};
