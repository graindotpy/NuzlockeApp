import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PokemonCard } from "@/components/ui/pokemon-card";
import { BossBattleModal } from "@/components/ui/boss-battle-modal";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { Users, Plus, Medal, Cross, Edit, ExternalLink, Sword } from "lucide-react";
import { Link } from "wouter";
import { formatPokemonName } from "@/lib/pokemon-data";

export default function Dashboard() {
  const { currentRun, getTeam, getTotalCaught, getGraveyardCount } = useNuzlockeStore();
  const [selectedBoss, setSelectedBoss] = useState<any>(null);
  const team = getTeam();

  const { data: recentEncounters } = useQuery({
    queryKey: ['/api/runs', currentRun?.id, 'encounters'],
    enabled: !!currentRun?.id,
  });

  const { data: upcomingBosses } = useQuery({
    queryKey: ['/api/runs', currentRun?.id, 'bosses'],
    enabled: !!currentRun?.id,
  });


  if (!currentRun) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to Nuzlocke Tracker
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Create your first Nuzlocke run to get started
            </p>
            <Link href="/new">
              <Button className="bg-pokemon-red text-white hover:bg-red-600">
                <Plus className="h-4 w-4 mr-2" />
                Create New Run
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const recentEncountersData = Array.isArray(recentEncounters) ? recentEncounters.slice(0, 3) : [];
  const upcomingBossesData = Array.isArray(upcomingBosses) ? upcomingBosses.filter((boss: any) => !boss.isDefeated).slice(0, 2) : [];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your Pokémon encounters and prepare for battles with AI assistance
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-pokemon-blue hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Team Members</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{team.length}</p>
                </div>
                <div className="p-3 bg-pokemon-blue bg-opacity-10 rounded-full">
                  <Users className="h-6 w-6 text-pokemon-blue" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-grass hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Caught Pokémon</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{getTotalCaught()}</p>
                </div>
                <div className="p-3 bg-grass bg-opacity-10 rounded-full">
                  <Plus className="h-6 w-6 text-grass" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-electric hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Badges Earned</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{currentRun.badges}</p>
                </div>
                <div className="p-3 bg-electric bg-opacity-10 rounded-full">
                  <Medal className="h-6 w-6 text-electric" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-pokemon-red hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">In Graveyard</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{getGraveyardCount()}</p>
                </div>
                <div className="p-3 bg-pokemon-red bg-opacity-10 rounded-full">
                  <Cross className="h-6 w-6 text-pokemon-red" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Team Section */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-bold">Current Team</CardTitle>
              <Link href="/team">
                <Button className="bg-pokemon-blue text-white hover:bg-blue-600">
                  <Edit className="h-4 w-4 mr-2" />
                  Manage Team
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {team.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500 dark:text-gray-400 mb-4">No team members yet</p>
                <Link href="/team">
                  <Button variant="outline">Add Team Members</Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {team.map((pokemon: any) => (
                  <PokemonCard
                    key={pokemon.id}
                    pokemon={pokemon}
                    onClick={() => {/* TODO: Show pokemon details */}}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Encounters and Boss Battles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recent Encounters */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Encounters</CardTitle>
                <Link href="/encounters">
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {recentEncountersData.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">No encounters yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentEncountersData.map((encounter: any) => (
                    <div
                      key={encounter.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-pokemon-blue rounded-lg flex items-center justify-center text-white font-bold">
                          {encounter.species?.[0]?.toUpperCase() || '?'}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {encounter.species ? formatPokemonName(encounter.species) : 'Unknown'}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{encounter.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge 
                          className={
                            encounter.status === 'caught' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : encounter.status === 'fainted'
                              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                          }
                        >
                          {encounter.status}
                        </Badge>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {new Date(encounter.encounteredAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Boss Battles */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Upcoming Boss Battles</CardTitle>
                <Sword className="h-5 w-5 text-pokemon-red" />
              </div>
            </CardHeader>
            <CardContent>
              {upcomingBossesData.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">No upcoming bosses</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingBossesData.map((boss: any) => (
                    <div
                      key={boss.id}
                      className="bg-gradient-to-r from-pokemon-red to-pokemon-blue p-4 rounded-lg text-white hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => setSelectedBoss(boss)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                            <span className="text-lg font-bold">{boss.name[0]}</span>
                          </div>
                          <div>
                            <h3 className="font-bold">{boss.name}</h3>
                            <p className="text-sm opacity-90">{boss.type} • {boss.specialty} Type Specialist</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-white bg-opacity-20 text-white">
                            {boss.specialty}
                          </Badge>
                          <p className="text-xs opacity-75 mt-1">Level Cap: {boss.levelCap}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="text-sm opacity-90">AI Recommendation Ready</div>
                        <ExternalLink className="h-4 w-4" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

      </div>

      {selectedBoss && (
        <BossBattleModal
          open={!!selectedBoss}
          onClose={() => setSelectedBoss(null)}
          boss={selectedBoss}
        />
      )}
    </Layout>
  );
}
