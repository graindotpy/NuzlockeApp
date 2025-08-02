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

class PokemonService {
  private pokemonCache: Map<number, PokemonData> = new Map();
  private gameData: Map<string, GameData> = new Map();

  constructor() {
    this.initializeGameData();
  }

  private initializeGameData() {
    // Black 2 game data
    this.gameData.set('black2', {
      name: 'Pokémon Black 2',
      locations: [
        {
          name: 'Route 19',
          encounters: [
            { pokemon: 'patrat', level: 2, rarity: 'common' },
            { pokemon: 'purrloin', level: 2, rarity: 'common' }
          ]
        },
        {
          name: 'Floccesy Ranch', 
          encounters: [
            { pokemon: 'psyduck', level: 5, rarity: 'common' },
            { pokemon: 'mareep', level: 5, rarity: 'uncommon' },
            { pokemon: 'azurill', level: 5, rarity: 'rare' }
          ]
        },
        {
          name: 'Route 20',
          encounters: [
            { pokemon: 'sunkern', level: 5, rarity: 'common' },
            { pokemon: 'pidove', level: 5, rarity: 'common' }
          ]
        },
        {
          name: 'Virbank Complex',
          encounters: [
            { pokemon: 'koffing', level: 10, rarity: 'common' },
            { pokemon: 'magnemite', level: 10, rarity: 'uncommon' },
            { pokemon: 'growlithe', level: 10, rarity: 'rare' }
          ]
        },
        {
          name: 'Route 6',
          encounters: [
            { pokemon: 'shelmet', level: 15, rarity: 'common' },
            { pokemon: 'karrablast', level: 15, rarity: 'common' },
            { pokemon: 'deerling', level: 15, rarity: 'uncommon' }
          ]
        },
        {
          name: 'Mistralton Cave',
          encounters: [
            { pokemon: 'boldore', level: 22, rarity: 'common' },
            { pokemon: 'woobat', level: 22, rarity: 'common' },
            { pokemon: 'aron', level: 22, rarity: 'uncommon' },
            { pokemon: 'lairon', level: 25, rarity: 'rare' }
          ]
        },
        {
          name: 'Chargestone Cave',
          encounters: [
            { pokemon: 'joltik', level: 24, rarity: 'common' },
            { pokemon: 'ferroseed', level: 24, rarity: 'common' },
            { pokemon: 'klink', level: 24, rarity: 'uncommon' }
          ]
        },
        {
          name: 'Route 7',
          encounters: [
            { pokemon: 'cubchoo', level: 32, rarity: 'common' },
            { pokemon: 'snover', level: 32, rarity: 'uncommon' }
          ]
        },
        {
          name: 'Celestial Tower',
          encounters: [
            { pokemon: 'golbat', level: 34, rarity: 'common' },
            { pokemon: 'haunter', level: 34, rarity: 'uncommon' },
            { pokemon: 'misdreavus', level: 34, rarity: 'rare' }
          ]
        },
        {
          name: 'Reversal Mountain',
          encounters: [
            { pokemon: 'skarmory', level: 35, rarity: 'common' },
            { pokemon: 'numel', level: 35, rarity: 'uncommon' },
            { pokemon: 'spoink', level: 35, rarity: 'rare' }
          ]
        },
        {
          name: 'Strange House',
          encounters: [
            { pokemon: 'haunter', level: 36, rarity: 'common' },
            { pokemon: 'golbat', level: 36, rarity: 'common' },
            { pokemon: 'misdreavus', level: 36, rarity: 'uncommon' }
          ]
        },
        {
          name: 'Undella Town',
          encounters: [
            { pokemon: 'frillish', level: 35, rarity: 'common' },
            { pokemon: 'jellicent', level: 40, rarity: 'rare' }
          ]
        },
        {
          name: 'Undella Bay',
          encounters: [
            { pokemon: 'mantyke', level: 35, rarity: 'uncommon' },
            { pokemon: 'remoraid', level: 35, rarity: 'common' },
            { pokemon: 'octillery', level: 40, rarity: 'rare' }
          ]
        },
        {
          name: 'Route 13',
          encounters: [
            { pokemon: 'tangela', level: 45, rarity: 'common' },
            { pokemon: 'pelipper', level: 45, rarity: 'uncommon' }
          ]
        }
      ],
      bosses: [
        {
          name: 'Cheren',
          type: 'gym',
          specialty: 'Normal',
          levelCap: 15,
          insertAfterLocation: 'Floccesy Ranch',
          team: [
            { pokemon: 'Patrat', level: 11, moves: ['Tackle', 'Leer', 'Bite'] },
            { pokemon: 'Lillipup', level: 13, moves: ['Tackle', 'Leer', 'Bite', 'Retaliate'] }
          ]
        },
        {
          name: 'Roxie',
          type: 'gym',
          specialty: 'Poison',
          levelCap: 20,
          insertAfterLocation: 'Virbank Complex',
          team: [
            { pokemon: 'Koffing', level: 16, moves: ['Assurance', 'Clear Smog', 'Poison Gas', 'Tackle'] },
            { pokemon: 'Whirlipede', level: 18, moves: ['Venoshock', 'Poison Tail', 'Screech', 'Rollout'] }
          ]
        },
        {
          name: 'Burgh',
          type: 'gym',
          specialty: 'Bug',
          levelCap: 25,
          insertAfterLocation: 'Route 6',
          team: [
            { pokemon: 'Swadloon', level: 22, moves: ['Protect', 'Bug Bite', 'Razor Leaf', 'Struggle Bug'] },
            { pokemon: 'Dwebble', level: 22, moves: ['Smack Down', 'Bug Bite', 'Rock Polish', 'Struggle Bug'] },
            { pokemon: 'Leavanny', level: 24, moves: ['Razor Leaf', 'Bug Bite', 'Protect', 'Struggle Bug'] }
          ]
        },
        {
          name: 'Skyla',
          type: 'gym',
          specialty: 'Flying',
          levelCap: 39,
          insertAfterLocation: 'Mistralton Cave',
          team: [
            { pokemon: 'Swoobat', level: 37, moves: ['Acrobatics', 'Psychic', 'Energy Ball', 'U-turn'] },
            { pokemon: 'Skarmory', level: 37, moves: ['Steel Wing', 'Air Slash', 'Spikes', 'Metal Sound'] },
            { pokemon: 'Swanna', level: 39, moves: ['Air Slash', 'BubbleBeam', 'Roost', 'Hurricane'] }
          ]
        },
        {
          name: 'Hugh',
          type: 'rival',
          specialty: 'Mixed',
          levelCap: 45,
          insertAfterLocation: 'Undella Town',
          team: [
            { pokemon: 'Unfezant', level: 43, moves: ['Air Slash', 'Quick Attack', 'Facade', 'U-turn'] },
            { pokemon: 'Bouffalant', level: 43, moves: ['Head Charge', 'Wild Charge', 'Stone Edge', 'Earthquake'] },
            { pokemon: 'Simisage', level: 45, moves: ['Seed Bomb', 'Crunch', 'Acrobatics', 'Rock Slide'] }
          ]
        }
      ]
    });

    // White 2 game data (same locations as Black 2)
    this.gameData.set('white2', {
      name: 'Pokémon White 2',
      locations: this.gameData.get('black2')!.locations,
      bosses: this.gameData.get('black2')!.bosses
    });

    // Fire Red game data
    this.gameData.set('firered', {
      name: 'Pokémon Fire Red',
      locations: [
        { name: 'Route 1', encounters: [{ pokemon: 'pidgey', level: 3, rarity: 'common' }, { pokemon: 'rattata', level: 3, rarity: 'common' }] },
        { name: 'Viridian Forest', encounters: [{ pokemon: 'caterpie', level: 4, rarity: 'common' }, { pokemon: 'weedle', level: 4, rarity: 'common' }, { pokemon: 'pikachu', level: 5, rarity: 'rare' }] },
        { name: 'Route 3', encounters: [{ pokemon: 'pidgey', level: 6, rarity: 'common' }, { pokemon: 'spearow', level: 6, rarity: 'common' }] },
        { name: 'Mt. Moon', encounters: [{ pokemon: 'zubat', level: 8, rarity: 'common' }, { pokemon: 'geodude', level: 8, rarity: 'common' }, { pokemon: 'clefairy', level: 8, rarity: 'rare' }] }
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

    // Leaf Green game data (same as Fire Red)
    this.gameData.set('leafgreen', {
      name: 'Pokémon Leaf Green',
      locations: this.gameData.get('firered')!.locations,
      bosses: this.gameData.get('firered')!.bosses
    });

    // Diamond game data
    this.gameData.set('diamond', {
      name: 'Pokémon Diamond',
      locations: [
        { name: 'Route 201', encounters: [{ pokemon: 'starly', level: 3, rarity: 'common' }, { pokemon: 'bidoof', level: 3, rarity: 'common' }] },
        { name: 'Route 202', encounters: [{ pokemon: 'starly', level: 4, rarity: 'common' }, { pokemon: 'bidoof', level: 4, rarity: 'common' }] },
        { name: 'Route 203', encounters: [{ pokemon: 'zubat', level: 5, rarity: 'common' }, { pokemon: 'abra', level: 5, rarity: 'uncommon' }] },
        { name: 'Eterna Forest', encounters: [{ pokemon: 'budew', level: 10, rarity: 'common' }, { pokemon: 'buneary', level: 10, rarity: 'uncommon' }] }
      ],
      bosses: [
        {
          name: 'Roark',
          type: 'gym',
          specialty: 'Rock',
          levelCap: 15,
          team: [
            { pokemon: 'Geodude', level: 12, moves: ['Tackle', 'Defense Curl', 'Rock Throw'] },
            { pokemon: 'Onix', level: 12, moves: ['Tackle', 'Screech', 'Rock Throw'] },
            { pokemon: 'Cranidos', level: 14, moves: ['Headbutt', 'Leer', 'Focus Energy'] }
          ]
        },
        {
          name: 'Gardenia',
          type: 'gym',
          specialty: 'Grass',
          levelCap: 25,
          team: [
            { pokemon: 'Cherrim', level: 19, moves: ['Tackle', 'Leech Seed', 'Safeguard'] },
            { pokemon: 'Turtwig', level: 19, moves: ['Razor Leaf', 'Reflect', 'Safeguard'] },
            { pokemon: 'Roserade', level: 22, moves: ['Magical Leaf', 'Grass Knot', 'Poison Sting'] }
          ]
        }
      ]
    });

    // Pearl game data (same locations as Diamond)
    this.gameData.set('pearl', {
      name: 'Pokémon Pearl',
      locations: this.gameData.get('diamond')!.locations,
      bosses: this.gameData.get('diamond')!.bosses
    });

    // Platinum game data
    this.gameData.set('platinum', {
      name: 'Pokémon Platinum',
      locations: [
        { name: 'Route 201', encounters: [{ pokemon: 'starly', level: 3, rarity: 'common' }, { pokemon: 'bidoof', level: 3, rarity: 'common' }] },
        { name: 'Route 202', encounters: [{ pokemon: 'starly', level: 4, rarity: 'common' }, { pokemon: 'bidoof', level: 4, rarity: 'common' }] },
        { name: 'Route 203', encounters: [{ pokemon: 'zubat', level: 5, rarity: 'common' }, { pokemon: 'abra', level: 5, rarity: 'uncommon' }] },
        { name: 'Eterna Forest', encounters: [{ pokemon: 'budew', level: 10, rarity: 'common' }, { pokemon: 'buneary', level: 10, rarity: 'uncommon' }] }
      ],
      bosses: this.gameData.get('diamond')!.bosses
    });

    // HeartGold game data
    this.gameData.set('heartgold', {
      name: 'Pokémon HeartGold',
      locations: [
        { name: 'Route 29', encounters: [{ pokemon: 'pidgey', level: 3, rarity: 'common' }, { pokemon: 'sentret', level: 3, rarity: 'common' }] },
        { name: 'Route 30', encounters: [{ pokemon: 'ledyba', level: 4, rarity: 'common' }, { pokemon: 'caterpie', level: 4, rarity: 'common' }] },
        { name: 'Route 31', encounters: [{ pokemon: 'bellsprout', level: 5, rarity: 'common' }, { pokemon: 'gastly', level: 5, rarity: 'uncommon' }] },
        { name: 'Sprout Tower', encounters: [{ pokemon: 'rattata', level: 6, rarity: 'common' }, { pokemon: 'gastly', level: 6, rarity: 'uncommon' }] }
      ],
      bosses: [
        {
          name: 'Falkner',
          type: 'gym',
          specialty: 'Flying',
          levelCap: 15,
          team: [
            { pokemon: 'Pidgey', level: 7, moves: ['Tackle', 'Sand Attack'] },
            { pokemon: 'Pidgeotto', level: 9, moves: ['Tackle', 'Sand Attack', 'Gust', 'Roost'] }
          ]
        },
        {
          name: 'Bugsy',
          type: 'gym',
          specialty: 'Bug',
          levelCap: 20,
          team: [
            { pokemon: 'Scyther', level: 17, moves: ['Quick Attack', 'Leer', 'Focus Energy', 'Pursuit'] },
            { pokemon: 'Kakuna', level: 15, moves: ['Harden', 'Poison Sting', 'String Shot'] },
            { pokemon: 'Beedrill', level: 15, moves: ['Fury Attack', 'Rage', 'Pursuit', 'Focus Energy'] }
          ]
        }
      ]
    });

    // SoulSilver game data (same locations as HeartGold)
    this.gameData.set('soulsilver', {
      name: 'Pokémon SoulSilver',
      locations: this.gameData.get('heartgold')!.locations,
      bosses: this.gameData.get('heartgold')!.bosses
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
