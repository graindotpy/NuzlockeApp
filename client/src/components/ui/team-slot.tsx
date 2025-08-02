import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { PokemonCard } from "./pokemon-card";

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

interface TeamSlotProps {
  pokemon?: Pokemon;
  onAddPokemon?: () => void;
  onPokemonClick?: (pokemon: Pokemon) => void;
  slotNumber: number;
}

export function TeamSlot({ pokemon, onAddPokemon, onPokemonClick, slotNumber }: TeamSlotProps) {
  if (pokemon) {
    return (
      <PokemonCard
        pokemon={pokemon}
        onClick={() => onPokemonClick?.(pokemon)}
        className="h-full"
      />
    );
  }

  return (
    <Card className="h-full border-2 border-dashed border-gray-300 dark:border-gray-600">
      <CardContent className="p-4 h-full flex flex-col items-center justify-center">
        <Button
          variant="ghost"
          onClick={onAddPokemon}
          className="h-full w-full flex flex-col items-center justify-center space-y-2 text-gray-500 dark:text-gray-400 hover:text-pokemon-blue"
        >
          <Plus className="h-8 w-8" />
          <span className="text-sm">Slot {slotNumber}</span>
          <span className="text-xs">Add Pokémon</span>
        </Button>
      </CardContent>
    </Card>
  );
}
