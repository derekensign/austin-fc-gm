'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import {
  Search,
  ArrowUpDown,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  BarChart3,
  Filter
} from 'lucide-react';
import {
  getAllMLSPlayers,
  getPositionMarketStats,
  getAllPositions,
  getAllPositionStats,
  calculateValueScore,
  getValuePercentile,
  POSITION_LABELS,
  POSITION_GROUPS,
  type MLSPlayerMarketData,
  type PositionMarketStats
} from '@/lib/mls-market-data';
import { formatSalary } from '@/data/austin-fc-roster';

type SortField = 'name' | 'club' | 'salary' | 'transferFee' | 'marketValue' | 'valueScore' | 'goals' | 'assists' | 'g+a' | 'per90';
type SortOrder = 'asc' | 'desc';

const positionColors: Record<string, string> = {
  GK: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  CB: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  LB: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  RB: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  DEF: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  CDM: 'bg-green-500/20 text-green-400 border-green-500/30',
  CM: 'bg-green-500/20 text-green-400 border-green-500/30',
  CAM: 'bg-[var(--verde)]/20 text-[var(--verde)] border-[var(--verde)]/30',
  LM: 'bg-green-500/20 text-green-400 border-green-500/30',
  RM: 'bg-green-500/20 text-green-400 border-green-500/30',
  MID: 'bg-green-500/20 text-green-400 border-green-500/30',
  LW: 'bg-red-500/20 text-red-400 border-red-500/30',
  RW: 'bg-red-500/20 text-red-400 border-red-500/30',
  ST: 'bg-red-500/20 text-red-400 border-red-500/30',
  FW: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function MLSMarketPage() {
  const [selectedPosition, setSelectedPosition] = useState<string>('CAM');
  const [searchQuery, setSearchQuery] = useState('');
  const [clubFilter, setClubFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<SortField>('salary');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [showOnlyTransfers, setShowOnlyTransfers] = useState(false);

  // Get all data
  const allPlayers = useMemo(() => getAllMLSPlayers(), []);
  const allPositions = useMemo(() => getAllPositions(), []);
  const positionStats = useMemo(() => getPositionMarketStats(selectedPosition), [selectedPosition]);
  const allPositionStats = useMemo(() => getAllPositionStats(), []);

  // Get unique clubs for filter
  const clubs = useMemo(() => {
    const clubSet = new Set(allPlayers.map(p => p.club));
    return Array.from(clubSet).sort();
  }, [allPlayers]);

  // Filter and sort players
  const filteredPlayers = useMemo(() => {
    return allPlayers
      .filter(player => {
        const matchesPosition = player.positionNormalized === selectedPosition;
        const matchesSearch = player.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            player.club.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesClub = clubFilter === 'all' || player.club === clubFilter;
        const matchesTransferFilter = !showOnlyTransfers || (player.transferFee && player.transferFee > 0);
        return matchesPosition && matchesSearch && matchesClub && matchesTransferFilter;
      })
      .sort((a, b) => {
        let aVal: number | string = 0;
        let bVal: number | string = 0;

        switch (sortField) {
          case 'name':
            aVal = a.fullName;
            bVal = b.fullName;
            break;
          case 'club':
            aVal = a.club;
            bVal = b.club;
            break;
          case 'salary':
            aVal = a.guaranteedCompensation;
            bVal = b.guaranteedCompensation;
            break;
          case 'transferFee':
            aVal = a.transferFee || 0;
            bVal = b.transferFee || 0;
            break;
          case 'marketValue':
            aVal = a.marketValue || 0;
            bVal = b.marketValue || 0;
            break;
          case 'valueScore':
            aVal = calculateValueScore(a, positionStats);
            bVal = calculateValueScore(b, positionStats);
            break;
          case 'goals':
            aVal = a.goals || 0;
            bVal = b.goals || 0;
            break;
          case 'assists':
            aVal = a.assists || 0;
            bVal = b.assists || 0;
            break;
          case 'g+a':
            aVal = (a.goals || 0) + (a.assists || 0);
            bVal = (b.goals || 0) + (b.assists || 0);
            break;
          case 'per90':
            const aPer90 = a.minutes ? ((a.goals || 0) + (a.assists || 0)) / (a.minutes / 90) : 0;
            const bPer90 = b.minutes ? ((b.goals || 0) + (b.assists || 0)) / (b.minutes / 90) : 0;
            aVal = aPer90;
            bVal = bPer90;
            break;
        }

        if (typeof aVal === 'string') {
          return sortOrder === 'asc'
            ? aVal.localeCompare(bVal as string)
            : (bVal as string).localeCompare(aVal);
        }
        return sortOrder === 'asc' ? aVal - (bVal as number) : (bVal as number) - aVal;
      });
  }, [allPlayers, selectedPosition, searchQuery, clubFilter, showOnlyTransfers, sortField, sortOrder, positionStats]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-white p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2 text-[var(--verde)]">MLS Market Analysis</h1>
        <p className="text-white/60">
          Compare salaries, transfer fees, market values, and performance stats across all MLS positions
        </p>
        <p className="text-sm text-white/40 mt-1">
          Data: MLSPA Salary Guide (Oct 2025) • Transfermarkt • 2025 Season Stats • {allPlayers.length} players
        </p>
      </motion.div>

      {/* Position Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <label className="block text-sm font-medium mb-2 text-white/60">Select Position</label>
        <div className="flex flex-wrap gap-2">
          {allPositions.map(position => (
            <button
              key={position}
              onClick={() => setSelectedPosition(position)}
              className={`px-4 py-2 rounded-lg font-medium transition-all border ${
                selectedPosition === position
                  ? positionColors[position] + ' border-2'
                  : 'bg-white/5 text-white/40 border-white/10 hover:bg-white/10'
              }`}
            >
              {POSITION_LABELS[position] || position}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        {/* Total Players */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">Total Players</span>
            <Users className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold">{positionStats.playerCount}</div>
        </div>

        {/* Average Salary */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">Avg Salary</span>
            <DollarSign className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-2xl font-bold">{formatSalary(positionStats.avgSalary)}</div>
          <div className="text-xs text-white/40 mt-1">
            Median: {formatSalary(positionStats.medianSalary)}
          </div>
        </div>

        {/* Average Transfer Fee */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">Avg Transfer</span>
            <TrendingUp className="w-4 h-4 text-[var(--verde)]" />
          </div>
          <div className="text-2xl font-bold">
            {positionStats.transferCount > 0 ? formatSalary(positionStats.avgTransferFee) : 'N/A'}
          </div>
          <div className="text-xs text-white/40 mt-1">
            {positionStats.transferCount} transfers
          </div>
        </div>

        {/* Salary Range */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">Salary Range</span>
            <BarChart3 className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-sm font-medium">
            {formatSalary(positionStats.minSalary)} - {formatSalary(positionStats.maxSalary)}
          </div>
          <div className="text-xs text-white/40 mt-1">
            Min to max compensation
          </div>
        </div>
      </motion.div>

      {/* Filters & Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search players or clubs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[var(--verde)]"
              />
            </div>
          </div>

          {/* Club Filter */}
          <div>
            <select
              value={clubFilter}
              onChange={(e) => setClubFilter(e.target.value)}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[var(--verde)]"
            >
              <option value="all">All Clubs</option>
              {clubs.map(club => (
                <option key={club} value={club}>{club}</option>
              ))}
            </select>
          </div>

          {/* Transfer Filter */}
          <div>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showOnlyTransfers}
                onChange={(e) => setShowOnlyTransfers(e.target.checked)}
                className="w-4 h-4 rounded border-white/10 bg-white/5 text-[var(--verde)] focus:ring-[var(--verde)]"
              />
              <span className="text-sm text-white/80">Only Transfers</span>
            </label>
          </div>
        </div>

        <div className="mt-4 text-sm text-white/60">
          Showing {filteredPlayers.length} of {positionStats.playerCount} players
        </div>
      </motion.div>

      {/* Players Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/5 border border-white/10 rounded-lg overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center space-x-1 text-sm font-medium text-white/80 hover:text-white"
                  >
                    <span>Player</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left">
                  <button
                    onClick={() => handleSort('club')}
                    className="flex items-center space-x-1 text-sm font-medium text-white/80 hover:text-white"
                  >
                    <span>Club</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleSort('salary')}
                    className="flex items-center justify-end space-x-1 text-sm font-medium text-white/80 hover:text-white ml-auto"
                  >
                    <span>Salary</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleSort('transferFee')}
                    className="flex items-center justify-end space-x-1 text-sm font-medium text-white/80 hover:text-white ml-auto"
                  >
                    <span>Transfer Fee</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleSort('marketValue')}
                    className="flex items-center justify-end space-x-1 text-sm font-medium text-white/80 hover:text-white ml-auto"
                  >
                    <span>Market Value</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleSort('goals')}
                    className="flex items-center justify-end space-x-1 text-sm font-medium text-white/80 hover:text-white ml-auto"
                  >
                    <span>Goals</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleSort('assists')}
                    className="flex items-center justify-end space-x-1 text-sm font-medium text-white/80 hover:text-white ml-auto"
                  >
                    <span>Assists</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleSort('g+a')}
                    className="flex items-center justify-end space-x-1 text-sm font-medium text-white/80 hover:text-white ml-auto"
                  >
                    <span>G+A</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleSort('per90')}
                    className="flex items-center justify-end space-x-1 text-sm font-medium text-white/80 hover:text-white ml-auto"
                  >
                    <span>G+A/90</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="px-4 py-3 text-center">
                  <button
                    onClick={() => handleSort('valueScore')}
                    className="flex items-center justify-center space-x-1 text-sm font-medium text-white/80 hover:text-white mx-auto"
                  >
                    <span>Value</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredPlayers.map((player, index) => {
                const valueScore = calculateValueScore(player, positionStats);
                const percentile = getValuePercentile(player);
                const isGoodValue = valueScore < 0.8;
                const isOverpaid = valueScore > 1.2;
                const goalsPlusAssists = (player.goals || 0) + (player.assists || 0);
                const per90 = player.minutes ? (goalsPlusAssists / (player.minutes / 90)).toFixed(2) : null;

                return (
                  <tr
                    key={`${player.fullName}-${player.club}-${index}`}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium">{player.fullName}</div>
                      {player.sourceClub && (
                        <div className="text-xs text-white/40">
                          from {player.sourceClub}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-white/80">{player.club}</td>
                    <td className="px-4 py-3 text-right font-mono">
                      {formatSalary(player.guaranteedCompensation)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono">
                      {player.transferFee !== undefined ? (
                        player.transferFee === 0 ? (
                          <span className="text-green-400">Free</span>
                        ) : (
                          formatSalary(player.transferFee)
                        )
                      ) : '-'}
                    </td>
                    <td className="px-4 py-3 text-right font-mono">
                      {player.marketValue !== undefined ? (
                        player.marketValue === 0 ? '-' : formatSalary(player.marketValue)
                      ) : '-'}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[var(--verde)]">
                      {player.goals !== undefined ? player.goals : '-'}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-blue-400">
                      {player.assists !== undefined ? player.assists : '-'}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold">
                      {player.goals !== undefined && player.assists !== undefined ? goalsPlusAssists : '-'}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-purple-400">
                      {per90 !== null ? per90 : '-'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center space-x-2">
                        {isGoodValue && (
                          <span className="flex items-center space-x-1 text-green-400 text-xs">
                            <TrendingDown className="w-3 h-3" />
                            <span>Value</span>
                          </span>
                        )}
                        {isOverpaid && (
                          <span className="flex items-center space-x-1 text-red-400 text-xs">
                            <TrendingUp className="w-3 h-3" />
                            <span>High</span>
                          </span>
                        )}
                        {!isGoodValue && !isOverpaid && (
                          <span className="text-white/40 text-xs">Fair</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Top Earners at Position */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Top Earners */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-green-400" />
            <span>Top Earners - {POSITION_LABELS[selectedPosition]}</span>
          </h3>
          <div className="space-y-2">
            {positionStats.topEarners.slice(0, 5).map((player, index) => (
              <div
                key={`${player.fullName}-${index}`}
                className="flex items-center justify-between p-2 bg-white/5 rounded"
              >
                <div>
                  <div className="font-medium">{player.fullName}</div>
                  <div className="text-xs text-white/40">{player.club}</div>
                </div>
                <div className="text-right font-mono font-bold text-green-400">
                  {formatSalary(player.guaranteedCompensation)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Transfers */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
          <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-[var(--verde)]" />
            <span>Biggest Transfers - {POSITION_LABELS[selectedPosition]}</span>
          </h3>
          {positionStats.topTransfers.length > 0 ? (
            <div className="space-y-2">
              {positionStats.topTransfers.slice(0, 5).map((player, index) => (
                <div
                  key={`${player.fullName}-${index}`}
                  className="flex items-center justify-between p-2 bg-white/5 rounded"
                >
                  <div>
                    <div className="font-medium">{player.fullName}</div>
                    <div className="text-xs text-white/40">
                      {player.sourceClub} → {player.club}
                    </div>
                  </div>
                  <div className="text-right font-mono font-bold text-[var(--verde)]">
                    {player.transferFee ? formatSalary(player.transferFee) : '-'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-white/40 text-center py-8">
              No transfer data available for this position
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
