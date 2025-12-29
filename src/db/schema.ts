import { serial, pgTable, varchar, text } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    password: varchar("password", { length: 60 }).notNull(),
    login: varchar("login", { length: 30 }).unique(),
});
