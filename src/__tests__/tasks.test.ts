import request from "supertest";
import { app } from "../app";
import { db } from "../db/db";
import { tasksTable, usersTable } from "../db/schema";

const createAndLoginUser = async () => {
    const unique = +Date.now() + Math.random();

    const registerResponse = await request(app)
        .post("/auth/register")
        .send({
            email: `user${unique}@example.com`,
            password: "12345678",
        });

    const email = registerResponse.body.email;

    const response = await request(app)
        .post("/auth/login")
        .send({
            emailOrLogin: `${email}`,
            password: "12345678",
        });

    return response.body.token;
};

const createTask = async (token: string, text: string) => {
    return await request(app)
        .post("/me/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
            text: text,
        });
};

const testUnauthorizedCases = async () => {
    it("should return 401 when user no longer exists", async () => {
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

    it("should return 401 when token is invalid or expired", async () => {
        const token = await createAndLoginUser();

        const response = await request(app)
            .get("/me/tasks")
            .set("Authorization", `Bearer ${token + 1}`);

        expect(response.status).toBe(401);
    });

    it("should return 401 when authorization header is missing", async () => {
        await createAndLoginUser();

        const response = await request(app).get("/me/tasks");

        expect(response.status).toBe(401);
    });

    it("should return 401 when authorization header format is invalid", async () => {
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

            const response = await createTask(token, "Walk the dog");

            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty("id");
            expect(response.body).toHaveProperty("text");
            expect(response.body).toHaveProperty("isDone");
            expect(response.body.text).toBe("Walk the dog");
        });

        it("should return 400 when task input data is invalid", async () => {
            const token = await createAndLoginUser();

            const response = await createTask(token, "");

            expect(response.status).toBe(400);
        });

        testUnauthorizedCases();
    });

    describe("GET /me/tasks", () => {
        it("should return empty array and 200 when user has no tasks", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .get("/me/tasks")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("data");
            expect(response.body).toHaveProperty("meta");
            expect(response.body.data).toEqual([]);
            expect(response.body.meta).toHaveProperty("total");
            expect(response.body.meta).toHaveProperty("page");
            expect(response.body.meta).toHaveProperty("pageSize");
            expect(response.body.meta).toHaveProperty("totalPages");
        });

        it("should return tasks array and 200", async () => {
            const token = await createAndLoginUser();

            await createTask(token, "Walk the dog");

            await createTask(token, "Clean the room");

            const response = await request(app)
                .get("/me/tasks")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("data");
            expect(response.body).toHaveProperty("meta");
            expect(response.body.data).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        id: expect.any(Number),
                        text: expect.any(String),
                        isDone: expect.any(Boolean),
                    }),
                ]),
            );
            expect(response.body.meta).toHaveProperty("total");
            expect(response.body.meta).toHaveProperty("page");
            expect(response.body.meta).toHaveProperty("pageSize");
            expect(response.body.meta).toHaveProperty("totalPages");
        });

        it("should return 400 when query parameter 'page' is invalid", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .get("/me/tasks?page=0")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(400);
        });

        it("should return 400 when query parameter 'pageSize' is invalid", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .get("/me/tasks?pageSize=100")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(400);
        });

        testUnauthorizedCases();
    });

    describe("PUT /me/tasks/:id", () => {
        it("should update task and return 200", async () => {
            const token = await createAndLoginUser();

            const createTaskResponse = await createTask(token, "Walk the dog");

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
            expect(updateTaskResponse.body.text).toBe("Clean the room");
            expect(updateTaskResponse.body.isDone).toBe(true);
        });

        it("should return 404 when task not found", async () => {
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

        it("should return 403 when current user does not own the task", async () => {
            const ownerToken = await createAndLoginUser();

            const ownerResponse = await createTask(ownerToken, "Walk the dog");

            const taskId = ownerResponse.body.id;

            const token = await createAndLoginUser();

            const response = await request(app)
                .put(`/me/tasks/${taskId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    text: "Clean the room",
                });

            expect(response.status).toBe(403);
        });

        testUnauthorizedCases();
    });

    describe("DELETE /me/tasks/:id", () => {
        it("should delete task and return 204", async () => {
            const token = await createAndLoginUser();

            const createTaskResponse = await createTask(token, "Walk the dog");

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
            const ownerToken = await createAndLoginUser();

            const ownerResponse = await createTask(ownerToken, "Walk the dog");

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
    await db.delete(usersTable);
});

afterAll(async () => {
    await db.$client.end();
});
