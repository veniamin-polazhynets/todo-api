import "dotenv/config";
import { db } from "./db/db"
import express from "express";
import { PORT } from "./config";
import { authRouter } from "./routers/auth.router";

const app = express();

app.use(express.json());

app.use('/auth', authRouter)

app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));