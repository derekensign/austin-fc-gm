'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  ExternalLink, 
  DollarSign,
  Calendar,
  Building2,
  User,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Info,
  Filter
} from 'lucide-react';
import { 
  austinFCAllocationHistory, 
  getGAMBalanceByYear,
  getTAMBalanceByYear,
  AllocationTransaction,
  MLS_ALLOCATION_BY_YEAR
} from '@/data/austin-fc-allocation-money';
import { getAllocationPosition } from '@/data/allocation-calculator';
import { formatSalary } from '@/data/austin-fc-roster';

function TransactionCard({ transaction }: { transaction: AllocationTransaction }) {
  const isIncoming = transaction.type.includes('RECEIVED') || transaction.type.includes('TRADED_IN') || transaction.type.includes('PLAYER_SALE');
  const isGAM = transaction.type.includes('GAM');
  const isTAM = transaction.type.includes('TAM');
  
  // Skip annual allocations for the main list (we'll show them in summary)
  const isAnnualAllocation = transaction.id.includes('-annual');
  if (isAnnualAllocation) return null;
  
  // Cash transfer fees are paid to ownership, not into the allocation pools, so they get their
  // own label instead of being lumped in with GAM/TAM as generic "Allocation".
  const isCash = transaction.type === 'TRANSFER_FEE_RECEIVED';
  const typeLabel = isGAM ? 'GAM' : isTAM ? 'TAM' : isCash ? 'CASH' : 'Allocation';
  const directionLabel = isIncoming ? 'Received' : 'Spent';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border ${
        isIncoming 
          ? 'border-green-500/30 bg-green-500/5' 
          : 'border-red-500/30 bg-red-500/5'
      } p-4`}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left: Icon and Amount */}
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${
            isIncoming ? 'bg-green-500/20' : 'bg-red-500/20'
          }`}>
            {isIncoming 
              ? <ArrowDownLeft className="h-5 w-5 text-green-400" />
              : <ArrowUpRight className="h-5 w-5 text-red-400" />
            }
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-xl font-display ${
                isIncoming ? 'text-green-400' : 'text-red-400'
              }`}>
                {isIncoming ? '+' : '-'}{transaction.amount ? formatSalary(transaction.amount) : 'Undisclosed'}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded ${
                isGAM
                  ? 'bg-purple-500/20 text-purple-400'
                  : isCash
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-blue-500/20 text-blue-400'
              }`}>
                {typeLabel}
              </span>
              {transaction.verified ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : transaction.amountEstimated ? (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-medium">
                  EST
                </span>
              ) : null}
            </div>
            {transaction.conditionalAmount && (
              <p className="text-xs text-white/40 mt-0.5">
                + up to {formatSalary(transaction.conditionalAmount)} conditional
              </p>
            )}
          </div>
        </div>
        
        {/* Right: Date */}
        <div className="text-right text-sm">
          {transaction.tradeDate ? (
            <>
              <div className="flex items-center gap-1.5 text-white/60">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(transaction.tradeDate + 'T00:00:00').toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="text-[10px] text-white/30 mt-0.5">
                {new Date(transaction.date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric' })}{' '}
                {isCash ? 'cash' : 'GAM'}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-1.5 text-white/40">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(transaction.date + 'T00:00:00').toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric'
              })}
            </div>
          )}
        </div>
      </div>
      
      {/* Description */}
      <p className="text-white/80 text-sm mt-3">
        {transaction.description}
      </p>
      
      {/* Metadata Row */}
      <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-white/50">
        {transaction.counterparty && (
          <span className="flex items-center gap-1">
            <Building2 className="h-3 w-3" />
            {transaction.counterparty}
          </span>
        )}
        {transaction.relatedPlayer && (
          <span className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {transaction.relatedPlayer}
          </span>
        )}
      </div>
      
      {/* Notes */}
      {transaction.notes && (
        <p className="text-xs text-white/40 mt-2 flex items-start gap-1.5">
          <Info className="h-3 w-3 mt-0.5 shrink-0" />
          {transaction.notes}
        </p>
      )}
      
      {/* Source Link */}
      {transaction.source && transaction.source.startsWith('http') && (
        <a 
          href={transaction.source}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--verde)] hover:text-[var(--verde-light)] text-xs mt-3 transition-colors"
        >
          <ExternalLink className="h-3 w-3" />
          View Source Article
        </a>
      )}
    </motion.div>
  );
}

function YearSummaryCard({ year, gam, tam }: { 
  year: number; 
  gam: { received: number; spent: number; net: number }; 
  tam: { received: number; spent: number; net: number };
}) {
  return (
    <div className="bg-[var(--obsidian-light)] border border-[var(--obsidian-lighter)] rounded-xl p-4">
      <h4 className="font-display text-lg text-white mb-3">{year}</h4>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-purple-400 flex items-center gap-1.5">
            <DollarSign className="h-3.5 w-3.5" /> GAM
          </span>
          <div className="flex items-center gap-2">
            <span className="text-green-400">+{formatSalary(gam.received)}</span>
            {gam.spent > 0 && (
              <span className="text-red-400">-{formatSalary(gam.spent)}</span>
            )}
            <span className={`font-medium ${gam.net >= 0 ? 'text-white' : 'text-red-400'}`}>
              = {formatSalary(gam.net)}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-400 flex items-center gap-1.5">
            <DollarSign className="h-3.5 w-3.5" /> TAM
          </span>
          <div className="flex items-center gap-2">
            <span className="text-green-400">+{formatSalary(tam.received)}</span>
            {tam.spent > 0 && (
              <span className="text-red-400">-{formatSalary(tam.spent)}</span>
            )}
            <span className={`font-medium ${tam.net >= 0 ? 'text-white' : 'text-red-400'}`}>
              = {formatSalary(tam.net)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TransactionsPage() {
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const gamByYear = getGAMBalanceByYear();
  const tamByYear = getTAMBalanceByYear();
  
  // Only display 2026+ years (historical data hidden for clarity)
  const MIN_DISPLAY_YEAR = 2026;
  const years = Object.keys(gamByYear)
    .map(Number)
    .filter(y => y >= MIN_DISPLAY_YEAR)
    .sort((a, b) => b - a);
  
  const allocPosition = getAllocationPosition();
  
  // Get non-annual transactions sorted by date, filtered to 2024+
  const allTransactions = austinFCAllocationHistory
    .filter(t => !t.id.includes('-annual'))
    .filter(t => new Date(t.date).getFullYear() >= MIN_DISPLAY_YEAR)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const transactions = selectedYear === 'all' 
    ? allTransactions
    : allTransactions.filter(t => new Date(t.date).getFullYear() === selectedYear);
  
  // Summary card totals hidden per user request
  // const relevantGamYears = Object.entries(gamByYear).filter(([y]) => Number(y) >= MIN_DISPLAY_YEAR);
  // const relevantTamYears = Object.entries(tamByYear).filter(([y]) => Number(y) >= MIN_DISPLAY_YEAR);
  // const totalGAMReceived = ...
  // const totalGAMSpent = ...
  // const totalTAMReceived = ...
  // const totalTAMSpent = ...
  // const gamNet = ...
  // const tamNet = ...
  // const yearLabel = ...
  
  return (
    <div className="p-4 md:p-6 stripe-pattern min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-display text-2xl md:text-3xl text-white tracking-wide">
          GAM & TAM <span className="text-[var(--verde)]">TRANSACTIONS</span>
        </h1>
        <p className="text-white/60 text-sm mt-1">
          Verified allocation money transactions from official Austin FC sources
        </p>
      </motion.div>
      
      {/* 2026 Current Position - Comprehensive */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-[var(--verde)]/10 via-purple-500/10 to-blue-500/10 border border-[var(--verde)]/30 rounded-xl p-4 mb-6"
      >
        <h2 className="font-display text-sm text-white/70 mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-[var(--verde)]" />
          2026 ALLOCATION POSITION (Calculated)
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* GAM Position */}
          <div className="bg-[var(--obsidian)]/50 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-purple-400 text-xs font-medium">GAM POSITION</span>
              <span className="text-[10px] text-green-400/60">tradeable</span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-white/50">Annual + Distributions</span>
                <span className="text-green-400">+{formatSalary(allocPosition.gam.annualAllocation + allocPosition.gam.thirdDPDistribution)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Intl Slot Trades</span>
                <span className="text-green-400">+{formatSalary(allocPosition.gam.laGalaxyIntlSlot + allocPosition.gam.rslIntlSlot + allocPosition.gam.charlotteIntlSlot)}</span>
              </div>
              {allocPosition.gam.pereiraTradeGAM2026 !== 0 && (
                <div className="flex justify-between">
                  <span className="text-white/50">Pereira Trade</span>
                  <span className="text-green-400">+{formatSalary(allocPosition.gam.pereiraTradeGAM2026)}</span>
                </div>
              )}
              {allocPosition.gam.rolledOverDeficit !== 0 && (
                <div className="flex justify-between">
                  <span className="text-white/50">Carryover (Nelson Trade)</span>
                  <span className="text-red-400">{formatSalary(allocPosition.gam.rolledOverDeficit)}</span>
                </div>
              )}
              {allocPosition.gam.taylorTrade2026 !== 0 && (
                <div className="flex justify-between">
                  <span className="text-white/50">Taylor Trade</span>
                  <span className="text-red-400">{formatSalary(allocPosition.gam.taylorTrade2026)}</span>
                </div>
              )}
              {/* Loan of Chris Applewhite from Nashville SC */}
              <div className="flex justify-between">
                <span className="text-white/50">Applewhite Loan</span>
                <span className="text-red-400">{formatSalary(allocPosition.gam.applewhiteLoan2026)}</span>
              </div>
              {/* Only worth a row when TAM alone can't cover the buydowns */}
              {allocPosition.gam.estimatedBuydownsNeeded > 0 && (
                <div className="flex justify-between">
                  <span className="text-white/50">Reserved for Cap</span>
                  <span className="text-amber-400">-{formatSalary(allocPosition.gam.estimatedBuydownsNeeded)}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 border-t border-white/10 font-medium">
                <span className="text-white/70">Free GAM</span>
                <span className="text-purple-400 font-display">{formatSalary(allocPosition.gam.freeGAM)}</span>
              </div>
            </div>
          </div>
          
          {/* TAM Position */}
          <div className="bg-[var(--obsidian)]/50 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-blue-400 text-xs font-medium">TAM POSITION</span>
              <span className="text-[10px] text-white/40">use-it-or-lose-it</span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-white/50">Annual Allocation</span>
                <span className="text-green-400">+{formatSalary(allocPosition.tam.annualAllocation)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Est. Cap Buydowns</span>
                <span className="text-red-400">-{formatSalary(allocPosition.tam.estimatedBuydownsUsed)}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-white/10 font-medium">
                <span className="text-white/70">Available TAM</span>
                <span className="text-blue-400 font-display">{formatSalary(allocPosition.tam.available)}</span>
              </div>
            </div>
          </div>
          
          {/* Total Flexibility */}
          <div className="bg-[var(--obsidian)]/50 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[var(--verde)] text-xs font-medium">TOTAL FLEXIBILITY</span>
            </div>
            <div className="text-center py-2">
              <p className="font-display text-2xl text-white">{formatSalary(allocPosition.combined.totalFlexibility)}</p>
              <p className="text-[10px] text-white/50 mt-1">After cap compliance</p>
            </div>
            <div className="flex justify-between text-xs pt-1 border-t border-white/10">
              <span className="text-white/50">Tradeable GAM</span>
              <span className="text-purple-400">{formatSalary(allocPosition.combined.tradeableGAM)}</span>
            </div>
            {allocPosition.futureObligations['2027'] && (
              <div className="text-[10px] text-amber-400/70 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                2027 owes: {formatSalary(Object.values(allocPosition.futureObligations['2027']).reduce((sum, owed) => sum + owed, 0))}
              </div>
            )}
          </div>
        </div>
        
        <p className="text-[10px] text-white/40 mt-3 flex items-center gap-1.5">
          <Info className="h-3 w-3" />
          Source: Matthew Doyle analysis + Austin FC press releases + MLS CBA rules.
        </p>
      </motion.div>

      {/* Summary Cards - Hidden per user request
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        ...
      </div>
      */}
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Transactions Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg text-white tracking-wide flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                VERIFIED TRANSACTIONS
              </h2>
              
              {/* Year Filter */}
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-white/40" />
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                  className="bg-[var(--obsidian-light)] border border-[var(--obsidian-lighter)] rounded-lg px-3 py-1.5 text-sm text-white focus:border-[var(--verde)] focus:outline-none"
                >
                  <option value="all">All Years</option>
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
            </div>
            
            {transactions.length === 0 ? (
              <p className="text-white/50 text-sm py-8 text-center">No transactions found for {selectedYear}.</p>
            ) : (
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <TransactionCard key={transaction.id} transaction={transaction} />
                ))}
              </div>
            )}
          </motion.div>
        </div>
        
        {/* Right: Year-by-Year Summary */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <h2 className="font-display text-lg text-white tracking-wide mb-4">
              ALLOCATION BY YEAR
            </h2>
            
            <div className="space-y-3">
              {years.map((year) => (
                <YearSummaryCard
                  key={year}
                  year={year}
                  gam={gamByYear[year] || { received: 0, spent: 0, net: 0 }}
                  tam={tamByYear[year] || { received: 0, spent: 0, net: 0 }}
                />
              ))}
            </div>
          </motion.div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="bg-[var(--obsidian-light)] border border-[var(--obsidian-lighter)] rounded-xl p-4"
          >
            <h3 className="font-display text-sm text-white/70 mb-3">LEGEND</h3>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400">GAM</span>
                <span className="text-white/50">General Allocation Money</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">TAM</span>
                <span className="text-white/50">Targeted Allocation Money</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-white/50">Verified from official source</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-medium">EST</span>
                <span className="text-white/50">Estimated (not officially disclosed)</span>
              </div>
              <div className="flex items-center gap-2">
                <ArrowDownLeft className="h-4 w-4 text-green-400" />
                <span className="text-white/50">GAM/TAM received</span>
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpRight className="h-4 w-4 text-red-400" />
                <span className="text-white/50">GAM/TAM spent</span>
              </div>
            </div>
          </motion.div>
          
          {/* Data Sources */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="bg-[var(--obsidian-light)] border border-[var(--obsidian-lighter)] rounded-xl p-4"
          >
            <h3 className="font-display text-sm text-white/70 mb-3">DATA SOURCES</h3>
            <ul className="space-y-2 text-xs text-white/50">
              <li>
                <a 
                  href="https://www.austinfc.com/news/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[var(--verde)] hover:text-[var(--verde-light)] flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  Austin FC Official News
                </a>
              </li>
              <li>
                <a 
                  href="https://www.mlsplayers.org/salary-guide" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[var(--verde)] hover:text-[var(--verde-light)] flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  MLSPA Salary Guide
                </a>
              </li>
              <li>
                <a 
                  href="https://docs.google.com/spreadsheets/d/1YTpiweEHfmkVnxa3ilVW1CXaiKCADVcdbt9wqMNLmt4/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[var(--verde)] hover:text-[var(--verde-light)] flex items-center gap-1"
                >
                  <ExternalLink className="h-3 w-3" />
                  The North End Podcast Sheet
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Key Assumptions & Rules - At Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-gradient-to-r from-[var(--verde)]/10 to-purple-500/10 border border-[var(--verde)]/30 rounded-xl p-4"
      >
        <h2 className="font-display text-sm text-white/70 mb-3 flex items-center gap-2">
          <Info className="h-4 w-4 text-[var(--verde)]" />
          KEY ASSUMPTIONS & RULES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="flex items-start gap-2">
            <DollarSign className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-white font-medium">TAM Used First for Buydowns</span>
              <p className="text-white/50">TAM is use-it-or-lose-it, so teams exhaust TAM before using GAM for cap compliance</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
            <div>
              <span className="text-white font-medium">GAM Rolls Over</span>
              <p className="text-white/50">Unused GAM carries to next season (as of 1/14/25). Save GAM for trades!</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
            <div>
              <span className="text-white font-medium">TAM Can't Be Traded</span>
              <p className="text-white/50">Only used for salary buydowns. Expires each year if not used.</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <TrendingUp className="h-4 w-4 text-purple-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-white font-medium">GAM Increasing Per CBA</span>
              <p className="text-white/50">$1.53M (2021) → $3.28M (2026) → $3.92M (2027)</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <TrendingDown className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" />
            <div>
              <span className="text-white font-medium">TAM Decreasing Per CBA</span>
              <p className="text-white/50">$2.80M (2021) → $2.13M (2026) → $2.03M (2027)</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-white/50 mt-0.5 shrink-0" />
            <div>
              <span className="text-white font-medium">Budget Must Balance</span>
              <p className="text-white/50">Total budget charge must be ≤ salary budget. Use TAM/GAM to buy down the difference.</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* MLS Allocation Progression - At Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mt-6"
      >
        <h2 className="font-display text-lg text-white tracking-wide mb-3 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[var(--verde)]" />
          MLS ALLOCATION PROGRESSION (CBA 2021-2028)
        </h2>
        <div className="bg-[var(--obsidian-light)] border border-[var(--obsidian-lighter)] rounded-xl p-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-white/50 text-xs">
                <th className="text-left py-2 px-2">Year</th>
                <th className="text-right py-2 px-2">GAM</th>
                <th className="text-right py-2 px-2">TAM</th>
                <th className="text-right py-2 px-2">Total</th>
                <th className="text-right py-2 px-2">Max Cap Hit</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(MLS_ALLOCATION_BY_YEAR)
                .sort(([a], [b]) => Number(b) - Number(a))
                .map(([year, data]) => (
                <tr 
                  key={year} 
                  className={`border-t border-white/5 ${year === '2026' ? 'bg-[var(--verde)]/10' : ''}`}
                >
                  <td className={`py-2 px-2 font-medium ${year === '2026' ? 'text-[var(--verde)]' : 'text-white/70'}`}>
                    {year} {year === '2026' && <span className="text-[10px] bg-[var(--verde)]/30 px-1 rounded ml-1">CURRENT</span>}
                  </td>
                  <td className="text-right py-2 px-2 text-purple-400">{formatSalary(data.gam)}</td>
                  <td className="text-right py-2 px-2 text-blue-400">{formatSalary(data.tam)}</td>
                  <td className="text-right py-2 px-2 text-white">{formatSalary(data.gam + data.tam)}</td>
                  <td className="text-right py-2 px-2 text-white/50">
                    {year === '2027' && '$883K'}
                    {year === '2026' && '$803K'}
                    {year === '2025' && '$744K'}
                    {year === '2024' && '$684K'}
                    {year === '2023' && '$651K'}
                    {year === '2022' && '$613K'}
                    {year === '2021' && '$613K'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-white/40 mt-3 flex items-center gap-1.5">
            <Info className="h-3 w-3" />
            GAM increases each year while TAM decreases per CBA (Feb 2021 - Jan 2028). GAM no longer expires as of 1/14/25.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

