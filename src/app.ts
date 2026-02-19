import express from "express";
import { authRouter } from "./routers/auth.router";
import { usersRouter } from "./routers/users.router";
import { tasksRouter } from "./routers/tasks.router";
import { errorMiddleware } from "./middleware/error.middleware";
import { setupSwagger } from "./config/swagger";

export const app = express();

app.use(express.json());

app.use("/auth", authRouter);
app.use("/me", usersRouter);
app.use("/me/tasks", tasksRouter);

setupSwagger(app);

app.use(errorMiddleware);
