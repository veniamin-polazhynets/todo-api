import request from "supertest";
import { app } from "..";
import { db } from "../db/db";
import { usersTable } from "../db/schema";

describe("Auth", () => {
    describe("POST /auth/register", () => {
        it("should return 201 when a user is created", async () => {
            const response = await request(app).post("/auth/register").send({
                email: "test@example.com",
                password: "12345678",
            });

            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty("id");
            expect(response.body).toHaveProperty("email");
            expect(response.body).toHaveProperty("login");
        });

        it("should return 400 when invalid credentials are received or email or login exist", async () => {
            const response = await request(app).post("/auth/register").send({
                email: "test",
                password: "1234",
            });

            expect(response.status).toBe(400);
        });
    });

    describe("POST /auth/login", () => {
        it("should return 200 when a token is received", async () => {
            await request(app).post("/auth/register").send({
                email: "test@example.com",
                password: "12345678",
            });

            const response = await request(app).post("/auth/login").send({
                emailOrLogin: "test@example.com",
                password: "12345678",
            });

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("token");
        });

        it("should return 400 when invalid credentials are received", async () => {
            const response = await request(app).post("/auth/login").send({
                emailOrLogin: "test",
                password: "1234",
            });

            expect(response.status).toBe(400);
        });

        it("should return 401 when password is incorrect", async () => {
            await request(app).post("/auth/register").send({
                email: "wrongpassword@gmail.com",
                password: "12345678",
            });

            const response = await request(app).post("/auth/login").send({
                emailOrLogin: "wrongpassword@gmail.com",
                password: "wrongpassword",
            });

            expect(response.status).toBe(401);
        });
    });
});

afterEach(async () => {
    await db.delete(usersTable);
});

afterAll(async () => {
    await db.$client.end();
});
