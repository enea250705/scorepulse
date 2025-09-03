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

type Theme = 'dark' | 'light' | 'system';
type Language = 'en' | 'it' | 'es' | 'fr' | 'de';

interface SettingsState {
  // Appearance
  theme: Theme;
  
  // Localization
  language: Language;
  
  // Notifications
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  
  // Data & Performance
  autoRefreshEnabled: boolean;
  refreshInterval: number; // seconds
  dataUsageOptimized: boolean;
  
  // Display preferences
  showSeconds: boolean;
  show24HourTime: boolean;
  compactMode: boolean;
  
  // Privacy
  analyticsEnabled: boolean;
  crashReportingEnabled: boolean;
  
  // Actions
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setVibrationEnabled: (enabled: boolean) => void;
  setAutoRefreshEnabled: (enabled: boolean) => void;
  setRefreshInterval: (interval: number) => void;
  setDataUsageOptimized: (optimized: boolean) => void;
  setShowSeconds: (show: boolean) => void;
  setShow24HourTime: (show: boolean) => void;
  setCompactMode: (compact: boolean) => void;
  setAnalyticsEnabled: (enabled: boolean) => void;
  setCrashReportingEnabled: (enabled: boolean) => void;
  
  // Utility
  resetToDefaults: () => void;
}

const defaultSettings = {
  theme: 'dark' as Theme,
  language: 'en' as Language,
  notificationsEnabled: true,
  soundEnabled: true,
  vibrationEnabled: true,
  autoRefreshEnabled: true,
  refreshInterval: 10,
  dataUsageOptimized: false,
  showSeconds: true,
  show24HourTime: false,
  compactMode: false,
  analyticsEnabled: true,
  crashReportingEnabled: true,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,
      
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setVibrationEnabled: (vibrationEnabled) => set({ vibrationEnabled }),
      setAutoRefreshEnabled: (autoRefreshEnabled) => set({ autoRefreshEnabled }),
      setRefreshInterval: (refreshInterval) => set({ refreshInterval }),
      setDataUsageOptimized: (dataUsageOptimized) => set({ dataUsageOptimized }),
      setShowSeconds: (showSeconds) => set({ showSeconds }),
      setShow24HourTime: (show24HourTime) => set({ show24HourTime }),
      setCompactMode: (compactMode) => set({ compactMode }),
      setAnalyticsEnabled: (analyticsEnabled) => set({ analyticsEnabled }),
      setCrashReportingEnabled: (crashReportingEnabled) => set({ crashReportingEnabled }),
      
      resetToDefaults: () => set(defaultSettings),
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);