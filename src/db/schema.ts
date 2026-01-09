import {
    serial,
    pgTable,
    varchar,
    boolean,
    integer,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: varchar("passwordHash", { length: 60 }).notNull(),
    login: varchar("login", { length: 30 }).unique(),
});

export const tasksTable = pgTable("tasks", {
    id: serial("id").primaryKey(),
    text: varchar("text", { length: 255 }).notNull(),
    isDone: boolean("is_done").notNull().default(false),
    userId: integer("user_id")
        .notNull()
        .references(() => usersTable.id, { onDelete: "cascade" }),
});
