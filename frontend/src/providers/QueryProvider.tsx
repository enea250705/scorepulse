import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createAsyncStoragePersister } from '@tanstack/react-query-persist-client';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

// Create persister for offline support
const asyncStoragePersister = createAsyncStoragePersister({
  storage: {
    getItem: (key: string) => {
      const value = storage.getString(key);
      return Promise.resolve(value || null);
    },
    setItem: (key: string, value: string) => {
      storage.set(key, value);
      return Promise.resolve();
    },
    removeItem: (key: string) => {
      storage.delete(key);
      return Promise.resolve();
    },
  },
});

// Create query client with optimized settings for live sports data
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 1000, // 5 seconds for live data
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      refetchInterval: (data, query) => {
        // Auto-refresh live matches every 10 seconds
        if (query.queryKey[0] === 'liveMatches') {
          return 10 * 1000;
        }
        // Auto-refresh match details every 15 seconds if match is live
        if (query.queryKey[0] === 'match' && data?.match?.status === 'live') {
          return 15 * 1000;
        }
        return false; // No auto-refresh for other queries
      },
    },
    mutations: {
      retry: 2,
    },
  },
});

interface QueryProviderProps {
  children: React.ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister: asyncStoragePersister,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        buster: '1.0.0', // Increase to invalidate cache
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}