import { useQuery } from '@tanstack/react-query';
import { getDataAdapter } from '../adapters/DataAdapter';
import type { Team, Player, League } from '../types/domain';

export function useTeam(teamId: string) {
  return useQuery<Team & { players?: Player[] }>({
    queryKey: ['team', teamId],
    queryFn: () => getDataAdapter().getTeam(teamId),
    enabled: !!teamId,
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
}

export function useLeagues(sport?: string) {
  return useQuery<League[]>({
    queryKey: ['leagues', sport],
    queryFn: () => getDataAdapter().getLeagues(sport),
    staleTime: 60 * 60 * 1000, // 1 hour
  });
}