import type { 
  Match, 
  MatchDetails, 
  StandingRow, 
  SearchResults, 
  Team, 
  Player, 
  Sport,
  League,
  MatchEvent,
  MatchStats,
  Lineup,
  Odds
} from '../types/domain';
import { DataAdapter } from './DataAdapter';

// Mock data - realistic football data
const leagues: League[] = [
  { id: 'pl', name: 'Premier League', country: 'England', sport: 'football', logoUrl: 'https://logos.com/pl.png' },
  { id: 'laliga', name: 'La Liga', country: 'Spain', sport: 'football', logoUrl: 'https://logos.com/laliga.png' },
  { id: 'bundesliga', name: 'Bundesliga', country: 'Germany', sport: 'football', logoUrl: 'https://logos.com/bundesliga.png' },
  { id: 'seriea', name: 'Serie A', country: 'Italy', sport: 'football', logoUrl: 'https://logos.com/seriea.png' },
  { id: 'ligue1', name: 'Ligue 1', country: 'France', sport: 'football', logoUrl: 'https://logos.com/ligue1.png' },
];

const teams: Team[] = [
  // Premier League
  { id: 'arsenal', name: 'Arsenal', shortName: 'ARS', leagueId: 'pl', logoUrl: 'https://logos.com/arsenal.png', colors: { primary: '#EF0107', secondary: '#FFFFFF' } },
  { id: 'mancity', name: 'Manchester City', shortName: 'MCI', leagueId: 'pl', logoUrl: 'https://logos.com/mancity.png', colors: { primary: '#6CABDD', secondary: '#FFFFFF' } },
  { id: 'liverpool', name: 'Liverpool', shortName: 'LIV', leagueId: 'pl', logoUrl: 'https://logos.com/liverpool.png', colors: { primary: '#C8102E', secondary: '#FFFFFF' } },
  { id: 'chelsea', name: 'Chelsea', shortName: 'CHE', leagueId: 'pl', logoUrl: 'https://logos.com/chelsea.png', colors: { primary: '#034694', secondary: '#FFFFFF' } },
  
  // La Liga
  { id: 'realmadrid', name: 'Real Madrid', shortName: 'RMA', leagueId: 'laliga', logoUrl: 'https://logos.com/realmadrid.png', colors: { primary: '#FFFFFF', secondary: '#FEBE10' } },
  { id: 'barcelona', name: 'FC Barcelona', shortName: 'BAR', leagueId: 'laliga', logoUrl: 'https://logos.com/barcelona.png', colors: { primary: '#A50044', secondary: '#004D98' } },
  { id: 'atletico', name: 'Atlético Madrid', shortName: 'ATM', leagueId: 'laliga', logoUrl: 'https://logos.com/atletico.png', colors: { primary: '#CE3524', secondary: '#FFFFFF' } },
  
  // More teams for variety
  { id: 'bayern', name: 'Bayern Munich', shortName: 'BAY', leagueId: 'bundesliga', logoUrl: 'https://logos.com/bayern.png', colors: { primary: '#DC052D', secondary: '#FFFFFF' } },
  { id: 'psg', name: 'Paris Saint-Germain', shortName: 'PSG', leagueId: 'ligue1', logoUrl: 'https://logos.com/psg.png', colors: { primary: '#004170', secondary: '#FFFFFF' } },
  { id: 'juventus', name: 'Juventus', shortName: 'JUV', leagueId: 'seriea', logoUrl: 'https://logos.com/juventus.png', colors: { primary: '#000000', secondary: '#FFFFFF' } },
];

const players: Player[] = [
  // Arsenal players
  { id: 'saka', name: 'Bukayo Saka', position: 'RW', teamId: 'arsenal', jerseyNumber: 7, rating: 8.2 },
  { id: 'odegaard', name: 'Martin Ødegaard', position: 'AM', teamId: 'arsenal', jerseyNumber: 8, rating: 8.5 },
  { id: 'rice', name: 'Declan Rice', position: 'DM', teamId: 'arsenal', jerseyNumber: 41, rating: 8.1 },
  
  // Man City players
  { id: 'haaland', name: 'Erling Haaland', position: 'ST', teamId: 'mancity', jerseyNumber: 9, rating: 9.2 },
  { id: 'debruyne', name: 'Kevin De Bruyne', position: 'AM', teamId: 'mancity', jerseyNumber: 17, rating: 9.0 },
  { id: 'rodri', name: 'Rodri', position: 'DM', teamId: 'mancity', jerseyNumber: 16, rating: 8.7 },
  
  // Real Madrid players
  { id: 'mbappe', name: 'Kylian Mbappé', position: 'LW', teamId: 'realmadrid', jerseyNumber: 9, rating: 9.5 },
  { id: 'bellingham', name: 'Jude Bellingham', position: 'CM', teamId: 'realmadrid', jerseyNumber: 5, rating: 8.8 },
  { id: 'vinicius', name: 'Vinícius Jr.', position: 'LW', teamId: 'realmadrid', jerseyNumber: 7, rating: 9.1 },
  
  // Barcelona players
  { id: 'pedri', name: 'Pedri', position: 'CM', teamId: 'barcelona', jerseyNumber: 8, rating: 8.6 },
  { id: 'lewandowski', name: 'Robert Lewandowski', position: 'ST', teamId: 'barcelona', jerseyNumber: 9, rating: 8.9 },
  { id: 'gavi', name: 'Gavi', position: 'CM', teamId: 'barcelona', jerseyNumber: 6, rating: 8.3 },
];

// Generate live matches with realistic data
function generateLiveMatches(): Match[] {
  const now = new Date();
  const baseMatches: Partial<Match>[] = [
    { homeId: 'arsenal', awayId: 'chelsea', leagueId: 'pl', score: { home: 2, away: 1 }, minute: 73, pulse: [0.2, 0.5, 0.8, 0.9, 0.6, 0.3, 0.7, 0.4] },
    { homeId: 'mancity', awayId: 'liverpool', leagueId: 'pl', score: { home: 1, away: 1 }, minute: 45, pulse: [0.4, 0.6, 0.7, 0.5, 0.8, 0.9, 0.6, 0.5] },
    { homeId: 'realmadrid', awayId: 'barcelona', leagueId: 'laliga', score: { home: 3, away: 2 }, minute: 89, pulse: [0.9, 0.8, 0.7, 0.9, 0.6, 0.8, 0.9, 0.7] },
    { homeId: 'bayern', awayId: 'juventus', leagueId: 'bundesliga', score: { home: 0, away: 0 }, minute: 23, pulse: [0.3, 0.4, 0.2, 0.5, 0.3, 0.4, 0.3, 0.2] },
  ];

  return baseMatches.map((match, index) => ({
    id: `match_${index + 1}`,
    homeId: match.homeId!,
    awayId: match.awayId!,
    leagueId: match.leagueId!,
    startTime: new Date(now.getTime() - (match.minute! * 60000)).toISOString(),
    status: 'live' as const,
    minute: match.minute,
    score: match.score!,
    pulse: match.pulse,
    venue: `Stadium ${index + 1}`,
    attendance: 45000 + Math.floor(Math.random() * 30000),
  }));
}

// Generate upcoming fixtures
function generateFixtures(dateISO: string): Match[] {
  const date = new Date(dateISO);
  const fixtures: Partial<Match>[] = [
    { homeId: 'atletico', awayId: 'barcelona', leagueId: 'laliga' },
    { homeId: 'psg', awayId: 'lyon', leagueId: 'ligue1' },
    { homeId: 'liverpool', awayId: 'arsenal', leagueId: 'pl' },
  ];

  return fixtures.map((fixture, index) => ({
    id: `fixture_${dateISO}_${index}`,
    homeId: fixture.homeId!,
    awayId: fixture.awayId!,
    leagueId: fixture.leagueId!,
    startTime: new Date(date.getTime() + ((index + 1) * 3 * 60 * 60 * 1000)).toISOString(),
    status: 'scheduled' as const,
    score: { home: 0, away: 0 },
    venue: `Stadium ${index + 1}`,
  }));
}

// Generate standings for a league
function generateStandings(leagueId: string): StandingRow[] {
  const leagueTeams = teams.filter(t => t.leagueId === leagueId).slice(0, 10);
  
  return leagueTeams.map((team, index) => ({
    teamId: team.id,
    position: index + 1,
    played: 20 + Math.floor(Math.random() * 10),
    won: 15 - index + Math.floor(Math.random() * 5),
    draw: 5 + Math.floor(Math.random() * 5),
    lost: index + Math.floor(Math.random() * 5),
    goalsFor: 40 - (index * 3) + Math.floor(Math.random() * 20),
    goalsAgainst: 15 + (index * 2) + Math.floor(Math.random() * 15),
    goalDifference: 0,
    points: (15 - index) * 3 + Math.floor(Math.random() * 10),
    form: ['W', 'W', 'D', 'W', 'L'].slice(Math.floor(Math.random() * 2)) as ('W' | 'D' | 'L')[],
  })).map(row => ({
    ...row,
    goalDifference: row.goalsFor - row.goalsAgainst,
  }));
}

// Generate match events
function generateMatchEvents(matchId: string): MatchEvent[] {
  const events: MatchEvent[] = [
    {
      id: `${matchId}_event_1`,
      matchId,
      minute: 15,
      type: 'goal',
      teamId: 'arsenal',
      playerId: 'saka',
      assistId: 'odegaard',
      timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    },
    {
      id: `${matchId}_event_2`,
      matchId,
      minute: 34,
      type: 'yellow',
      teamId: 'chelsea',
      playerId: 'rice',
      timestamp: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    },
    {
      id: `${matchId}_event_3`,
      matchId,
      minute: 56,
      type: 'goal',
      teamId: 'arsenal',
      playerId: 'odegaard',
      timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    },
    {
      id: `${matchId}_event_4`,
      matchId,
      minute: 71,
      type: 'goal',
      teamId: 'chelsea',
      playerId: 'saka', // opponent player
      timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    },
  ];

  return events;
}

export class MockAdapter implements DataAdapter {
  private delay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async getLiveMatches(sport?: Sport): Promise<Match[]> {
    await this.delay();
    const matches = generateLiveMatches();
    return sport ? matches.filter(m => {
      const league = leagues.find(l => l.id === m.leagueId);
      return league?.sport === sport;
    }) : matches;
  }

  async getMatch(matchId: string): Promise<MatchDetails> {
    await this.delay();
    
    const liveMatches = generateLiveMatches();
    const match = liveMatches.find(m => m.id === matchId);
    
    if (!match) {
      throw new Error(`Match ${matchId} not found`);
    }

    const events = generateMatchEvents(matchId);
    
    const stats: MatchStats = {
      possession: { home: 55, away: 45 },
      shots: { home: 14, away: 8 },
      shotsOnTarget: { home: 6, away: 3 },
      corners: { home: 7, away: 4 },
      fouls: { home: 12, away: 15 },
      yellowCards: { home: 2, away: 3 },
      redCards: { home: 0, away: 0 },
      offsides: { home: 3, away: 2 },
    };

    const odds: Odds = {
      home: 2.1,
      draw: 3.4,
      away: 3.2,
      source: 'MockBet',
    };

    return {
      match,
      events,
      stats,
      odds,
    };
  }

  async getStandings(leagueId: string): Promise<StandingRow[]> {
    await this.delay();
    return generateStandings(leagueId);
  }

  async search(query: string): Promise<SearchResults> {
    await this.delay();
    
    const lowerQuery = query.toLowerCase();
    
    return {
      teams: teams.filter(t => 
        t.name.toLowerCase().includes(lowerQuery) || 
        t.shortName.toLowerCase().includes(lowerQuery)
      ),
      players: players.filter(p => 
        p.name.toLowerCase().includes(lowerQuery)
      ),
      leagues: leagues.filter(l => 
        l.name.toLowerCase().includes(lowerQuery) ||
        l.country.toLowerCase().includes(lowerQuery)
      ),
      matches: generateLiveMatches().filter(m => {
        const homeTeam = teams.find(t => t.id === m.homeId);
        const awayTeam = teams.find(t => t.id === m.awayId);
        return homeTeam?.name.toLowerCase().includes(lowerQuery) ||
               awayTeam?.name.toLowerCase().includes(lowerQuery);
      }),
    };
  }

  async getFixtures(dateISO: string, sport?: Sport): Promise<Match[]> {
    await this.delay();
    const fixtures = generateFixtures(dateISO);
    return sport ? fixtures.filter(m => {
      const league = leagues.find(l => l.id === m.leagueId);
      return league?.sport === sport;
    }) : fixtures;
  }

  async getTeam(id: string): Promise<Team & { players?: Player[] }> {
    await this.delay();
    
    const team = teams.find(t => t.id === id);
    if (!team) {
      throw new Error(`Team ${id} not found`);
    }

    const teamPlayers = players.filter(p => p.teamId === id);
    
    return {
      ...team,
      players: teamPlayers,
    };
  }

  async getPlayer(id: string): Promise<Player & { team?: Team }> {
    await this.delay();
    
    const player = players.find(p => p.id === id);
    if (!player) {
      throw new Error(`Player ${id} not found`);
    }

    const team = teams.find(t => t.id === player.teamId);
    
    return {
      ...player,
      team,
    };
  }

  async getLeagues(sport?: Sport): Promise<League[]> {
    await this.delay();
    return sport ? leagues.filter(l => l.sport === sport) : leagues;
  }
}

// Export mock data for use in other components
export { teams, players, leagues };