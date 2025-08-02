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
    // Black 2 game data
    this.gameData.set('black2', {
      name: 'Pokémon Black 2',
      locations: [
        'Aspertia City', 'Route 19', 'Floccesy Town', 'Route 20', 'Floccesy Ranch',
        'Virbank City', 'Virbank Complex', 'Route 21', 'Route 22', 'Route 23',
        'Castelia City', 'Castelia Sewers', 'Route 4', 'Desert Resort', 'Relic Castle',
        'Route 5', 'Route 16', 'Lostlorn Forest', 'Nimbasa City', 'Route 6',
        'Chargestone Cave', 'Mistralton City', 'Route 7', 'Route 13', 'Lacunosa Town',
        'Route 12', 'Village Bridge', 'Route 11', 'Route 9', 'Opelucid City',
        'Route 8', 'Icirrus City', 'Dragonspiral Tower', 'Route 3', 'Striaton City',
        'Nacrene City', 'Pinwheel Forest', 'Route 2', 'Route 1', 'Accumula Town',
        'Route 17', 'Route 18', 'P2 Laboratory', 'Route 14', 'Undella Town',
        'Route 15', 'Marvelous Bridge', 'Route 10', 'Victory Road', 'Pokemon League',
        'Giant Chasm', 'Humilau City', 'Seaside Cave', 'Plasma Frigate', 'Route 24',
        'Reversal Mountain', 'Strange House', 'Nature Preserve'
      ],
      bosses: [
        {
          name: 'Cheren',
          type: 'gym',
          specialty: 'Normal',
          levelCap: 15,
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
          team: [
            { pokemon: 'Swadloon', level: 22, moves: ['Protect', 'Bug Bite', 'Razor Leaf', 'Struggle Bug'] },
            { pokemon: 'Dwebble', level: 22, moves: ['Smack Down', 'Bug Bite', 'Rock Polish', 'Struggle Bug'] },
            { pokemon: 'Leavanny', level: 24, moves: ['Razor Leaf', 'Bug Bite', 'Protect', 'Struggle Bug'] }
          ]
        },
        {
          name: 'Elesa',
          type: 'gym',
          specialty: 'Electric',
          levelCap: 30,
          team: [
            { pokemon: 'Emolga', level: 25, moves: ['Quick Attack', 'Spark', 'Pursuit', 'Double Team'] },
            { pokemon: 'Flaaffy', level: 25, moves: ['Thunder Wave', 'Charge Beam', 'Take Down', 'Confuse Ray'] },
            { pokemon: 'Zebstrika', level: 27, moves: ['Quick Attack', 'Spark', 'Flame Charge', 'Pursuit'] }
          ]
        },
        {
          name: 'Clay',
          type: 'gym',
          specialty: 'Ground',
          levelCap: 35,
          team: [
            { pokemon: 'Krokorok', level: 29, moves: ['Torment', 'Dig', 'Crunch', 'Embargo'] },
            { pokemon: 'Sandslash', level: 29, moves: ['Crush Claw', 'Dig', 'Rock Slide', 'Slash'] },
            { pokemon: 'Excadrill', level: 31, moves: ['Hone Claws', 'Dig', 'Rock Slide', 'Slash'] }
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
        'Twinleaf Town', 'Route 201', 'Lake Verity', 'Sandgem Town', 'Route 202',
        'Jubilife City', 'Route 203', 'Oreburgh Gate', 'Oreburgh City', 'Route 207',
        'Route 204', 'Ravaged Path', 'Floaroma Town', 'Route 205', 'Eterna Forest',
        'Eterna City', 'Route 206', 'Route 207', 'Mt. Coronet', 'Route 208',
        'Hearthome City', 'Route 209', 'Solaceon Town', 'Route 210', 'Route 215',
        'Veilstone City', 'Route 214', 'Valor Lakefront', 'Route 213', 'Pastoria City',
        'Great Marsh', 'Route 212', 'Route 211', 'Celestic Town', 'Route 216',
        'Route 217', 'Acuity Lakefront', 'Snowpoint City', 'Route 218', 'Canalave City',
        'Iron Island', 'Route 219', 'Route 220', 'Route 221', 'Pal Park',
        'Route 222', 'Sunyshore City', 'Route 223', 'Victory Road', 'Pokemon League',
        'Fight Area', 'Survival Area', 'Resort Area'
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
        'Twinleaf Town', 'Route 201', 'Lake Verity', 'Sandgem Town', 'Route 202',
        'Jubilife City', 'Route 203', 'Oreburgh Gate', 'Oreburgh City', 'Route 207',
        'Route 204', 'Ravaged Path', 'Floaroma Town', 'Route 205', 'Eterna Forest',
        'Eterna City', 'Route 206', 'Route 207', 'Mt. Coronet', 'Route 208',
        'Hearthome City', 'Route 209', 'Solaceon Town', 'Route 210', 'Route 215',
        'Veilstone City', 'Route 214', 'Valor Lakefront', 'Route 213', 'Pastoria City',
        'Great Marsh', 'Route 212', 'Route 211', 'Celestic Town', 'Route 216',
        'Route 217', 'Acuity Lakefront', 'Snowpoint City', 'Route 218', 'Canalave City',
        'Iron Island', 'Route 219', 'Route 220', 'Route 221', 'Pal Park',
        'Route 222', 'Sunyshore City', 'Route 223', 'Victory Road', 'Pokemon League',
        'Stark Mountain', 'Battle Zone', 'Fight Area', 'Survival Area', 'Resort Area',
        'Distortion World'
      ],
      bosses: this.gameData.get('diamond')!.bosses
    });

    // HeartGold game data
    this.gameData.set('heartgold', {
      name: 'Pokémon HeartGold',
      locations: [
        'New Bark Town', 'Route 29', 'Cherrygrove City', 'Route 30', 'Route 31',
        'Violet City', 'Sprout Tower', 'Route 32', 'Ruins of Alph', 'Union Cave',
        'Route 33', 'Azalea Town', 'Slowpoke Well', 'Ilex Forest', 'Route 34',
        'Goldenrod City', 'Route 35', 'National Park', 'Route 36', 'Route 37',
        'Ecruteak City', 'Tin Tower', 'Route 38', 'Route 39', 'Olivine City',
        'Route 40', 'Route 41', 'Cianwood City', 'Route 42', 'Mt. Silver',
        'Route 43', 'Lake of Rage', 'Route 44', 'Ice Path', 'Blackthorn City',
        'Route 45', 'Route 46', 'Route 26', 'Route 27', 'Tohjo Falls',
        'Route 28', 'Victory Road', 'Indigo Plateau', 'Kanto Region',
        'Pallet Town', 'Route 1', 'Viridian City', 'Route 22', 'Route 2',
        'Viridian Forest', 'Pewter City', 'Route 3', 'Mt. Moon', 'Route 4',
        'Cerulean City', 'Route 24', 'Route 25'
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
    return gameData ? gameData.locations : [];
  }

  getBossesByGame(game: string): any[] {
    const gameData = this.getGameData(game);
    return gameData ? gameData.bosses : [];
  }
}

export const pokemonService = new PokemonService();
