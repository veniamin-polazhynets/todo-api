import "dotenv/config";
import { db } from "./db/db"
import express from "express";
import { PORT } from "./config";

const app = express();

app.use(express.json());

app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));