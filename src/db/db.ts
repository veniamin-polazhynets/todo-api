import { Pool } from "pg";
import { DATABASE_URL } from "../config/config";
import { drizzle } from "drizzle-orm/node-postgres";

const pool = new Pool({ connectionString: DATABASE_URL });

export const db = drizzle(pool);
