import { useQuery } from '@tanstack/react-query';
import { getDataAdapter } from '../adapters/DataAdapter';
import type { MatchDetails } from '../types/domain';

export function useMatch(matchId: string) {
  return useQuery<MatchDetails>({
    queryKey: ['match', matchId],
    queryFn: () => getDataAdapter().getMatch(matchId),
    enabled: !!matchId,
    refetchInterval: (data) => {
      // Auto-refresh if match is live
      return data?.match?.status === 'live' ? 15 * 1000 : false;
    },
    staleTime: (data) => {
      // Live matches should be fresh for only 5 seconds
      return data?.match?.status === 'live' ? 5 * 1000 : 60 * 1000;
    },
  });
}

export function useMatchEvents(matchId: string) {
  const { data: matchData, ...query } = useMatch(matchId);
  
  return {
    ...query,
    events: matchData?.events || [],
    match: matchData?.match,
  };
}

export function useMatchStats(matchId: string) {
  const { data: matchData, ...query } = useMatch(matchId);
  
  return {
    ...query,
    stats: matchData?.stats,
    match: matchData?.match,
  };
}