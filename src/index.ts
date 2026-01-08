import "dotenv/config";
import express from "express";
import { PORT } from "./config";
import { authRouter } from "./routers/auth.router";
import { usersRouter } from "./routers/users.router";
import { errorMiddleware } from "./middleware/error.middleware";

const app = express();

app.use(express.json());

app.use("/auth", authRouter);
app.use("/me", usersRouter);

app.use(errorMiddleware);

app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));
