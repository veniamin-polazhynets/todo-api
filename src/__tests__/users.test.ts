import request from "supertest";
import { app } from "../app";
import { db } from "../db/db";
import { usersTable } from "../db/schema";

const createAndLoginUser = async () => {
    const unique = +Date.now() + Math.random();

    const registerResponse = await request(app)
        .post("/auth/register")
        .send({
            email: `user${unique}@example.com`,
            password: "12345678",
            login: "User",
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
            .get("/me")
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(401);
    });

    it("should return 401 when token is invalid or expired", async () => {
        const token = await createAndLoginUser();

        const response = await request(app)
            .get("/me")
            .set("Authorization", `Bearer ${token + 1}`);

        expect(response.status).toBe(401);
    });

    it("should return 401 when authorization header is missing", async () => {
        await createAndLoginUser();

        const response = await request(app).get("/me");

        expect(response.status).toBe(401);
    });

    it("should return 401 when authorization header format is invalid", async () => {
        const token = await createAndLoginUser();

        const response = await request(app)
            .get("/me")
            .set("Authorization", `Basic ${token}`);

        expect(response.status).toBe(401);
    });
};

describe("Users", () => {
    describe("GET /me", () => {
        it("should return user profile and 200", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .get("/me")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("id");
            expect(response.body).toHaveProperty("email");
            expect(response.body).toHaveProperty("login");
        });

        testUnauthorizedCases();
    });

    describe("PUT /me", () => {
        it("should update user profile and return 200", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .put("/me")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    newLogin: "Cool_User",
                    password: "12345678",
                });

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("id");
            expect(response.body).toHaveProperty("email");
            expect(response.body).toHaveProperty("login");
            expect(response.body.login).toBe("Cool_User");
        });

        it("should return 400 when current user is already using this login", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .put("/me")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    newLogin: "User",
                    password: "12345678",
                });

            expect(response.status).toBe(400);
        });

        it("should return 400 when login is already exists in DB", async () => {
            await request(app).post("/auth/register").send({
                email: "cooluser@example.com",
                password: "12345678",
                login: "Cool_User",
            });

            const token = await createAndLoginUser();

            const response = await request(app)
                .put("/me")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    newLogin: "Cool_User",
                    password: "12345678",
                });

            expect(response.status).toBe(400);
        });

        it("should return 400 when password is invalid", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .put("/me")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    newLogin: "Cool_User",
                    password: "1234567890",
                });

            expect(response.status).toBe(400);
        });

        testUnauthorizedCases();
    });

    describe("DELETE /me", () => {
        it("should delete user and return 200", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .delete("/me")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    password: "12345678",
                });

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("deletedUserId");
        });

        it("should return 400 when password is invalid", async () => {
            const token = await createAndLoginUser();

            const response = await request(app)
                .delete("/me")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    password: "1234567890",
                });

            expect(response.status).toBe(400);
        });

        testUnauthorizedCases();
    });
});

afterEach(async () => {
    await db.delete(usersTable);
});

afterAll(async () => {
    await db.$client.end();
});
