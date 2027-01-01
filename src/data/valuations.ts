// Player Valuations Data
//
// The Austin FC entries are DERIVED from `austinFCRoster` rather than hand-listed. The
// hand-maintained copy went two transfer windows stale (it still listed Driussi, Pereira and
// Wolff), so deriving keeps this endpoint in step with the roster automatically.
//
// The standalone MCP server in mcp-servers/player-valuations keeps its own hardcoded copy and
// is not fed by this file.

import { austinFCRoster } from './austin-fc-roster';

export interface PlayerValuation {
  name: string;
  team: string;
  position: string;
  age: number;
  marketValue: number;
  /** Highest known market value. Falls back to the current value when no peak is recorded. */
  peakValue: number;
  contract: string;
  nationality: string;
  /** Preferred foot. Not tracked on the roster, so it is absent for derived Austin FC rows. */
  foot?: 'Left' | 'Right' | 'Both';
  isHomegrown?: boolean;
}

export interface Transfer {
  player: string;
  from: string;
  to: string;
  fee: number;
  /** True when the clubs did not publish the fee, so `fee: 0` does not mean free. */
  feeUndisclosed?: boolean;
  type: 'Transfer' | 'Free Transfer' | 'Loan';
  date: string;
}

export interface PositionMarketRate {
  min: number;
  avg: number;
  max: number;
}

/**
 * Austin FC valuations, derived from the roster so they can never drift out of sync with it.
 * `contract` is the roster's contract-end year, e.g. 'Dec 2028' -> '2028'.
 */
const austinFCValuations: PlayerValuation[] = austinFCRoster.map((player) => ({
  name: player.name,
  team: 'Austin FC',
  position: player.position,
  age: player.age,
  marketValue: player.marketValue ?? 0,
  peakValue: player.marketValue ?? 0, // No separate peak tracked on the roster
  contract: player.contractEnd.replace(/^\D+/, ''),
  nationality: player.nationality,
  isHomegrown: player.isHomegrown,
}));

/** Non-Austin comparables, maintained by hand for the market pages. */
const leagueComparableValuations: PlayerValuation[] = [
  { name: 'Lionel Messi', team: 'Inter Miami', position: 'RW', age: 39, marketValue: 18000000, peakValue: 180000000, contract: '2028', nationality: 'Argentina', foot: 'Left' },
  { name: 'Riqui Puig', team: 'LA Galaxy', position: 'CM', age: 26, marketValue: 12000000, peakValue: 12000000, contract: '2027', nationality: 'Spain', foot: 'Right' },
  { name: 'Denis Bouanga', team: 'LAFC', position: 'LW', age: 31, marketValue: 10000000, peakValue: 12000000, contract: '2027', nationality: 'Gabon', foot: 'Right' },
  // Departed Austin FC players, kept for transfer-history lookups
  { name: 'Owen Wolff', team: 'Sporting Kansas City', position: 'CM', age: 21, marketValue: 4000000, peakValue: 4000000, contract: '2031', nationality: 'USA', foot: 'Left', isHomegrown: true },
  { name: 'Jayden Nelson', team: 'Bolton Wanderers', position: 'LW', age: 23, marketValue: 1200000, peakValue: 1500000, contract: '2029', nationality: 'Canada', foot: 'Right' },
  { name: 'Dani Pereira', team: 'CF Montréal', position: 'CDM', age: 26, marketValue: 2000000, peakValue: 2500000, contract: '2028', nationality: 'Venezuela', foot: 'Right' },
];

export const playerValuations: PlayerValuation[] = [
  ...austinFCValuations,
  ...leagueComparableValuations,
];

export const recentTransfers: Transfer[] = [
  { player: 'Ismael Maiga', from: 'FK Čukarički', to: 'Austin FC', fee: 0, feeUndisclosed: true, type: 'Transfer', date: '2026-12-31' },
  { player: 'Obinna Nwobodo', from: 'FC Cincinnati', to: 'Austin FC', fee: 400000, type: 'Transfer', date: '2026-12-30' },
  { player: 'Matthew Van Horn', from: 'Colorado Rapids (rights)', to: 'Austin FC', fee: 200000, type: 'Transfer', date: '2026-12-26' },
  { player: 'Jack Elliott', from: 'Chicago Fire FC', to: 'Austin FC', fee: 500000, type: 'Transfer', date: '2026-12-22' },
  { player: 'Giancarlo Sacaza', from: 'FC Motagua', to: 'Austin FC', fee: 0, feeUndisclosed: true, type: 'Transfer', date: '2026-12-07' },
  { player: 'Eze Onuoha', from: 'SJK Seinäjoki', to: 'Austin FC', fee: 0, feeUndisclosed: true, type: 'Transfer', date: '2026-11-02' },
  { player: 'Chris Applewhite', from: 'Nashville SC', to: 'Austin FC', fee: 50000, type: 'Loan', date: '2026-09-02' },
  { player: 'Owen Wolff', from: 'Austin FC', to: 'Sporting Kansas City', fee: 4500000, type: 'Transfer', date: '2026-08-26' },
  { player: 'Jayden Nelson', from: 'Austin FC', to: 'Bolton Wanderers', fee: 1100000, type: 'Transfer', date: '2026-08-26' },
  { player: 'CJ Fodrey', from: 'Austin FC', to: 'Falkirk FC', fee: 0, type: 'Loan', date: '2026-08-26' },
  { player: 'Jorge Alastuey', from: 'Austin FC II', to: 'Austin FC', fee: 0, type: 'Free Transfer', date: '2026-07-31' },
  { player: 'Nicolás Dubersarsky', from: 'Austin FC', to: 'Club Atlético Tigre', fee: 0, type: 'Loan', date: '2026-07-30' },
  { player: 'Dani Pereira', from: 'Austin FC', to: 'CF Montréal', fee: 2100000, type: 'Transfer', date: '2026-07-02' },
  { player: 'Przemysław Płacheta', from: 'Oxford United', to: 'Austin FC', fee: 0, type: 'Free Transfer', date: '2026-06-30' },
];

export const positionMarketRates: Record<string, PositionMarketRate> = {
  GK: { min: 200000, avg: 800000, max: 5000000 },
  CB: { min: 300000, avg: 1500000, max: 12000000 },
  LB: { min: 300000, avg: 1200000, max: 8000000 },
  RB: { min: 300000, avg: 1200000, max: 8000000 },
  CDM: { min: 400000, avg: 2000000, max: 15000000 },
  CM: { min: 500000, avg: 2500000, max: 20000000 },
  CAM: { min: 600000, avg: 4000000, max: 35000000 },
  LW: { min: 500000, avg: 3000000, max: 25000000 },
  RW: { min: 500000, avg: 3000000, max: 35000000 },
  ST: { min: 500000, avg: 3500000, max: 30000000 },
};

// Helper functions
export function getPlayerValuation(name: string) {
  return playerValuations.find(p => 
    p.name.toLowerCase().includes(name.toLowerCase())
  );
}

export function getTeamValuations(team: string) {
  return playerValuations
    .filter(p => p.team.toLowerCase().includes(team.toLowerCase()))
    .sort((a, b) => b.marketValue - a.marketValue);
}

export function getTotalSquadValue(team: string) {
  return getTeamValuations(team).reduce((sum, p) => sum + p.marketValue, 0);
}

export function getMostValuablePlayers(limit = 10, position?: string, maxAge?: number) {
  let players = [...playerValuations];
  
  if (position) {
    players = players.filter(p => p.position.toLowerCase() === position.toLowerCase());
  }
  if (maxAge) {
    players = players.filter(p => p.age <= maxAge);
  }
  
  return players.sort((a, b) => b.marketValue - a.marketValue).slice(0, limit);
}

export function formatCurrency(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`;
  }
  return `$${(amount / 1000).toFixed(0)}K`;
}



