import { create } from 'zustand';
import { persist } from 'zustand/middleware';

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
  stats?: any;
  moves?: string[];
  ability?: string;
  nature?: string;
}

interface NuzlockeRun {
  id: string;
  name: string;
  game: string;
  rules: any;
  isActive: boolean;
  badges: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface NuzlockeStore {
  currentRun: NuzlockeRun | null;
  pokemon: Pokemon[];
  darkMode: boolean;
  
  // Actions
  setCurrentRun: (run: NuzlockeRun | null) => void;
  setPokemon: (pokemon: Pokemon[]) => void;
  addPokemon: (pokemon: Pokemon) => void;
  updatePokemon: (id: string, updates: Partial<Pokemon>) => void;
  removePokemon: (id: string) => void;
  toggleDarkMode: () => void;
  
  // Computed getters
  getTeam: () => Pokemon[];
  getBoxed: () => Pokemon[];
  getGraveyard: () => Pokemon[];
  getTeamSize: () => number;
  getTotalCaught: () => number;
  getGraveyardCount: () => number;
}

export const useNuzlockeStore = create<NuzlockeStore>()(
  persist(
    (set, get) => ({
      currentRun: null,
      pokemon: [],
      darkMode: false,
      
      setCurrentRun: (run) => set({ currentRun: run }),
      setPokemon: (pokemon) => set({ pokemon }),
      addPokemon: (pokemon) => set((state) => ({ 
        pokemon: [...state.pokemon, pokemon] 
      })),
      updatePokemon: (id, updates) => set((state) => ({
        pokemon: state.pokemon.map(p => p.id === id ? { ...p, ...updates } : p)
      })),
      removePokemon: (id) => set((state) => ({
        pokemon: state.pokemon.filter(p => p.id !== id)
      })),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      
      getTeam: () => get().pokemon.filter(p => p.isOnTeam && p.status === 'alive'),
      getBoxed: () => get().pokemon.filter(p => !p.isOnTeam && p.status === 'alive'),
      getGraveyard: () => get().pokemon.filter(p => p.status === 'fainted'),
      getTeamSize: () => get().pokemon.filter(p => p.isOnTeam && p.status === 'alive').length,
      getTotalCaught: () => get().pokemon.filter(p => p.status !== 'fainted').length,
      getGraveyardCount: () => get().pokemon.filter(p => p.status === 'fainted').length,
    }),
    {
      name: 'nuzlocke-storage',
      partialize: (state) => ({
        currentRun: state.currentRun,
        pokemon: state.pokemon,
        darkMode: state.darkMode,
      }),
    }
  )
);
