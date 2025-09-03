export type Sport = "football" | "basketball" | "tennis" | "hockey" | "cricket" | string;

export type VARStatus = "none" | "checking" | "disallowed" | "approved";

export type EventType = 
  | "kickoff" 
  | "goal" 
  | "goal_pen" 
  | "goal_og" 
  | "sub_in" 
  | "sub_out" 
  | "yellow" 
  | "red" 
  | "var" 
  | "ft" 
  | "ht" 
  | "danger" 
  | "shot_on" 
  | "shot_off"
  | "corner"
  | "offside"
  | "foul";

export type MatchStatus = "scheduled" | "live" | "ht" | "ft" | "postponed" | "cancelled";

export interface Player {
  id: string;
  name: string;
  position?: string;
  teamId: string;
  avatarUrl?: string;
  jerseyNumber?: number;
  rating?: number;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logoUrl?: string;
  leagueId: string;
  colors?: {
    primary: string;
    secondary: string;
  };
}

export interface League {
  id: string;
  name: string;
  country: string;
  sport: Sport;
  logoUrl?: string;
  season?: string;
}

export interface Match {
  id: string;
  leagueId: string;
  homeId: string;
  awayId: string;
  startTime: string; // ISO date string
  status: MatchStatus;
  minute?: number;
  score: {
    home: number;
    away: number;
  };
  varStatus?: VARStatus;
  pulse?: number[]; // intensity data points
  venue?: string;
  attendance?: number;
}

export interface MatchEvent {
  id: string;
  matchId: string;
  minute: number;
  type: EventType;
  teamId?: string;
  playerId?: string;
  assistId?: string;
  var?: VARStatus;
  meta?: Record<string, any>;
  timestamp: string; // ISO date string
}

export interface StandingRow {
  teamId: string;
  position: number;
  played: number;
  won: number;
  draw: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form?: ("W" | "D" | "L")[];
}

export interface Odds {
  home: number;
  draw?: number;
  away: number;
  source?: string;
}

export interface MatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
  offsides: { home: number; away: number };
}

export interface LineupPlayer extends Player {
  position: string;
  starter: boolean;
}

export interface Lineup {
  formation: string;
  players: LineupPlayer[];
}

export interface MatchDetails {
  match: Match;
  events: MatchEvent[];
  stats?: MatchStats;
  homeLineup?: Lineup;
  awayLineup?: Lineup;
  odds?: Odds;
}

// Alert system types
export interface PlayerAlertRule {
  playerId: string;
  goal?: boolean;
  yellow?: boolean;
  red?: boolean;
  subInOut?: boolean;
  transfer?: boolean;
  marketValue?: boolean;
  rumors?: boolean;
  news?: boolean;
}

export interface TeamAlertRule {
  teamId: string;
  goalsFor?: boolean;
  goalsAgainst?: boolean;
  lineup?: boolean;
  injuries?: boolean;
  transfers?: boolean;
  news?: boolean;
}

export interface SearchResults {
  teams: Team[];
  players: Player[];
  leagues: League[];
  matches: Match[];
}