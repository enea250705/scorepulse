import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { getDataAdapter } from '../adapters/DataAdapter';
import type { SearchResults } from '../types/domain';

export function useSearch(query: string, enabled: boolean = true) {
  const debouncedQuery = useDebouncedValue(query, 300);
  
  return useQuery<SearchResults>({
    queryKey: ['search', debouncedQuery],
    queryFn: () => getDataAdapter().search(debouncedQuery),
    enabled: enabled && debouncedQuery.length >= 2,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

// Simple debounce hook for search
function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState(value);

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Fix React import
import React from 'react';