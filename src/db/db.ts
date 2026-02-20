import { Pool } from "pg";
import { DATABASE_URL, TEST_DATABASE_URL } from "../config/config";
import { drizzle } from "drizzle-orm/node-postgres";

const connectionString =
    process.env.NODE_ENV === "test" ? TEST_DATABASE_URL : DATABASE_URL;

const pool = new Pool({ connectionString });

export const db = drizzle(pool);
