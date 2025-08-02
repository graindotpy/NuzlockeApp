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

export interface GameData {
  name: string;
  locations: string[];
  bosses: {
    name: string;
    type: string;
    specialty: string;
    levelCap: number;
    team: {
      pokemon: string;
      level: number;
      moves: string[];
    }[];
  }[];
}

class PokemonService {
  private pokemonCache: Map<number, PokemonData> = new Map();
  private gameData: Map<string, GameData> = new Map();

  constructor() {
    this.initializeGameData();
  }

  private initializeGameData() {
    // Fire Red game data
    this.gameData.set('firered', {
      name: 'Pokémon Fire Red',
      locations: [
        'Pallet Town', 'Route 1', 'Viridian City', 'Route 22', 'Route 2', 'Viridian Forest',
        'Pewter City', 'Route 3', 'Mt. Moon', 'Route 4', 'Cerulean City', 'Route 24',
        'Route 25', 'Route 5', 'Route 6', 'Vermilion City', 'Route 11', 'Diglett\'s Cave',
        'Route 9', 'Route 10', 'Rock Tunnel', 'Route 8', 'Route 7', 'Celadon City',
        'Route 16', 'Route 17', 'Route 18', 'Fuchsia City', 'Safari Zone', 'Route 12',
        'Route 13', 'Route 14', 'Route 15', 'Route 19', 'Route 20', 'Seafoam Islands',
        'Cinnabar Island', 'Route 21', 'Route 23', 'Victory Road', 'Indigo Plateau'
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
        },
        {
          name: 'Misty',
          type: 'gym',
          specialty: 'Water',
          levelCap: 25,
          team: [
            { pokemon: 'Staryu', level: 18, moves: ['Tackle', 'Harden', 'Water Gun'] },
            { pokemon: 'Starmie', level: 21, moves: ['Tackle', 'Harden', 'Water Gun', 'BubbleBeam'] }
          ]
        },
        {
          name: 'Lt. Surge',
          type: 'gym',
          specialty: 'Electric',
          levelCap: 35,
          team: [
            { pokemon: 'Voltorb', level: 21, moves: ['Tackle', 'Screech', 'SonicBoom', 'Self-Destruct'] },
            { pokemon: 'Pikachu', level: 18, moves: ['Thunder Wave', 'Quick Attack', 'Double Team', 'Slam'] },
            { pokemon: 'Raichu', level: 24, moves: ['Thunder Wave', 'Quick Attack', 'Double Team', 'Thunder'] }
          ]
        },
        {
          name: 'Erika',
          type: 'gym',
          specialty: 'Grass',
          levelCap: 45,
          team: [
            { pokemon: 'Victreebel', level: 29, moves: ['Stun Spore', 'Acid', 'PoisonPowder', 'Razor Leaf'] },
            { pokemon: 'Tangela', level: 24, moves: ['Constrict', 'Bind', 'Absorb', 'PoisonPowder'] },
            { pokemon: 'Vileplume', level: 29, moves: ['Sleep Powder', 'Acid', 'PoisonPowder', 'Petal Dance'] }
          ]
        },
        {
          name: 'Sabrina',
          type: 'gym',
          specialty: 'Psychic',
          levelCap: 50,
          team: [
            { pokemon: 'Kadabra', level: 38, moves: ['Psybeam', 'Reflect', 'Future Sight', 'Calm Mind'] },
            { pokemon: 'Mr. Mime', level: 37, moves: ['Barrier', 'Psybeam', 'Baton Pass', 'Calm Mind'] },
            { pokemon: 'Venomoth', level: 38, moves: ['Psybeam', 'Gust', 'Supersonic', 'Leech Life'] },
            { pokemon: 'Alakazam', level: 43, moves: ['Psybeam', 'Recover', 'Future Sight', 'Calm Mind'] }
          ]
        }
      ]
    });

    // Add more games as needed
    this.gameData.set('leafgreen', {
      name: 'Pokémon Leaf Green',
      locations: this.gameData.get('firered')!.locations,
      bosses: this.gameData.get('firered')!.bosses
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
    return this.gameData.get(game.toLowerCase()) || null;
  }

  getAllGames(): string[] {
    return Array.from(this.gameData.keys());
  }

  getLocationsByGame(game: string): string[] {
    const gameData = this.getGameData(game);
    return gameData ? gameData.locations : [];
  }

  getBossesByGame(game: string): any[] {
    const gameData = this.getGameData(game);
    return gameData ? gameData.bosses : [];
  }
}

export const pokemonService = new PokemonService();
