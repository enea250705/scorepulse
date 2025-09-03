import { useQuery } from '@tanstack/react-query';
import { getDataAdapter } from '../adapters/DataAdapter';
import type { StandingRow } from '../types/domain';

export function useStandings(leagueId: string) {
  return useQuery<StandingRow[]>({
    queryKey: ['standings', leagueId],
    queryFn: () => getDataAdapter().getStandings(leagueId),
    enabled: !!leagueId,
    staleTime: 30 * 60 * 1000, // 30 minutes - standings don't change frequently
  });
}