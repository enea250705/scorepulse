import { useQuery } from '@tanstack/react-query';
import { getDataAdapter } from '../adapters/DataAdapter';
import type { Match, Sport } from '../types/domain';

export function useLiveMatches(sport?: Sport) {
  return useQuery<Match[]>({
    queryKey: ['liveMatches', sport],
    queryFn: () => getDataAdapter().getLiveMatches(sport),
    refetchInterval: 10 * 1000, // 10 seconds for live data
    staleTime: 5 * 1000, // 5 seconds
  });
}

export function useLiveMatchesWithFavorites(sport?: Sport, favoriteTeams: string[] = []) {
  const { data: allMatches, ...query } = useLiveMatches(sport);
  
  // Separate favorite matches from regular matches
  const favoriteMatches = allMatches?.filter(match => 
    favoriteTeams.includes(match.homeId) || favoriteTeams.includes(match.awayId)
  ) || [];
  
  const regularMatches = allMatches?.filter(match => 
    !favoriteTeams.includes(match.homeId) && !favoriteTeams.includes(match.awayId)
  ) || [];
  
  return {
    ...query,
    data: allMatches,
    favoriteMatches,
    regularMatches,
  };
}