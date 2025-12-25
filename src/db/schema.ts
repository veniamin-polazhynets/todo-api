import { serial, pgTable, varchar, text } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    password: text("password").notNull(),
    login: varchar("login", { length: 255 }).unique(),
});
