import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const favpeeps = sqliteTable("favpeeps", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: text("person").notNull(),
  seenIrl: integer("seen_irl").notNull().default(0),
  createdAt: integer("created_at").notNull(),
});
