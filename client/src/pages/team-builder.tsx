import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PokemonCard } from "@/components/ui/pokemon-card";
import { TeamSlot } from "@/components/ui/team-slot";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { analyzeTeamCoverage } from "@/lib/type-effectiveness";
import { formatPokemonName, getTypeColor } from "@/lib/pokemon-data";
import { Users, Search, Zap, Shield, Sword } from "lucide-react";

export default function TeamBuilder() {
  const [searchTerm, setSearchTerm] = useState("");
  const { currentRun, getTeam, getBoxed, updatePokemon } = useNuzlockeStore();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const team = getTeam();
  const boxedPokemon = getBoxed();
  

  const updatePokemonMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: any }) => {
      const response = await apiRequest('PATCH', `/api/pokemon/${id}`, updates);
      return response.json();
    },
    onSuccess: (data) => {
      updatePokemon(data.id, data);
      queryClient.invalidateQueries({ queryKey: ['/api/runs', currentRun?.id, 'pokemon'] });
      toast({
        title: "Team Updated",
        description: "Your team has been updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update team. Please try again.",
        variant: "destructive",
      });
    },
  });

  const addToTeam = (pokemon: any) => {
    if (team.length >= 6) {
      toast({
        title: "Team Full",
        description: "You can only have 6 Pokémon on your team.",
        variant: "destructive",
      });
      return;
    }

    updatePokemonMutation.mutate({
      id: pokemon.id,
      updates: { isOnTeam: true },
    });
  };

  const removeFromTeam = (pokemon: any) => {
    updatePokemonMutation.mutate({
      id: pokemon.id,
      updates: { isOnTeam: false },
    });
  };

  const filteredBoxed = boxedPokemon.filter(pokemon =>
    pokemon.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (pokemon.nickname && pokemon.nickname.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const teamCoverage = team.length > 0 ? analyzeTeamCoverage(team) : null;

  if (!currentRun) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              No Active Run
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create a Nuzlocke run to start building your team
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Team Builder</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your active team and get AI-powered optimization suggestions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Team Slots */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Current Team ({team.length}/6)</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Array.from({ length: 6 }).map((_, index) => {
                    const pokemon = team[index];
                    return (
                      <TeamSlot
                        key={index}
                        pokemon={pokemon}
                        onPokemonClick={removeFromTeam}
                        slotNumber={index + 1}
                      />
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Box Pokemon */}
            <Card>
              <CardHeader>
                <CardTitle>Available Pokémon</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search Pokémon..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent>
                {filteredBoxed.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">
                      {boxedPokemon.length === 0 
                        ? "No Pokémon in your box yet. Go catch some!"
                        : "No Pokémon match your search."
                      }
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {filteredBoxed.map((pokemon) => (
                      <PokemonCard
                        key={pokemon.id}
                        pokemon={pokemon}
                        onClick={() => addToTeam(pokemon)}
                        showLocation
                        className="cursor-pointer hover:ring-2 hover:ring-pokemon-blue"
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Analysis Sidebar */}
          <div className="space-y-6">
            {/* Team Coverage */}
            {teamCoverage && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Type Coverage</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">
                      Weaknesses
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {teamCoverage.weaknesses.slice(0, 6).map((type) => (
                        <Badge 
                          key={type} 
                          className={`${getTypeColor(type)} text-white text-xs`}
                        >
                          {formatPokemonName(type)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-green-600 dark:text-green-400 mb-2">
                      Resistances
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {teamCoverage.resistances.slice(0, 6).map((type) => (
                        <Badge 
                          key={type} 
                          className={`${getTypeColor(type)} text-white text-xs`}
                        >
                          {formatPokemonName(type)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {teamCoverage.immunities.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                        Immunities
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {teamCoverage.immunities.map((type) => (
                          <Badge 
                            key={type} 
                            className={`${getTypeColor(type)} text-white text-xs`}
                          >
                            {formatPokemonName(type)}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}


            {/* Team Stats */}
            {team.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Sword className="h-5 w-5" />
                    <span>Team Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Average Level</span>
                    <span className="text-sm font-medium">
                      {Math.round(team.reduce((sum: number, p: any) => sum + p.level, 0) / team.length)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Unique Types</span>
                    <span className="text-sm font-medium">
                      {new Set(team.flatMap((p: any) => p.types)).size}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Highest Level</span>
                    <span className="text-sm font-medium">
                      {Math.max(...team.map((p: any) => p.level))}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Lowest Level</span>
                    <span className="text-sm font-medium">
                      {Math.min(...team.map((p: any) => p.level))}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
