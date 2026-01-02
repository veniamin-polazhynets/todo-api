import { eq, or } from "drizzle-orm";
import { CreateUserDto } from "../types/user";
import { db } from "./db";
import { usersTable } from "./schema";

export const usersRepository = {
    async createUser(data: CreateUserDto) {
        const [user] = await db.insert(usersTable).values(data).returning();

        return user;
    },

    async updateLogin(userId: number, login: string) {
        const [user] = await db
            .update(usersTable)
            .set({ login })
            .where(eq(usersTable.id, userId))
            .returning();

        return user;
    },

    async findUserByEmail(email: string) {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.email, email));

        return user || null;
    },

    async findUserByLogin(login: string) {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.login, login));

        return user || null;
    },

    async findUserByEmailOrLogin(emailOrLogin: string) {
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

    async findUserById(id: number) {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, id));
        
        return user || null
    },
};
