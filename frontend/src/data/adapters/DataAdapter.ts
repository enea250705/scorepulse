import type { 
  Match, 
  MatchDetails, 
  StandingRow, 
  SearchResults, 
  Team, 
  Player, 
  Sport,
  League
} from '../types/domain';

export interface DataAdapter {
  getLiveMatches(sport?: Sport): Promise<Match[]>;
  getMatch(matchId: string): Promise<MatchDetails>;
  getStandings(leagueId: string): Promise<StandingRow[]>;
  search(query: string): Promise<SearchResults>;
  getFixtures(dateISO: string, sport?: Sport): Promise<Match[]>;
  getTeam(id: string): Promise<Team & { players?: Player[] }>;
  getPlayer(id: string): Promise<Player & { team?: Team }>;
  getLeagues(sport?: Sport): Promise<League[]>;
}

// Factory to centralize adapter selection
let currentAdapter: DataAdapter;

export function setDataAdapter(adapter: DataAdapter) {
  currentAdapter = adapter;
}

export function getDataAdapter(): DataAdapter {
  if (!currentAdapter) {
    throw new Error('Data adapter not initialized. Call setDataAdapter() first.');
  }
  return currentAdapter;
}