import request from "supertest";
import { app } from "..";

describe("Auth", () => {
    describe("POST /auth/register", () => {
        it("should return 201 when user is created", async () => {
            const response = await request(app).post("/auth/register").send({
                email: "test@example.com",
                password: "12345678",
            });

            expect(response.status).toBe(201);
        });
    });
});

describe("Auth", () => {
    describe("POST /auth/login", () => {
        it("should return 200 when a token is received", async () => {
            const response = await request(app).post("/auth/login").send({
                emailOrLogin: "test@example.com",
                password: "12345678",
            });

            expect(response.status).toBe(200)
        });
    });
});
