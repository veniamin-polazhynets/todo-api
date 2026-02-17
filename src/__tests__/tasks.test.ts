import request from "supertest";
import { app } from "..";
import { db } from "../db/db";
import { tasksTable, usersTable } from "../db/schema";

const createAndLoginUser = async () => {
    await request(app).post("/auth/register").send({
        email: "tasks@example.com",
        password: "12345678",
    });

    const response = await request(app).post("/auth/login").send({
        emailOrLogin: "tasks@example.com",
        password: "12345678",
    });

    return response.body.token;
};

const testUnauthorizedCases = async () => {
    it("should return 401 if user no longer exists", async () => {
        const token = await createAndLoginUser();

        await request(app)
            .delete("/me")
            .set("Authorization", `Bearer ${token}`)
            .send({
                password: "12345678",
            });

        const response = await request(app)
            .get("/me/tasks")
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(401);
    });

    it("should return 401 if token is invalid or expired", async () => {
        const token = await createAndLoginUser();

        const response = await request(app)
            .get("/me/tasks")
            .set("Authorization", `Bearer ${token + 1}`);

        expect(response.status).toBe(401);
    });

    it("should return 401 if authorization header is missing", async () => {
        await createAndLoginUser();

        const response = await request(app).get("/me/tasks");

        expect(response.status).toBe(401);
    });

    it("should return 401 if authorization header format is invalid", async () => {
        const token = await createAndLoginUser();

        const response = await request(app)
            .get("/me/tasks")
            .set("Authorization", `Basic ${token}`);

        expect(response.status).toBe(401);
    });
};

describe("Tasks", () => {
    describe("POST /me/tasks", () => {
        it("should create task and return 201", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .post("/me/tasks")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Walk the dog",
                });

            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty("id");
            expect(response.body).toHaveProperty("text");
            expect(response.body).toHaveProperty("isDone");
        });

        it("should return 400 if task input data is invalid", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .post("/me/tasks")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "",
                });

            expect(response.status).toBe(400);
        });

        testUnauthorizedCases();
    });

    describe("GET /me/tasks", () => {
        it("should return empty array and 200 if user has no tasks", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .get("/me/tasks")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(200);
            expect(response.body).toEqual([]);
        });

        it("should return tasks array and 200", async () => {
            const token = await createAndLoginUser();

            await request(app)
                .post("/me/tasks")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Walk the dog",
                });

            await request(app)
                .post("/me/tasks")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Clean the room",
                });

            const response = await request(app)
                .get("/me/tasks")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(200);
            expect(response.body).toBeInstanceOf(Array);
        });

        testUnauthorizedCases();
    });

    describe("PUT /me/tasks/:id", () => {
        it("should update task and return 200", async () => {
            const token = await createAndLoginUser();

            const createTaskResponse = await request(app)
                .post("/me/tasks")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Walk the dog",
                });

            const taskId = createTaskResponse.body.id;

            const updateTaskResponse = await request(app)
                .put(`/me/tasks/${taskId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Clean the room",
                    isDone: true,
                });

            expect(updateTaskResponse.status).toBe(200);
            expect(updateTaskResponse.body).toHaveProperty("id");
            expect(updateTaskResponse.body).toHaveProperty("text");
            expect(updateTaskResponse.body).toHaveProperty("isDone");
        });

        it("should return 404 if task not found", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .put("/me/tasks/999999")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Clean the room",
                    isDone: true,
                });

            expect(response.status).toBe(404);
        });

        it("should return 403 if current user does not own the task", async () => {
            await request(app).post("/auth/register").send({
                email: "owner@example.com",
                password: "12345678",
            });

            const ownerLogin = await request(app).post("/auth/login").send({
                emailOrLogin: "owner@example.com",
                password: "12345678",
            });

            const ownerToken = ownerLogin.body.token;

            const ownerResponse = await request(app)
                .post("/me/tasks")
                .set("Authorization", `Bearer ${ownerToken}`)
                .send({
                    text: "Walk the dog",
                });

            const taskId = ownerResponse.body.id;

            const token = await createAndLoginUser();

            const response = await request(app)
                .put(`/me/tasks/${taskId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Walk the dog",
                });

            expect(response.status).toBe(403);
        });

        testUnauthorizedCases();
    });

    describe("DELETE /me/tasks/:id", () => {
        it("should delete task and return 204", async () => {
            const token = await createAndLoginUser();

            const createTaskResponse = await request(app)
                .post("/me/tasks")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Walk the dog",
                });

            const taskId = createTaskResponse.body.id;

            const deleteTaskResponse = await request(app)
                .delete(`/me/tasks/${taskId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(deleteTaskResponse.status).toBe(204);
        });

        it("should return 404 if task not found", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .delete("/me/tasks/999999")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(404);
        });

        it("should return 403 if current user does not own the task", async () => {
            await request(app).post("/auth/register").send({
                email: "owner@example.com",
                password: "12345678",
            });

            const ownerLogin = await request(app).post("/auth/login").send({
                emailOrLogin: "owner@example.com",
                password: "12345678",
            });

            const ownerToken = ownerLogin.body.token;

            const ownerResponse = await request(app)
                .post("/me/tasks")
                .set("Authorization", `Bearer ${ownerToken}`)
                .send({
                    text: "Walk the dog",
                });

            const taskId = ownerResponse.body.id;

            const token = await createAndLoginUser();

            const response = await request(app)
                .delete(`/me/tasks/${taskId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(403);
        });

        testUnauthorizedCases();
    });
});

afterEach(async () => {
    await db.delete(tasksTable);
});

afterEach(async () => {
    await db.delete(usersTable);
});

afterAll(async () => {
    await db.$client.end();
});
