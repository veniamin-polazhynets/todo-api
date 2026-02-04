export const PORT = Number(process.env.PORT) || 5000;

export const DATABASE_URL = process.env.DATABASE_URL || "";

export const SECRET_KEY = String(process.env.SECRET_KEY) || "secret";
if (!process.env.SECRET_KEY) {
    throw new Error("SECRET_KEY is not defined");
}
