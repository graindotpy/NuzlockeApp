import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface EncounterModalProps {
  open: boolean;
  onClose: () => void;
}

export function EncounterModal({ open, onClose }: EncounterModalProps) {
  const [pokemonSearch, setPokemonSearch] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState<any>(null);
  const [nickname, setNickname] = useState("");
  const [level, setLevel] = useState(5);
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("caught");
  
  const { currentRun, addPokemon } = useNuzlockeStore();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: searchResults, isLoading: isSearching } = useQuery({
    queryKey: ['/api/pokemon-search', pokemonSearch],
    enabled: pokemonSearch.length > 2,
  });

  const { data: locations } = useQuery({
    queryKey: ['/api/games', currentRun?.game, 'locations'],
    enabled: !!currentRun?.game,
  });

  const createPokemonMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('POST', '/api/pokemon', data);
      return response.json();
    },
    onSuccess: (data) => {
      addPokemon(data);
      queryClient.invalidateQueries({ queryKey: ['/api/runs', currentRun?.id, 'pokemon'] });
      toast({
        title: "Pokémon Added",
        description: `${data.nickname || data.species} has been added to your collection!`,
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add Pokémon. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedPokemon || !currentRun) return;

    createPokemonMutation.mutate({
      runId: currentRun.id,
      pokemonId: selectedPokemon.id,
      nickname: nickname || undefined,
      level,
      location,
      status: status === 'caught' ? 'alive' : status,
      isOnTeam: false,
    });
  };

  const resetForm = () => {
    setPokemonSearch("");
    setSelectedPokemon(null);
    setNickname("");
    setLevel(5);
    setLocation("");
    setStatus("caught");
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      if (!open) {
        resetForm();
        onClose();
      }
    }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Encounter</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Pokemon Search */}
          <div>
            <Label htmlFor="pokemon-search">Search Pokémon</Label>
            <Input
              id="pokemon-search"
              value={pokemonSearch}
              onChange={(e) => setPokemonSearch(e.target.value)}
              placeholder="Enter Pokémon name..."
              className="mt-1"
            />
            
            {isSearching && <p className="text-sm text-gray-500 mt-1">Searching...</p>}
            
            {Array.isArray(searchResults) && searchResults.length > 0 && (
              <div className="mt-2 border border-gray-200 rounded-md max-h-32 overflow-y-auto">
                {searchResults.map((pokemon: any) => (
                  <button
                    key={pokemon.id}
                    type="button"
                    onClick={() => {
                      setSelectedPokemon(pokemon);
                      setPokemonSearch(pokemon.name);
                    }}
                    className="w-full text-left p-2 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center space-x-2"
                  >
                    <img src={pokemon.sprite} alt={pokemon.name} className="w-8 h-8" />
                    <span className="capitalize">{pokemon.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Location */}
          <div>
            <Label htmlFor="location">Location</Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {Array.isArray(locations) && locations.map((loc: string) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Nickname */}
          <div>
            <Label htmlFor="nickname">Nickname (optional)</Label>
            <Input
              id="nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Enter nickname..."
              className="mt-1"
            />
          </div>

          {/* Level */}
          <div>
            <Label htmlFor="level">Level</Label>
            <Input
              id="level"
              type="number"
              min="1"
              max="100"
              value={level}
              onChange={(e) => setLevel(parseInt(e.target.value))}
              className="mt-1"
            />
          </div>

          {/* Status */}
          <div>
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="caught">Caught</SelectItem>
                <SelectItem value="fainted">Fainted</SelectItem>
                <SelectItem value="fled">Fled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={!selectedPokemon || createPokemonMutation.isPending}
              className="bg-pokemon-blue hover:bg-blue-600"
            >
              {createPokemonMutation.isPending ? "Adding..." : "Add Encounter"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
