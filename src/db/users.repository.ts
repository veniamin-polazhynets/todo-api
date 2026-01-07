import { eq, or } from "drizzle-orm";
import { CreateUserDao, User } from "../types/user";
import { db } from "./db";
import { usersTable } from "./schema";

export const usersRepository = {
    async createUser(dao: CreateUserDao): Promise<User> {
        const [user] = await db.insert(usersTable).values(dao).returning();

        return user;
    },

    async updateLogin(userId: number, login: string): Promise<User> {
        const [user] = await db
            .update(usersTable)
            .set({ login })
            .where(eq(usersTable.id, userId))
            .returning();

        return user;
    },

    async findUserByEmail(email: string): Promise<User> {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.email, email));

        return user || null;
    },

    async findUserByLogin(login: string): Promise<User> {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.login, login));

        return user || null;
    },

    async findUserByEmailOrLogin(emailOrLogin: string): Promise<User> {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(
                or(
                    eq(usersTable.email, emailOrLogin),
                    eq(usersTable.login, emailOrLogin),
                ),
            );

        return user || null;
    },

    async findUserById(userId: number): Promise<User> {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, userId));

        return user || null;
    },

    async deleteUser(userId: number): Promise<number | null> {
        const result = await db
            .delete(usersTable)
            .where(eq(usersTable.id, userId))
            .returning({ deletedUserId: usersTable.id });

        if (result.length === 0) return null;
        return result[0].deletedUserId;
    },
};
