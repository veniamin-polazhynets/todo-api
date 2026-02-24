import request from "supertest";
import { app } from "../app";
import { db } from "../db/db";
import { usersTable } from "../db/schema";

const unique = +Date.now();

describe("Auth", () => {
    describe("POST /auth/register", () => {
        it("should create user and return 201", async () => {
            const response = await request(app)
                .post("/auth/register")
                .send({
                    email: `user${unique}@example.com`,
                    password: "12345678",
                });

            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty("id");
            expect(response.body).toHaveProperty("email");
            expect(response.body).toHaveProperty("login");
        });

        it("should return 400 when credentials are invalid", async () => {
            const response = await request(app).post("/auth/register").send({
                email: "user",
                password: "1234",
            });

            expect(response.status).toBe(400);
        });

        it("should return 409 when email or login already exist in DB", async () => {
            const existingUser = await request(app)
                .post("/auth/register")
                .send({
                    email: `user${unique}@example.com`,
                    password: "12345678",
                });

            const response = await request(app)
                .post("/auth/register")
                .send({
                    email: `${existingUser.body.email}`,
                    password: "12345678",
                });
            
            expect(response.status).toBe(409);
        });
    });

    describe("POST /auth/login", () => {
        it("should return token and 200", async () => {
            const registerResponse = await request(app)
                .post("/auth/register")
                .send({
                    email: `user${unique}@example.com`,
                    password: "12345678",
                });

            const email = registerResponse.body.email;

            const loginResponse = await request(app)
                .post("/auth/login")
                .send({
                    emailOrLogin: `${email}`,
                    password: "12345678",
                });

            expect(loginResponse.status).toBe(200);
            expect(loginResponse.body).toHaveProperty("token");
        });

        it("should return 400 when input data is invalid", async () => {
            const response = await request(app).post("/auth/login").send({
                emailOrLogin: "user",
                password: "1234",
            });

            expect(response.status).toBe(400);
        });

        it("should return 401 when credentials are invalid", async () => {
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
