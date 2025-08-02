import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const nuzlockeRuns = pgTable("nuzlocke_runs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  game: text("game").notNull(),
  rules: jsonb("rules").default({}),
  isActive: boolean("is_active").default(true),
  badges: integer("badges").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const pokemon = pgTable("pokemon", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  runId: varchar("run_id").references(() => nuzlockeRuns.id),
  pokemonId: integer("pokemon_id").notNull(), // PokeAPI ID
  nickname: text("nickname"),
  species: text("species").notNull(),
  level: integer("level").default(1),
  location: text("location").notNull(),
  status: text("status").notNull(), // alive, fainted, boxed
  isOnTeam: boolean("is_on_team").default(false),
  types: text("types").array(),
  sprite: text("sprite"),
  stats: jsonb("stats"),
  moves: text("moves").array(),
  ability: text("ability"),
  nature: text("nature"),
  caughtAt: timestamp("caught_at").defaultNow(),
});

export const encounters = pgTable("encounters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  runId: varchar("run_id").references(() => nuzlockeRuns.id),
  location: text("location").notNull(),
  pokemonId: integer("pokemon_id"),
  species: text("species"),
  level: integer("level"),
  status: text("status").notNull(), // caught, fainted, fled
  encounteredAt: timestamp("encountered_at").defaultNow(),
});

export const bossBattles = pgTable("boss_battles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  runId: varchar("run_id").references(() => nuzlockeRuns.id),
  name: text("name").notNull(),
  type: text("type"), // gym, elite4, champion, rival
  specialty: text("specialty"), // type specialty
  levelCap: integer("level_cap"),
  team: jsonb("team"), // boss pokemon team
  isDefeated: boolean("is_defeated").default(false),
  playerTeam: jsonb("player_team"), // team used to defeat
  strategy: text("strategy"), // AI generated strategy
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertNuzlockeRunSchema = createInsertSchema(nuzlockeRuns).omit({
  id: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPokemonSchema = createInsertSchema(pokemon).omit({
  id: true,
  caughtAt: true,
});

export const insertEncounterSchema = createInsertSchema(encounters).omit({
  id: true,
  encounteredAt: true,
});

export const insertBossBattleSchema = createInsertSchema(bossBattles).omit({
  id: true,
}).extend({
  runId: z.string().optional(),
  type: z.string().optional(),
  team: z.any().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type NuzlockeRun = typeof nuzlockeRuns.$inferSelect;
export type InsertNuzlockeRun = z.infer<typeof insertNuzlockeRunSchema>;
export type Pokemon = typeof pokemon.$inferSelect;
export type InsertPokemon = z.infer<typeof insertPokemonSchema>;
export type Encounter = typeof encounters.$inferSelect;
export type InsertEncounter = z.infer<typeof insertEncounterSchema>;
export type BossBattle = typeof bossBattles.$inferSelect;
export type InsertBossBattle = z.infer<typeof insertBossBattleSchema>;
