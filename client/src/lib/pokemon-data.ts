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
  { id: 'firered', name: 'Pokémon Fire Red' },
  { id: 'leafgreen', name: 'Pokémon Leaf Green' },
  { id: 'ruby', name: 'Pokémon Ruby' },
  { id: 'sapphire', name: 'Pokémon Sapphire' },
  { id: 'emerald', name: 'Pokémon Emerald' },
  { id: 'diamond', name: 'Pokémon Diamond' },
  { id: 'pearl', name: 'Pokémon Pearl' },
  { id: 'platinum', name: 'Pokémon Platinum' },
  { id: 'heartgold', name: 'Pokémon HeartGold' },
  { id: 'soulsilver', name: 'Pokémon SoulSilver' },
  { id: 'black', name: 'Pokémon Black' },
  { id: 'white', name: 'Pokémon White' },
  { id: 'black2', name: 'Pokémon Black 2' },
  { id: 'white2', name: 'Pokémon White 2' },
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
