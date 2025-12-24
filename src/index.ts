import "dotenv/config";
import express from "express";
import { DATABASE_URL, PORT } from "./config";
import { drizzle } from "drizzle-orm/node-postgres";

const db = drizzle(DATABASE_URL)

const app = express();

app.use(express.json());

app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));