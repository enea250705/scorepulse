import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

const zustandStorage = {
  setItem: (name: string, value: string) => {
    return storage.set(name, value);
  },
  getItem: (name: string) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  removeItem: (name: string) => {
    return storage.delete(name);
  },
};

interface FavoritesState {
  teams: Set<string>;
  players: Set<string>;
  matches: Set<string>;
  
  // Actions
  toggleTeam: (teamId: string) => void;
  togglePlayer: (playerId: string) => void;
  toggleMatch: (matchId: string) => void;
  
  // Getters
  isTeamFavorite: (teamId: string) => boolean;
  isPlayerFavorite: (playerId: string) => boolean;
  isMatchFavorite: (matchId: string) => boolean;
  
  // Bulk operations
  clearAll: () => void;
  getFavoriteTeams: () => string[];
  getFavoritePlayers: () => string[];
  getFavoriteMatches: () => string[];
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      teams: new Set<string>(),
      players: new Set<string>(),
      matches: new Set<string>(),
      
      toggleTeam: (teamId: string) => {
        set((state) => {
          const newTeams = new Set(state.teams);
          if (newTeams.has(teamId)) {
            newTeams.delete(teamId);
          } else {
            newTeams.add(teamId);
          }
          return { teams: newTeams };
        });
      },
      
      togglePlayer: (playerId: string) => {
        set((state) => {
          const newPlayers = new Set(state.players);
          if (newPlayers.has(playerId)) {
            newPlayers.delete(playerId);
          } else {
            newPlayers.add(playerId);
          }
          return { players: newPlayers };
        });
      },
      
      toggleMatch: (matchId: string) => {
        set((state) => {
          const newMatches = new Set(state.matches);
          if (newMatches.has(matchId)) {
            newMatches.delete(matchId);
          } else {
            newMatches.add(matchId);
          }
          return { matches: newMatches };
        });
      },
      
      isTeamFavorite: (teamId: string) => get().teams.has(teamId),
      isPlayerFavorite: (playerId: string) => get().players.has(playerId),
      isMatchFavorite: (matchId: string) => get().matches.has(matchId),
      
      clearAll: () => set({ teams: new Set(), players: new Set(), matches: new Set() }),
      
      getFavoriteTeams: () => Array.from(get().teams),
      getFavoritePlayers: () => Array.from(get().players),
      getFavoriteMatches: () => Array.from(get().matches),
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => zustandStorage),
      // Handle Set serialization
      partialize: (state) => ({
        teams: Array.from(state.teams),
        players: Array.from(state.players),
        matches: Array.from(state.matches),
      }),
      merge: (persistedState: any, currentState) => ({
        ...currentState,
        teams: new Set(persistedState?.teams || []),
        players: new Set(persistedState?.players || []),
        matches: new Set(persistedState?.matches || []),
      }),
    }
  )
);