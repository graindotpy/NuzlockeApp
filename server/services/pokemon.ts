export interface PokemonData {
  id: number;
  name: string;
  types: string[];
  sprite: string;
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  abilities: string[];
  moves: string[];
}

export interface LocationEncounter {
  pokemon: string;
  level: number;
  rarity: 'common' | 'uncommon' | 'rare';
}

export interface GameLocation {
  name: string;
  encounters: LocationEncounter[];
}

export interface GameData {
  name: string;
  locations: GameLocation[];
  bosses: {
    name: string;
    type: string;
    specialty: string;
    levelCap: number;
    insertAfterLocation?: string;
    team: {
      pokemon: string;
      level: number;
      moves: string[];
    }[];
  }[];
}

// New interfaces for the JSON data structure
export interface GameInfo {
  pid: string;
  lid?: string;
  title: string;
  gen: string;
  supported: boolean;
  region: string;
}

export interface RouteEncounter {
  type: 'route' | 'gym';
  name: string;
  encounters?: string[];
  value?: string;
  group?: string;
  boss?: string;
}

export interface RawGameData {
  [gameId: string]: GameInfo;
}

export interface RawRouteData {
  [gameId: string]: RouteEncounter[];
}

class PokemonService {
  private pokemonCache: Map<number, PokemonData> = new Map();
  private gameData: Map<string, GameData> = new Map();
  private rawGameData: RawGameData = {};
  private rawRouteData: RawRouteData = {};
  private dataLoaded: boolean = false;

  constructor() {
    this.loadGameData();
  }

  private async loadGameData() {
    try {
      // Load games data
      const fs = await import('fs');
      const path = await import('path');
      
      const gamesPath = path.join(process.cwd(), 'attached_assets', 'games_1754148251920.json');
      const routesPath = path.join(process.cwd(), 'attached_assets', 'routes_1754148251920.json');
      
      const gamesData = JSON.parse(fs.readFileSync(gamesPath, 'utf8'));
      const routesData = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
      
      this.rawGameData = gamesData;
      this.rawRouteData = routesData;
      
      this.processGameData();
      this.dataLoaded = true;
    } catch (error) {
      console.error('Failed to load game data:', error);
      this.initializeFallbackData();
    }
  }

  private processGameData() {
    // Filter out romhacks and unsupported games
    const validGames = Object.entries(this.rawGameData)
      .filter(([_, gameInfo]) => 
        gameInfo.gen !== 'romhack' && 
        gameInfo.supported && 
        this.rawRouteData[gameInfo.pid]
      );

    for (const [gameId, gameInfo] of validGames) {
      const routeData = this.rawRouteData[gameId];
      if (!routeData) continue;

      const locations: GameLocation[] = [];
      const bosses: any[] = [];
      let lastLocation: string | undefined;

      for (const route of routeData) {
        if (route.type === 'route' && route.encounters) {
          // Convert encounters to the expected format with levels and rarity
          const encounters: LocationEncounter[] = route.encounters.map((pokemon, index) => ({
            pokemon: pokemon.toLowerCase(),
            level: this.calculateEncounterLevel(route.name, index),
            rarity: this.calculateRarity(index, route.encounters!.length)
          }));

          locations.push({
            name: route.name,
            encounters
          });
          lastLocation = route.name;
        } else if (route.type === 'gym' && route.boss) {
          // Add gym leader as boss
          bosses.push({
            name: route.boss,
            type: 'gym',
            specialty: this.getGymSpecialty(route.boss),
            levelCap: this.calculateGymLevelCap(route.value),
            insertAfterLocation: lastLocation,
            team: this.generateGymTeam(route.boss, route.value)
          });
        }
      }

      this.gameData.set(gameId, {
        name: gameInfo.title,
        locations,
        bosses
      });
    }
  }

  private calculateEncounterLevel(routeName: string, index: number): number {
    // Basic level calculation based on route progression
    const routeNumber = this.extractRouteNumber(routeName);
    const baseLevel = Math.max(2, Math.floor(routeNumber / 10) * 5 + 2);
    return Math.min(50, baseLevel + (index % 3)); // Add some variety
  }

  private extractRouteNumber(routeName: string): number {
    const match = routeName.match(/(\d+)/);
    if (match) return parseInt(match[1]);
    
    // Handle special locations with estimated progression
    const specialLocations: { [key: string]: number } = {
      'starter': 1,
      'petalburg woods': 15,
      'granite cave': 25,
      'meteor falls': 35,
      'victory road': 45,
      'elite four': 50
    };
    
    const normalized = routeName.toLowerCase();
    for (const [location, level] of Object.entries(specialLocations)) {
      if (normalized.includes(location)) return level;
    }
    
    return 10; // Default
  }

  private calculateRarity(index: number, total: number): 'common' | 'uncommon' | 'rare' {
    const ratio = index / total;
    if (ratio < 0.6) return 'common';
    if (ratio < 0.85) return 'uncommon';
    return 'rare';
  }

  private getGymSpecialty(gymLeader: string): string {
    const specialties: { [key: string]: string } = {
      'roxanne': 'Rock',
      'brawly': 'Fighting',
      'wattson': 'Electric',
      'flannery': 'Fire',
      'norman': 'Normal',
      'winona': 'Flying',
      'tate & liza': 'Psychic',
      'juan': 'Water',
      'brock': 'Rock',
      'misty': 'Water',
      'lt. surge': 'Electric',
      'erika': 'Grass',
      'sabrina': 'Psychic',
      'roark': 'Rock',
      'gardenia': 'Grass',
      'fantina': 'Ghost',
      'maylene': 'Fighting',
      'wake': 'Water',
      'byron': 'Steel',
      'candice': 'Ice',
      'volkner': 'Electric',
      'cheren': 'Normal',
      'roxie': 'Poison',
      'burgh': 'Bug',
      'elesa': 'Electric',
      'clay': 'Ground',
      'skyla': 'Flying',
      'drayden': 'Dragon',
      'marlon': 'Water'
    };
    return specialties[gymLeader.toLowerCase()] || 'Normal';
  }

  private calculateGymLevelCap(gymValue?: string): number {
    if (!gymValue) return 20;
    const gymNumber = parseInt(gymValue);
    return Math.min(60, 10 + gymNumber * 5); // Progressive level caps
  }

  private generateGymTeam(gymLeader: string, gymValue?: string): any[] {
    // Generate a basic team for the gym leader
    const teamSize = gymValue ? Math.min(4, 1 + parseInt(gymValue)) : 2;
    const baseLevel = this.calculateGymLevelCap(gymValue) - 5;
    
    return Array.from({ length: teamSize }, (_, i) => ({
      pokemon: `${gymLeader.toLowerCase()}-pokemon-${i + 1}`,
      level: baseLevel + i,
      moves: ['tackle', 'leer']
    }));
  }

  private initializeFallbackData() {
    // Fallback data for when JSON files are not available
    this.gameData.set('firered', {
      name: 'Pokémon Fire Red',
      locations: [
        { name: 'Route 1', encounters: [{ pokemon: 'pidgey', level: 3, rarity: 'common' }, { pokemon: 'rattata', level: 3, rarity: 'common' }] },
        { name: 'Viridian Forest', encounters: [{ pokemon: 'caterpie', level: 4, rarity: 'common' }, { pokemon: 'weedle', level: 4, rarity: 'common' }, { pokemon: 'pikachu', level: 5, rarity: 'rare' }] }
      ],
      bosses: [
        {
          name: 'Brock',
          type: 'gym',
          specialty: 'Rock',
          levelCap: 15,
          team: [
            { pokemon: 'Geodude', level: 12, moves: ['Tackle', 'Defense Curl'] },
            { pokemon: 'Onix', level: 14, moves: ['Tackle', 'Screech', 'Bind', 'Rock Throw'] }
          ]
        }
      ]
    });
  }

  async getPokemonData(id: number): Promise<PokemonData | null> {
    if (this.pokemonCache.has(id)) {
      return this.pokemonCache.get(id)!;
    }

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      if (!response.ok) throw new Error('Pokemon not found');
      
      const data = await response.json();
      
      const pokemonData: PokemonData = {
        id: data.id,
        name: data.name,
        types: data.types.map((t: any) => t.type.name),
        sprite: data.sprites.front_default || '',
        stats: {
          hp: data.stats[0].base_stat,
          attack: data.stats[1].base_stat,
          defense: data.stats[2].base_stat,
          specialAttack: data.stats[3].base_stat,
          specialDefense: data.stats[4].base_stat,
          speed: data.stats[5].base_stat,
        },
        abilities: data.abilities.map((a: any) => a.ability.name),
        moves: data.moves.slice(0, 20).map((m: any) => m.move.name), // Limit to 20 moves
      };

      this.pokemonCache.set(id, pokemonData);
      return pokemonData;
    } catch (error) {
      console.error('Error fetching Pokemon data:', error);
      return null;
    }
  }

  async searchPokemon(query: string): Promise<PokemonData[]> {
    try {
      // For simplicity, we'll search by name using PokeAPI species endpoint
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
      if (!response.ok) return [];
      
      const data = await response.json();
      const pokemonData = await this.getPokemonData(data.id);
      return pokemonData ? [pokemonData] : [];
    } catch (error) {
      return [];
    }
  }

  getGameData(game: string): GameData | null {
    // Wait for data to load if not loaded yet
    if (!this.dataLoaded && this.gameData.size === 0) {
      return null;
    }
    return this.gameData.get(game.toLowerCase()) || null;
  }

  getAllGames(): string[] {
    return Array.from(this.gameData.keys());
  }

  getAvailableGames(): { id: string; name: string; region: string }[] {
    return Array.from(this.gameData.entries()).map(([id, data]) => ({
      id,
      name: data.name,
      region: this.getGameRegion(id)
    }));
  }

  private getGameRegion(gameId: string): string {
    const gameInfo = Object.values(this.rawGameData).find(game => game.pid === gameId);
    return gameInfo?.region || 'unknown';
  }

  getLocationsByGame(game: string): string[] {
    const gameData = this.getGameData(game);
    return gameData ? gameData.locations.map(loc => loc.name) : [];
  }

  getGameLocations(game: string): GameLocation[] {
    const gameData = this.getGameData(game);
    return gameData ? gameData.locations : [];
  }

  getLocationEncounters(game: string, location: string): LocationEncounter[] {
    const gameData = this.getGameData(game);
    if (!gameData) return [];
    
    const locationData = gameData.locations.find(loc => loc.name === location);
    return locationData ? locationData.encounters : [];
  }

  getBossesByGame(game: string): any[] {
    const gameData = this.getGameData(game);
    return gameData ? gameData.bosses : [];
  }
}

export const pokemonService = new PokemonService();
