import { 
  type User, 
  type InsertUser, 
  type NuzlockeRun, 
  type InsertNuzlockeRun,
  type Pokemon,
  type InsertPokemon,
  type Encounter,
  type InsertEncounter,
  type BossBattle,
  type InsertBossBattle
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Nuzlocke Runs
  getNuzlockeRun(id: string): Promise<NuzlockeRun | undefined>;
  getNuzlockeRunsByUser(userId: string): Promise<NuzlockeRun[]>;
  createNuzlockeRun(run: InsertNuzlockeRun & { userId: string }): Promise<NuzlockeRun>;
  updateNuzlockeRun(id: string, updates: Partial<NuzlockeRun>): Promise<NuzlockeRun | undefined>;
  deleteNuzlockeRun(id: string): Promise<boolean>;

  // Pokemon
  getPokemon(id: string): Promise<Pokemon | undefined>;
  getPokemonByRun(runId: string): Promise<Pokemon[]>;
  getTeamPokemon(runId: string): Promise<Pokemon[]>;
  createPokemon(pokemon: InsertPokemon): Promise<Pokemon>;
  updatePokemon(id: string, updates: Partial<Pokemon>): Promise<Pokemon | undefined>;
  deletePokemon(id: string): Promise<boolean>;

  // Encounters
  getEncounter(id: string): Promise<Encounter | undefined>;
  getEncountersByRun(runId: string): Promise<Encounter[]>;
  getEncounterByLocation(runId: string, location: string): Promise<Encounter | undefined>;
  createEncounter(encounter: InsertEncounter): Promise<Encounter>;
  updateEncounter(id: string, updates: Partial<Encounter>): Promise<Encounter | undefined>;

  // Boss Battles
  getBossBattle(id: string): Promise<BossBattle | undefined>;
  getBossBattlesByRun(runId: string): Promise<BossBattle[]>;
  createBossBattle(battle: InsertBossBattle): Promise<BossBattle>;
  updateBossBattle(id: string, updates: Partial<BossBattle>): Promise<BossBattle | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private nuzlockeRuns: Map<string, NuzlockeRun> = new Map();
  private pokemon: Map<string, Pokemon> = new Map();
  private encounters: Map<string, Encounter> = new Map();
  private bossBattles: Map<string, BossBattle> = new Map();

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Nuzlocke Runs
  async getNuzlockeRun(id: string): Promise<NuzlockeRun | undefined> {
    return this.nuzlockeRuns.get(id);
  }

  async getNuzlockeRunsByUser(userId: string): Promise<NuzlockeRun[]> {
    return Array.from(this.nuzlockeRuns.values()).filter(run => run.userId === userId);
  }

  async createNuzlockeRun(insertRun: InsertNuzlockeRun & { userId: string }): Promise<NuzlockeRun> {
    const id = randomUUID();
    const run: NuzlockeRun = {
      ...insertRun,
      id,
      rules: insertRun.rules || {},
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.nuzlockeRuns.set(id, run);
    return run;
  }

  async updateNuzlockeRun(id: string, updates: Partial<NuzlockeRun>): Promise<NuzlockeRun | undefined> {
    const run = this.nuzlockeRuns.get(id);
    if (!run) return undefined;

    const updatedRun = { ...run, ...updates, updatedAt: new Date() };
    this.nuzlockeRuns.set(id, updatedRun);
    return updatedRun;
  }

  async deleteNuzlockeRun(id: string): Promise<boolean> {
    return this.nuzlockeRuns.delete(id);
  }

  // Pokemon
  async getPokemon(id: string): Promise<Pokemon | undefined> {
    return this.pokemon.get(id);
  }

  async getPokemonByRun(runId: string): Promise<Pokemon[]> {
    return Array.from(this.pokemon.values()).filter(p => p.runId === runId);
  }

  async getTeamPokemon(runId: string): Promise<Pokemon[]> {
    return Array.from(this.pokemon.values()).filter(p => p.runId === runId && p.isOnTeam);
  }

  async createPokemon(insertPokemon: InsertPokemon): Promise<Pokemon> {
    const id = randomUUID();
    const pokemon: Pokemon = {
      ...insertPokemon,
      id,
      runId: insertPokemon.runId || null,
      caughtAt: new Date(),
    };
    this.pokemon.set(id, pokemon);
    return pokemon;
  }

  async updatePokemon(id: string, updates: Partial<Pokemon>): Promise<Pokemon | undefined> {
    const pokemon = this.pokemon.get(id);
    if (!pokemon) return undefined;

    const updatedPokemon = { ...pokemon, ...updates };
    this.pokemon.set(id, updatedPokemon);
    return updatedPokemon;
  }

  async deletePokemon(id: string): Promise<boolean> {
    return this.pokemon.delete(id);
  }

  // Encounters
  async getEncounter(id: string): Promise<Encounter | undefined> {
    return this.encounters.get(id);
  }

  async getEncountersByRun(runId: string): Promise<Encounter[]> {
    return Array.from(this.encounters.values()).filter(e => e.runId === runId);
  }

  async getEncounterByLocation(runId: string, location: string): Promise<Encounter | undefined> {
    return Array.from(this.encounters.values()).find(e => e.runId === runId && e.location === location);
  }

  async createEncounter(insertEncounter: InsertEncounter): Promise<Encounter> {
    const id = randomUUID();
    const encounter: Encounter = {
      ...insertEncounter,
      id,
      runId: insertEncounter.runId || null,
      encounteredAt: new Date(),
    };
    this.encounters.set(id, encounter);
    return encounter;
  }

  async updateEncounter(id: string, updates: Partial<Encounter>): Promise<Encounter | undefined> {
    const encounter = this.encounters.get(id);
    if (!encounter) return undefined;

    const updatedEncounter = { ...encounter, ...updates };
    this.encounters.set(id, updatedEncounter);
    return updatedEncounter;
  }

  // Boss Battles
  async getBossBattle(id: string): Promise<BossBattle | undefined> {
    return this.bossBattles.get(id);
  }

  async getBossBattlesByRun(runId: string): Promise<BossBattle[]> {
    return Array.from(this.bossBattles.values()).filter(b => b.runId === runId);
  }

  async createBossBattle(insertBattle: InsertBossBattle): Promise<BossBattle> {
    const id = randomUUID();
    const battle: BossBattle = {
      ...insertBattle,
      id,
      runId: insertBattle.runId || null,
      type: insertBattle.type || null,
      team: insertBattle.team || {},
    };
    this.bossBattles.set(id, battle);
    return battle;
  }

  async updateBossBattle(id: string, updates: Partial<BossBattle>): Promise<BossBattle | undefined> {
    const battle = this.bossBattles.get(id);
    if (!battle) return undefined;

    const updatedBattle = { ...battle, ...updates };
    this.bossBattles.set(id, updatedBattle);
    return updatedBattle;
  }
}

export const storage = new MemStorage();
