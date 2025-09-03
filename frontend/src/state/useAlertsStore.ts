import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';
import type { PlayerAlertRule, TeamAlertRule } from '../data/types/domain';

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

interface AlertsState {
  // Global alert settings
  globalAlerts: {
    goals: boolean;
    redCards: boolean;
    kickoff: boolean;
    fullTime: boolean;
    varDecisions: boolean;
  };
  
  // Player-specific rules
  playerRules: Record<string, PlayerAlertRule>;
  
  // Team-specific rules
  teamRules: Record<string, TeamAlertRule>;
  
  // Actions
  updateGlobalAlerts: (alerts: Partial<AlertsState['globalAlerts']>) => void;
  
  // Player rule actions
  setPlayerRule: (rule: PlayerAlertRule) => void;
  removePlayerRule: (playerId: string) => void;
  updatePlayerRule: (playerId: string, updates: Partial<Omit<PlayerAlertRule, 'playerId'>>) => void;
  
  // Team rule actions
  setTeamRule: (rule: TeamAlertRule) => void;
  removeTeamRule: (teamId: string) => void;
  updateTeamRule: (teamId: string, updates: Partial<Omit<TeamAlertRule, 'teamId'>>) => void;
  
  // Getters
  getPlayerRule: (playerId: string) => PlayerAlertRule | undefined;
  getTeamRule: (teamId: string) => TeamAlertRule | undefined;
  getAllPlayerRules: () => PlayerAlertRule[];
  getAllTeamRules: () => TeamAlertRule[];
  
  // Utility
  clearAllRules: () => void;
  getRulesSummary: () => string;
}

export const useAlertsStore = create<AlertsState>()(
  persist(
    (set, get) => ({
      globalAlerts: {
        goals: true,
        redCards: true,
        kickoff: false,
        fullTime: false,
        varDecisions: true,
      },
      
      playerRules: {},
      teamRules: {},
      
      updateGlobalAlerts: (alerts) => {
        set((state) => ({
          globalAlerts: { ...state.globalAlerts, ...alerts },
        }));
      },
      
      setPlayerRule: (rule) => {
        set((state) => ({
          playerRules: { ...state.playerRules, [rule.playerId]: rule },
        }));
      },
      
      removePlayerRule: (playerId) => {
        set((state) => {
          const { [playerId]: removed, ...rest } = state.playerRules;
          return { playerRules: rest };
        });
      },
      
      updatePlayerRule: (playerId, updates) => {
        set((state) => {
          const existingRule = state.playerRules[playerId];
          if (!existingRule) return state;
          
          return {
            playerRules: {
              ...state.playerRules,
              [playerId]: { ...existingRule, ...updates },
            },
          };
        });
      },
      
      setTeamRule: (rule) => {
        set((state) => ({
          teamRules: { ...state.teamRules, [rule.teamId]: rule },
        }));
      },
      
      removeTeamRule: (teamId) => {
        set((state) => {
          const { [teamId]: removed, ...rest } = state.teamRules;
          return { teamRules: rest };
        });
      },
      
      updateTeamRule: (teamId, updates) => {
        set((state) => {
          const existingRule = state.teamRules[teamId];
          if (!existingRule) return state;
          
          return {
            teamRules: {
              ...state.teamRules,
              [teamId]: { ...existingRule, ...updates },
            },
          };
        });
      },
      
      getPlayerRule: (playerId) => get().playerRules[playerId],
      getTeamRule: (teamId) => get().teamRules[teamId],
      getAllPlayerRules: () => Object.values(get().playerRules),
      getAllTeamRules: () => Object.values(get().teamRules),
      
      clearAllRules: () => set({ playerRules: {}, teamRules: {} }),
      
      getRulesSummary: () => {
        const { playerRules, teamRules, globalAlerts } = get();
        const playerCount = Object.keys(playerRules).length;
        const teamCount = Object.keys(teamRules).length;
        const globalCount = Object.values(globalAlerts).filter(Boolean).length;
        
        return `${globalCount} global alerts, ${playerCount} player rules, ${teamCount} team rules`;
      },
    }),
    {
      name: 'alerts-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);