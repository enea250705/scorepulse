import { useQuery } from '@tanstack/react-query';
import { getDataAdapter } from '../adapters/DataAdapter';
import type { Match, Sport } from '../types/domain';
import { format } from 'date-fns';

export function useFixtures(date: Date = new Date(), sport?: Sport) {
  const dateISO = format(date, 'yyyy-MM-dd');
  
  return useQuery<Match[]>({
    queryKey: ['fixtures', dateISO, sport],
    queryFn: () => getDataAdapter().getFixtures(dateISO, sport),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useFixturesRange(startDate: Date, endDate: Date, sport?: Sport) {
  const queries = [];
  const current = new Date(startDate);
  
  while (current <= endDate) {
    queries.push({
      date: new Date(current),
      dateISO: format(current, 'yyyy-MM-dd'),
    });
    current.setDate(current.getDate() + 1);
  }
  
  return queries.map(({ date, dateISO }) => ({
    date,
    dateISO,
    query: useQuery<Match[]>({
      queryKey: ['fixtures', dateISO, sport],
      queryFn: () => getDataAdapter().getFixtures(dateISO, sport),
      staleTime: 5 * 60 * 1000,
    }),
  }));
}