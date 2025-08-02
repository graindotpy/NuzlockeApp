import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { formatPokemonName, getPokemonSpriteUrl, getTypeColor } from "@/lib/pokemon-data";
import { Zap } from "lucide-react";

interface EncounterState {
  [location: string]: {
    pokemon: string;
    nickname: string;
    status: string;
    nature: string;
  };
}

export default function Encounters() {
  const [encounterStates, setEncounterStates] = useState<EncounterState>({});
  const { currentRun } = useNuzlockeStore();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: gameStructure = [], isLoading } = useQuery<any[]>({
    queryKey: ['/api/games', currentRun?.game, 'structure'],
    enabled: !!currentRun?.game,
  });

  const { data: existingEncounters = [] } = useQuery({
    queryKey: ['/api/runs', currentRun?.id, 'encounters'],
    enabled: !!currentRun?.id,
  });

  const createEncounterMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('POST', '/api/encounters', data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/runs', currentRun?.id, 'encounters'] });
      toast({
        title: "Encounter Saved",
        description: "Your encounter has been recorded!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save encounter. Please try again.",
        variant: "destructive",
      });
    },
  });

  const { data: locationEncounters } = useQuery({
    queryKey: ['/api/games', currentRun?.game, 'locations', 'encounters'],
    queryFn: async () => {
      if (!currentRun?.game) return {};
      
      const encounters: { [location: string]: any[] } = {};
      for (const item of (gameStructure as any[])) {
        if (item.type === 'location') {
          const response = await fetch(`/api/games/${currentRun.game}/locations/${encodeURIComponent(item.data.name)}/encounters`);
          if (response.ok) {
            encounters[item.data.name] = await response.json();
          }
        }
      }
      return encounters;
    },
    enabled: !!currentRun?.game && gameStructure.length > 0,
  });

  const updateEncounterState = (location: string, field: string, value: string) => {
    setEncounterStates(prev => ({
      ...prev,
      [location]: {
        ...prev[location],
        [field]: value
      }
    }));
  };

  const saveEncounter = async (location: string) => {
    const state = encounterStates[location];
    if (!state?.pokemon || !currentRun) return;

    // Find the Pokemon data
    const locationPokemon = locationEncounters?.[location] || [];
    const selectedPokemon = locationPokemon.find((p: any) => p.pokemon === state.pokemon);
    
    if (!selectedPokemon) return;

    // Get Pokemon ID from PokeAPI
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${selectedPokemon.pokemon}`);
      const pokemonData = await response.json();
      
      // Find Pokemon ID from name
      let pokemonId;
      try {
        pokemonId = pokemonData.id;
      } catch {
        // Fallback: try to find by name in PokeAPI
        const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${selectedPokemon.pokemon}`);
        const speciesData = await speciesResponse.json();
        pokemonId = speciesData.id;
      }
      
      await createEncounterMutation.mutateAsync({
        runId: currentRun.id,
        location,
        pokemonId: pokemonId,
        species: selectedPokemon.pokemon,
        level: selectedPokemon.level,
        status: state.status || 'caught'
      });

      // Reset the form for this location
      setEncounterStates(prev => ({
        ...prev,
        [location]: { pokemon: '', nickname: '', status: 'caught', nature: '' }
      }));
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch Pokemon data.",
        variant: "destructive",
      });
    }
  };

  // Helper function to get Pokemon sprite URL for boss teams
  const getBossSprite = (pokemonName: string): string => {
    try {
      // Try to get sprite from PokeAPI format
      const cleanName = pokemonName.toLowerCase().replace(/[^a-z]/g, '');
      // For boss sprites, use direct URL instead of the helper function
      return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${cleanName}.png`;
    } catch {
      // Fallback sprite
      return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png`;
    }
  };

  if (!currentRun) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              No Active Run
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create a Nuzlocke run to start tracking encounters
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Encounter Tracker</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your encounters and battles throughout your {currentRun.game} journey
          </p>
        </div>

        {/* Game Structure */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pokemon-blue mx-auto mb-4"></div>
            <p className="text-gray-500 dark:text-gray-400">Loading encounter data...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {(gameStructure as any[]).map((item: any, index: number) => {
              if (item.type === 'location') {
                const location = item.data;
                const encounters = locationEncounters?.[location.name] || [];
                const currentState = encounterStates[location.name] || {
                  pokemon: '',
                  nickname: '',
                  status: 'caught',
                  nature: ''
                };
                
                return (
                  <Card key={`location-${index}`} className="bg-gray-50 dark:bg-gray-900/50">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          <div className="w-24 text-sm font-medium text-gray-700 dark:text-gray-300">
                            {location.name}
                          </div>
                          
                          <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-3">
                            {/* Pokemon Selection */}
                            <Select 
                              value={currentState.pokemon} 
                              onValueChange={(value) => updateEncounterState(location.name, 'pokemon', value)}
                            >
                              <SelectTrigger className="bg-white dark:bg-gray-800">
                                <SelectValue placeholder="Find encounter" />
                              </SelectTrigger>
                              <SelectContent>
                                {encounters.map((encounter: any) => (
                                  <SelectItem key={encounter.pokemon} value={encounter.pokemon}>
                                    <div className="flex items-center space-x-2">
                                      <span className="capitalize">{formatPokemonName(encounter.pokemon)}</span>
                                      <span className="text-xs text-gray-500">Lv.{encounter.level}</span>
                                      <Badge 
                                        variant="outline" 
                                        className={
                                          encounter.rarity === 'rare' ? 'border-yellow-400 text-yellow-600' :
                                          encounter.rarity === 'uncommon' ? 'border-blue-400 text-blue-600' :
                                          'border-gray-400 text-gray-600'
                                        }
                                      >
                                        {encounter.rarity}
                                      </Badge>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            
                            {/* Nickname */}
                            <Input 
                              placeholder="Nickname"
                              value={currentState.nickname}
                              onChange={(e) => updateEncounterState(location.name, 'nickname', e.target.value)}
                              className="bg-white dark:bg-gray-800"
                            />
                            
                            {/* Status */}
                            <Select 
                              value={currentState.status} 
                              onValueChange={(value) => updateEncounterState(location.name, 'status', value)}
                            >
                              <SelectTrigger className="bg-white dark:bg-gray-800">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="caught">Caught</SelectItem>
                                <SelectItem value="fainted">Fainted</SelectItem>
                                <SelectItem value="fled">Fled</SelectItem>
                              </SelectContent>
                            </Select>
                            
                            {/* Nature */}
                            <Select 
                              value={currentState.nature} 
                              onValueChange={(value) => updateEncounterState(location.name, 'nature', value)}
                            >
                              <SelectTrigger className="bg-white dark:bg-gray-800">
                                <SelectValue placeholder="Nature" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="hardy">Hardy</SelectItem>
                                <SelectItem value="adamant">Adamant</SelectItem>
                                <SelectItem value="modest">Modest</SelectItem>
                                <SelectItem value="jolly">Jolly</SelectItem>
                                <SelectItem value="timid">Timid</SelectItem>
                                <SelectItem value="bold">Bold</SelectItem>
                                <SelectItem value="impish">Impish</SelectItem>
                                <SelectItem value="calm">Calm</SelectItem>
                                <SelectItem value="careful">Careful</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          <Button 
                            onClick={() => saveEncounter(location.name)}
                            disabled={!currentState.pokemon || createEncounterMutation.isPending}
                            size="sm"
                            className="bg-pokemon-blue hover:bg-blue-600"
                          >
                            {createEncounterMutation.isPending ? 'Saving...' : 'Save'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              } else if (item.type === 'boss') {
                const boss = item.data;
                return (
                  <Card key={`boss-${index}`} className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-800">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                              {boss.name[0]}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{boss.name}</h3>
                              <div className="flex items-center space-x-2">
                                <Badge className={`${getTypeColor(boss.specialty.toLowerCase())} text-white`}>
                                  {boss.specialty}
                                </Badge>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {boss.type === 'gym' ? 'Gym Leader' : boss.type === 'rival' ? 'Rival' : 'Boss'}
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            {boss.team.slice(0, 3).map((pokemon: any, idx: number) => (
                              <div key={idx} className="text-center">
                                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 font-bold">
                                  {pokemon.pokemon[0].toUpperCase()}
                                </div>
                                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                  Lv.{pokemon.level}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="text-sm text-gray-600 dark:text-gray-400">Level cap</div>
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">{boss.levelCap}</div>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="border-red-300 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20"
                          >
                            <Zap className="h-4 w-4 mr-1" />
                            VS
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              }
              return null;
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}