export const PORT = Number(process.env.PORT) || 5000;

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined");
}

export const TEST_DATABASE_URL = process.env.TEST_DATABASE_URL;

if (!process.env.TEST_DATABASE_URL) {
    throw new Error("TEST_DATABASE_URL is not defined");
}

export const DATABASE_URL = process.env.DATABASE_URL;

if (!process.env.SECRET_KEY) {
    throw new Error("SECRET_KEY is not defined");
}

export const SECRET_KEY = process.env.SECRET_KEY;
