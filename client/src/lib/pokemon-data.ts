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

export const pokemonGames = [
  // Generation I
  { id: 'red', name: 'Red' },
  { id: 'blue', name: 'Blue' },
  { id: 'yel', name: 'Yellow' },
  
  // Generation II
  { id: 'gold', name: 'Gold' },
  { id: 'silv', name: 'Silver' },
  { id: 'crys', name: 'Crystal' },
  
  // Generation III
  { id: 'ruby', name: 'Ruby' },
  { id: 'saph', name: 'Sapphire' },
  { id: 'em', name: 'Emerald' },
  { id: 'fr', name: 'Fire Red' },
  { id: 'lg', name: 'Leaf Green' },
  
  // Generation IV
  { id: 'd', name: 'Diamond' },
  { id: 'p', name: 'Pearl' },
  { id: 'pt', name: 'Platinum' },
  { id: 'hg', name: 'Heart Gold' },
  { id: 'ss', name: 'Soul Silver' },
  
  // Generation V
  { id: 'bl', name: 'Black' },
  { id: 'wh', name: 'White' },
  { id: 'bl2', name: 'Black 2' },
  { id: 'wh2', name: 'White 2' },
  
  // Generation VI
  { id: 'x', name: 'X' },
  { id: 'y', name: 'Y' },
  { id: 'or', name: 'Omega Ruby' },
  { id: 'as', name: 'Alpha Sapphire' },
  
  // Generation VII
  { id: 'sun', name: 'Sun' },
  { id: 'moon', name: 'Moon' },
  { id: 'usun', name: 'Ultra Sun' },
  { id: 'umoon', name: 'Ultra Moon' },
  
  // Generation VIII
  { id: 'sw', name: 'Sword' },
  { id: 'sh', name: 'Shield' },
  { id: 'bd', name: 'Brilliant Diamond' },
  { id: 'sp', name: 'Shining Pearl' },
  
  // Generation IX
  { id: 'sc', name: 'Scarlet' },
  { id: 'vi', name: 'Violet' },
];

export const nuzlockeRules = [
  {
    id: 'catch-first',
    name: 'Catch only the first Pokémon encountered in each area',
    default: true,
  },
  {
    id: 'nickname-all',
    name: 'Nickname all captured Pokémon',
    default: true,
  },
  {
    id: 'release-fainted',
    name: 'Release fainted Pokémon (or permanently box them)',
    default: true,
  },
  {
    id: 'level-caps',
    name: 'Level caps based on next gym leader\'s highest level',
    default: false,
  },
  {
    id: 'no-items-battle',
    name: 'No items in battle',
    default: false,
  },
  {
    id: 'set-mode',
    name: 'Battle style must be set to "Set"',
    default: false,
  },
  {
    id: 'dupes-clause',
    name: 'Dupes clause (skip if same evolutionary line already caught)',
    default: false,
  },
  {
    id: 'shiny-clause',
    name: 'Shiny clause (catch shiny Pokémon regardless of rules)',
    default: false,
  },
];

export function getPokemonSpriteUrl(pokemonId: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
}

export function formatPokemonName(name: string): string {
  return name.charAt(0).toUpperCase() + name.slice(1).replace('-', ' ');
}

export function getTypeColor(type: string): string {
  const typeColors: Record<string, string> = {
    normal: 'bg-gray-400',
    fire: 'bg-red-500',
    water: 'bg-blue-500',
    electric: 'bg-yellow-500',
    grass: 'bg-green-500',
    ice: 'bg-blue-200',
    fighting: 'bg-red-800',
    poison: 'bg-purple-500',
    ground: 'bg-yellow-600',
    flying: 'bg-blue-300',
    psychic: 'bg-pink-500',
    bug: 'bg-green-400',
    rock: 'bg-yellow-800',
    ghost: 'bg-purple-700',
    dragon: 'bg-indigo-700',
    dark: 'bg-gray-800',
    steel: 'bg-gray-500',
    fairy: 'bg-pink-300',
  };
  
  return typeColors[type.toLowerCase()] || 'bg-gray-400';
}
