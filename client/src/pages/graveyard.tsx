import { useState } from "react";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { formatPokemonName, getPokemonSpriteUrl } from "@/lib/pokemon-data";
import { Cross, Search, MapPin, Calendar, Heart } from "lucide-react";

export default function Graveyard() {
  const [searchTerm, setSearchTerm] = useState("");
  const { currentRun, getGraveyard } = useNuzlockeStore();
  
  const fallenPokemon = getGraveyard();
  
  const filteredFallen = fallenPokemon.filter((pokemon: any) =>
    pokemon.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (pokemon.nickname && pokemon.nickname.toLowerCase().includes(searchTerm.toLowerCase())) ||
    pokemon.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!currentRun) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              No Active Run
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create a Nuzlocke run to honor your fallen companions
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
          <div className="flex items-center space-x-3 mb-4">
            <Cross className="h-8 w-8 text-gray-500" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Memorial Garden</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Honoring the brave Pokémon who gave their lives in battle
          </p>
        </div>

        {/* Memorial Stats */}
        <Card className="mb-8 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-gray-700 dark:text-gray-300 mb-1">
                  {fallenPokemon.length}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Fallen Heroes</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-700 dark:text-gray-300 mb-1">
                  {fallenPokemon.length > 0 
                    ? Math.round(fallenPokemon.reduce((sum: number, p: any) => sum + p.level, 0) / fallenPokemon.length)
                    : 0
                  }
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Average Level</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-700 dark:text-gray-300 mb-1">
                  {fallenPokemon.length > 0 ? Math.max(...fallenPokemon.map((p: any) => p.level)) : 0}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Highest Level Lost</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        {fallenPokemon.length > 0 && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search fallen Pokémon..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              {searchTerm && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Showing {filteredFallen.length} of {fallenPokemon.length} fallen Pokémon
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Memorial Cards */}
        {fallenPokemon.length === 0 ? (
          <Card>
            <CardContent className="py-16">
              <div className="text-center">
                <Heart className="h-16 w-16 mx-auto text-green-500 mb-6" />
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                  No Fallen Heroes Yet
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
                  Your team is still strong and united!
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  May this garden remain empty throughout your journey.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : filteredFallen.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <Search className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  No Matching Pokémon
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Try adjusting your search to find fallen teammates.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFallen.map((pokemon: any) => (
              <Card 
                key={pokemon.id} 
                className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all"
              >
                <CardContent className="p-6">
                  <div className="text-center">
                    {/* Memorial Cross */}
                    <div className="relative mb-4">
                      <img
                        src={getPokemonSpriteUrl(pokemon.pokemonId)}
                        alt={pokemon.species}
                        className="w-20 h-20 mx-auto grayscale opacity-75"
                      />
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-600 dark:bg-gray-400 rounded-full flex items-center justify-center">
                        <Cross className="h-4 w-4 text-white dark:text-gray-800" />
                      </div>
                    </div>

                    {/* Pokemon Info */}
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-1">
                        {pokemon.nickname || formatPokemonName(pokemon.species)}
                      </h3>
                      {pokemon.nickname && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          ({formatPokemonName(pokemon.species)})
                        </p>
                      )}
                      
                      <div className="flex justify-center space-x-1 mb-3">
                        {pokemon.types.map((type: any) => (
                          <Badge
                            key={type}
                            variant="outline"
                            className="text-xs border-gray-400 text-gray-600 dark:text-gray-400"
                          >
                            {formatPokemonName(type)}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Memorial Details */}
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center justify-center space-x-2">
                        <span className="font-medium">Level {pokemon.level}</span>
                      </div>
                      
                      <div className="flex items-center justify-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span className="text-xs">Found at {pokemon.location}</span>
                      </div>
                      
                      {pokemon.caughtAt && (
                        <div className="flex items-center justify-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span className="text-xs">
                            {new Date(pokemon.caughtAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Memorial Message */}
                    <div className="mt-4 pt-4 border-t border-gray-300 dark:border-gray-600">
                      <p className="text-xs italic text-gray-500 dark:text-gray-400">
                        "A brave companion who fought valiantly until the end"
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Memorial Quote */}
        {fallenPokemon.length > 0 && (
          <Card className="mt-8 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20">
            <CardContent className="p-8 text-center">
              <blockquote className="text-lg italic text-gray-700 dark:text-gray-300 mb-4">
                "The bond between a trainer and their Pokémon transcends victory and defeat. 
                Though they may fall in battle, their courage and friendship live on forever in our hearts."
              </blockquote>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                — In memory of all fallen companions
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
