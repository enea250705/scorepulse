import { useQuery } from '@tanstack/react-query';
import { getDataAdapter } from '../adapters/DataAdapter';
import type { Player, Team } from '../types/domain';

export function usePlayer(playerId: string) {
  return useQuery<Player & { team?: Team }>({
    queryKey: ['player', playerId],
    queryFn: () => getDataAdapter().getPlayer(playerId),
    enabled: !!playerId,
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
}