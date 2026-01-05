import { serial, pgTable, varchar, text } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: varchar("passwordHash", { length: 60 }).notNull(),
    login: varchar("login", { length: 30 }).unique(),
});
