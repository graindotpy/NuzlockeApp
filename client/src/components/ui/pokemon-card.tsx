import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getTypeColor, formatPokemonName, getPokemonSpriteUrl } from "@/lib/pokemon-data";

interface Pokemon {
  id: string;
  pokemonId: number;
  nickname?: string;
  species: string;
  level: number;
  location: string;
  status: 'alive' | 'fainted' | 'boxed';
  isOnTeam: boolean;
  types: string[];
  sprite?: string;
}

interface PokemonCardProps {
  pokemon: Pokemon;
  onClick?: () => void;
  showLocation?: boolean;
  className?: string;
}

export function PokemonCard({ pokemon, onClick, showLocation = false, className = "" }: PokemonCardProps) {
  const spriteUrl = pokemon.sprite || getPokemonSpriteUrl(pokemon.pokemonId);
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'alive': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'fainted': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'boxed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <Card 
      className={`hover:shadow-lg transition-all transform hover:scale-105 cursor-pointer ${className}`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="text-center">
          <img 
            src={spriteUrl} 
            alt={pokemon.species}
            className="w-16 h-16 mx-auto mb-2 pixelated"
            onError={(e) => {
              (e.target as HTMLImageElement).src = getPokemonSpriteUrl(pokemon.pokemonId);
            }}
          />
          
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-1">
            {pokemon.nickname || formatPokemonName(pokemon.species)}
          </h3>
          
          {pokemon.nickname && (
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              {formatPokemonName(pokemon.species)}
            </p>
          )}
          
          <div className="flex justify-center space-x-1 mb-2">
            {pokemon.types.map((type) => (
              <Badge
                key={type}
                className={`${getTypeColor(type)} text-white text-xs px-2 py-1`}
              >
                {formatPokemonName(type)}
              </Badge>
            ))}
          </div>
          
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-500 dark:text-gray-400">
              Lv. {pokemon.level}
            </span>
            <Badge className={getStatusColor(pokemon.status)}>
              {pokemon.status}
            </Badge>
          </div>
          
          {showLocation && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
              {pokemon.location}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
