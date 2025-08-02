import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layout } from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EncounterModal } from "@/components/ui/encounter-modal";
import { useNuzlockeStore } from "@/hooks/use-nuzlocke-store";
import { formatPokemonName, getPokemonSpriteUrl } from "@/lib/pokemon-data";
import { Plus, Search, MapPin, Calendar, Filter } from "lucide-react";

export default function Encounters() {
  const [showEncounterModal, setShowEncounterModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  
  const { currentRun } = useNuzlockeStore();

  const { data: encounters = [], isLoading } = useQuery({
    queryKey: ['/api/runs', currentRun?.id, 'encounters'],
    enabled: !!currentRun?.id,
  });

  const { data: locations = [] } = useQuery({
    queryKey: ['/api/games', currentRun?.game, 'locations'],
    enabled: !!currentRun?.game,
  });

  const filteredEncounters = Array.isArray(encounters) ? encounters.filter((encounter: any) => {
    const matchesSearch = !searchTerm || 
      encounter.species?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      encounter.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLocation = locationFilter === "all" || encounter.location === locationFilter;
    const matchesStatus = statusFilter === "all" || encounter.status === statusFilter;
    
    return matchesSearch && matchesLocation && matchesStatus;
  }) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'caught': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'fainted': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'fled': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Encounter Log</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track all your Pokémon encounters across different locations
            </p>
          </div>
          <Button 
            onClick={() => setShowEncounterModal(true)}
            className="bg-pokemon-blue text-white hover:bg-blue-600"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Encounter
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search encounters..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Locations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {Array.isArray(locations) && locations.map((location: string) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="caught">Caught</SelectItem>
                  <SelectItem value="fainted">Fainted</SelectItem>
                  <SelectItem value="fled">Fled</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Filter className="h-4 w-4 mr-2" />
                {filteredEncounters.length} encounters
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Encounters Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pokemon-blue mx-auto mb-4"></div>
            <p className="text-gray-500 dark:text-gray-400">Loading encounters...</p>
          </div>
        ) : filteredEncounters.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <MapPin className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {!Array.isArray(encounters) || encounters.length === 0 ? "No Encounters Yet" : "No Matching Encounters"}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  {!Array.isArray(encounters) || encounters.length === 0 
                    ? "Start your adventure by adding your first encounter!"
                    : "Try adjusting your search filters to find encounters."
                  }
                </p>
                {(!Array.isArray(encounters) || encounters.length === 0) && (
                  <Button 
                    onClick={() => setShowEncounterModal(true)}
                    className="bg-pokemon-blue text-white hover:bg-blue-600"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Encounter
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEncounters.map((encounter: any) => (
              <Card key={encounter.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {encounter.pokemonId ? (
                        <img
                          src={getPokemonSpriteUrl(encounter.pokemonId)}
                          alt={encounter.species}
                          className="w-16 h-16 pixelated"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-pokemon-blue rounded-lg flex items-center justify-center text-white font-bold text-xl">
                          {encounter.species?.[0]?.toUpperCase() || '?'}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                            {encounter.species ? formatPokemonName(encounter.species) : 'Unknown'}
                          </h3>
                          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span className="truncate">{encounter.location}</span>
                          </div>
                          {encounter.level && (
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                              Level {encounter.level}
                            </p>
                          )}
                        </div>
                        
                        <Badge className={getStatusColor(encounter.status)}>
                          {encounter.status}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-3">
                        <Calendar className="h-3 w-3 mr-1" />
                        <span>
                          {new Date(encounter.encounteredAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <EncounterModal 
          open={showEncounterModal} 
          onClose={() => setShowEncounterModal(false)} 
        />
      </div>
    </Layout>
  );
}
