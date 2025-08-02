import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { pokemonService } from "./services/pokemon";
import { insertNuzlockeRunSchema, insertPokemonSchema, insertEncounterSchema, insertBossBattleSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Nuzlocke Runs
  app.get("/api/runs", async (req, res) => {
    try {
      // For demo purposes, using a default user ID
      const userId = "demo-user";
      const runs = await storage.getNuzlockeRunsByUser(userId);
      res.json(runs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch runs" });
    }
  });

  app.post("/api/runs", async (req, res) => {
    try {
      const runData = insertNuzlockeRunSchema.parse(req.body);
      const run = await storage.createNuzlockeRun({ ...runData, userId: "demo-user" });
      res.status(201).json(run);
    } catch (error) {
      res.status(400).json({ message: "Invalid run data" });
    }
  });

  app.get("/api/runs/:id", async (req, res) => {
    try {
      const run = await storage.getNuzlockeRun(req.params.id);
      if (!run) {
        return res.status(404).json({ message: "Run not found" });
      }
      res.json(run);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch run" });
    }
  });

  app.patch("/api/runs/:id", async (req, res) => {
    try {
      const run = await storage.updateNuzlockeRun(req.params.id, req.body);
      if (!run) {
        return res.status(404).json({ message: "Run not found" });
      }
      res.json(run);
    } catch (error) {
      res.status(500).json({ message: "Failed to update run" });
    }
  });

  // Pokemon
  app.get("/api/runs/:runId/pokemon", async (req, res) => {
    try {
      const pokemon = await storage.getPokemonByRun(req.params.runId);
      res.json(pokemon);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch Pokemon" });
    }
  });

  app.get("/api/runs/:runId/team", async (req, res) => {
    try {
      const team = await storage.getTeamPokemon(req.params.runId);
      res.json(team);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch team" });
    }
  });

  app.post("/api/pokemon", async (req, res) => {
    try {
      const pokemonData = insertPokemonSchema.parse(req.body);
      
      // Fetch Pokemon data from PokeAPI
      const apiData = await pokemonService.getPokemonData(pokemonData.pokemonId);
      if (!apiData) {
        return res.status(400).json({ message: "Invalid Pokemon ID" });
      }

      const pokemon = await storage.createPokemon({
        ...pokemonData,
        species: apiData.name,
        types: apiData.types,
        sprite: apiData.sprite,
        stats: apiData.stats
      });

      res.status(201).json(pokemon);
    } catch (error) {
      res.status(400).json({ message: "Invalid Pokemon data" });
    }
  });

  app.patch("/api/pokemon/:id", async (req, res) => {
    try {
      const pokemon = await storage.updatePokemon(req.params.id, req.body);
      if (!pokemon) {
        return res.status(404).json({ message: "Pokemon not found" });
      }
      res.json(pokemon);
    } catch (error) {
      res.status(500).json({ message: "Failed to update Pokemon" });
    }
  });

  // Encounters
  app.get("/api/runs/:runId/encounters", async (req, res) => {
    try {
      const encounters = await storage.getEncountersByRun(req.params.runId);
      res.json(encounters);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch encounters" });
    }
  });

  app.post("/api/encounters", async (req, res) => {
    try {
      const encounterData = insertEncounterSchema.parse(req.body);
      const encounter = await storage.createEncounter(encounterData);
      res.status(201).json(encounter);
    } catch (error) {
      res.status(400).json({ message: "Invalid encounter data" });
    }
  });

  // Boss Battles
  app.get("/api/runs/:runId/bosses", async (req, res) => {
    try {
      const bosses = await storage.getBossBattlesByRun(req.params.runId);
      res.json(bosses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch boss battles" });
    }
  });

  app.post("/api/bosses", async (req, res) => {
    try {
      const bossData = insertBossBattleSchema.parse(req.body);
      const boss = await storage.createBossBattle(bossData);
      res.status(201).json(boss);
    } catch (error) {
      res.status(400).json({ message: "Invalid boss battle data" });
    }
  });

  app.patch("/api/bosses/:id", async (req, res) => {
    try {
      const boss = await storage.updateBossBattle(req.params.id, req.body);
      if (!boss) {
        return res.status(404).json({ message: "Boss battle not found" });
      }
      res.json(boss);
    } catch (error) {
      res.status(500).json({ message: "Failed to update boss battle" });
    }
  });

  // Pokemon Data
  app.get("/api/pokemon-data/:id", async (req, res) => {
    try {
      const pokemonData = await pokemonService.getPokemonData(parseInt(req.params.id));
      if (!pokemonData) {
        return res.status(404).json({ message: "Pokemon not found" });
      }
      res.json(pokemonData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch Pokemon data" });
    }
  });

  app.get("/api/pokemon-search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Query parameter required" });
      }
      const results = await pokemonService.searchPokemon(query);
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: "Failed to search Pokemon" });
    }
  });

  // Game Data
  app.get("/api/games", async (req, res) => {
    try {
      const games = pokemonService.getAllGames();
      res.json(games);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch games" });
    }
  });

  app.get("/api/games/:game/locations", async (req, res) => {
    try {
      const locations = pokemonService.getLocationsByGame(req.params.game);
      res.json(locations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch locations" });
    }
  });

  app.get("/api/games/:game/locations-data", async (req, res) => {
    try {
      const locations = pokemonService.getGameLocations(req.params.game);
      res.json(locations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch location data" });
    }
  });

  app.get("/api/games/:game/locations/:location/encounters", async (req, res) => {
    try {
      const encounters = pokemonService.getLocationEncounters(req.params.game, req.params.location);
      res.json(encounters);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch location encounters" });
    }
  });

  app.get("/api/games/:game/bosses", async (req, res) => {
    try {
      const bosses = pokemonService.getBossesByGame(req.params.game);
      res.json(bosses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bosses" });
    }
  });

  app.get("/api/games/:game/structure", async (req, res) => {
    try {
      const gameData = pokemonService.getGameData(req.params.game);
      if (!gameData) {
        return res.status(404).json({ error: 'Game not found' });
      }
      
      // Create a structure that interleaves locations and bosses
      const structure: any[] = [];
      const bossesByLocation = new Map<string, any[]>();
      
      // Group bosses by their insertAfterLocation
      gameData.bosses.forEach((boss: any) => {
        if (boss.insertAfterLocation) {
          if (!bossesByLocation.has(boss.insertAfterLocation)) {
            bossesByLocation.set(boss.insertAfterLocation, []);
          }
          bossesByLocation.get(boss.insertAfterLocation)!.push(boss);
        }
      });
      
      // Add locations and intersperse bosses
      gameData.locations.forEach((location: any) => {
        structure.push({ type: 'location', data: location });
        
        // Add any bosses that come after this location
        const bossesAfter = bossesByLocation.get(location.name);
        if (bossesAfter) {
          bossesAfter.forEach((boss: any) => {
            structure.push({ type: 'boss', data: boss });
          });
        }
      });
      
      res.json(structure);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch game structure" });
    }
  });


  const httpServer = createServer(app);
  return httpServer;
}
