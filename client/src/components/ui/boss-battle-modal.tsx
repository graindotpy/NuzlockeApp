import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { getTypeColor, formatPokemonName } from "@/lib/pokemon-data";
import { analyzeTeamCoverage } from "@/lib/type-effectiveness";

interface BossBattleModalProps {
  open: boolean;
  onClose: () => void;
  boss: any;
}

export function BossBattleModal({ open, onClose, boss }: BossBattleModalProps) {
  const { getTeam } = useNuzlockeStore();
  const team = getTeam();
  

  const teamCoverage = team.length > 0 ? analyzeTeamCoverage(team) : null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <span>Battle Preparation: {boss?.name}</span>
            <Badge className={`${getTypeColor(boss?.specialty?.toLowerCase() || '')} text-white`}>
              {boss?.specialty}
            </Badge>
          </DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="team">Team Analysis</TabsTrigger>
            <TabsTrigger value="matchups">Type Matchups</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-4">
            <div className="bg-gradient-to-r from-pokemon-red to-pokemon-blue p-4 rounded-lg text-white">
              <h3 className="text-xl font-bold">{boss?.name}</h3>
              <p className="opacity-90">{boss?.type} • {boss?.specialty} Type Specialist</p>
              <p className="text-sm opacity-75">Level Cap: {boss?.levelCap}</p>
            </div>
            
            {boss?.team && (
              <div>
                <h4 className="font-semibold mb-3">Boss Team</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {boss.team.map((pokemon: any, index: number) => (
                    <div key={index} className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                      <h5 className="font-medium">{formatPokemonName(pokemon.pokemon)}</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Level {pokemon.level}</p>
                      {pokemon.moves && (
                        <div className="mt-2">
                          <p className="text-xs font-medium">Moves:</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {pokemon.moves.slice(0, 4).map((move: string, moveIndex: number) => (
                              <Badge key={moveIndex} variant="outline" className="text-xs">
                                {formatPokemonName(move)}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="team" className="space-y-4">
            <div>
              <h4 className="font-semibold mb-3">Your Current Team</h4>
              {team.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400">No team members selected.</p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {team.map((pokemon) => (
                    <div key={pokemon.id} className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                      <h5 className="font-medium">{pokemon.nickname || formatPokemonName(pokemon.species)}</h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Level {pokemon.level}</p>
                      <div className="flex space-x-1 mt-2">
                        {pokemon.types.map((type) => (
                          <Badge key={type} className={`${getTypeColor(type)} text-white text-xs`}>
                            {formatPokemonName(type)}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {teamCoverage && (
              <div className="space-y-3">
                <h4 className="font-semibold">Team Coverage Analysis</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                    <h5 className="font-medium text-red-800 dark:text-red-200 mb-2">Weaknesses</h5>
                    <div className="flex flex-wrap gap-1">
                      {teamCoverage.weaknesses.slice(0, 5).map((type) => (
                        <Badge key={type} className={`${getTypeColor(type)} text-white text-xs`}>
                          {formatPokemonName(type)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                    <h5 className="font-medium text-green-800 dark:text-green-200 mb-2">Resistances</h5>
                    <div className="flex flex-wrap gap-1">
                      {teamCoverage.resistances.slice(0, 5).map((type) => (
                        <Badge key={type} className={`${getTypeColor(type)} text-white text-xs`}>
                          {formatPokemonName(type)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                    <h5 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Immunities</h5>
                    <div className="flex flex-wrap gap-1">
                      {teamCoverage.immunities.map((type) => (
                        <Badge key={type} className={`${getTypeColor(type)} text-white text-xs`}>
                          {formatPokemonName(type)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
          
          
          <TabsContent value="matchups" className="space-y-4">
            {teamCoverage ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">Team Resistances</h4>
                  <div className="flex flex-wrap gap-1">
                    {teamCoverage.resistances.slice(0, 6).map((type: string) => (
                      <Badge key={type} className={`${getTypeColor(type)} text-white text-xs`}>
                        {formatPokemonName(type)}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800 dark:text-red-200 mb-3">Team Weaknesses</h4>
                  <div className="flex flex-wrap gap-1">
                    {teamCoverage.weaknesses.slice(0, 6).map((type: string) => (
                      <Badge key={type} className={`${getTypeColor(type)} text-white text-xs`}>
                        {formatPokemonName(type)}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Team Immunities</h4>
                  <div className="flex flex-wrap gap-1">
                    {teamCoverage.immunities.map((type: string) => (
                      <Badge key={type} className={`${getTypeColor(type)} text-white text-xs`}>
                        {formatPokemonName(type)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Select team members to see type coverage analysis.</p>
            )}
          </TabsContent>
        </Tabs>
        
        <div className="flex justify-end space-x-2 pt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button className="bg-pokemon-blue hover:bg-blue-600">
            Mark as Defeated
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
