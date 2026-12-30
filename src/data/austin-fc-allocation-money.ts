/**
 * Austin FC GAM & TAM Transaction History
 * 
 * This document tracks verified General Allocation Money (GAM) and 
 * Targeted Allocation Money (TAM) transactions for Austin FC.
 * 
 * OFFICIAL SOURCES:
 * - MLS 2025 GAM Publication: https://www.mlssoccer.com/news/mls-publishes-2025-general-allocation-money-gam-available-to-clubs
 * - Austin FC Press Releases: https://www.austinfc.com/news/
 * - Transfermarkt: https://www.transfermarkt.us/austin-fc/alletransfers/verein/72309
 * 
 * VERIFIED 2025 GAM (as of Dec 10, 2024): $3,162,071
 * Source: MLS Official Publication
 * 
 * Last Updated: August 26, 2026 (secondary transfer window close)
 */

// ============================================================================
// MLS ALLOCATION MONEY BY YEAR (FROM CBA)
// ============================================================================

export const MLS_ALLOCATION_BY_YEAR = {
  2021: { gam: 1_525_000, tam: 2_800_000 },
  2022: { gam: 1_625_000, tam: 2_800_000 },
  2023: { gam: 1_900_000, tam: 2_720_000 },
  2024: { gam: 2_585_000, tam: 2_400_000 },
  2025: { gam: 2_930_000, tam: 2_225_000 },  // Per MLS official publication
  2026: { gam: 3_280_000, tam: 2_125_000 },
  2027: { gam: 3_921_000, tam: 2_025_000 },
};

// ============================================================================
// OFFICIAL MLS GAM BALANCES (VERIFIED)
// Source: https://www.mlssoccer.com/news/mls-publishes-2025-general-allocation-money-gam-available-to-clubs
// Published: December 19, 2024 (as of Dec 10, 2024)
// ============================================================================

export const MLS_OFFICIAL_GAM_2025 = {
  // All MLS clubs' verified GAM entering 2025 season
  'Atlanta United': 6_503_478,
  'Austin FC': 3_162_071,  // ⭐ VERIFIED
  'Chicago Fire FC': 2_931_721,
  'FC Cincinnati': 4_225_000,
  'Columbus Crew': 3_173_205,
  'Charlotte FC': 2_976_404,
  'Colorado Rapids': 3_980_215,
  'D.C. United': 3_383_240,
  'FC Dallas': 4_482_846,
  'Houston Dynamo FC': 2_063_538,
  'LAFC': 3_770_022,
  'LA Galaxy': 2_416_000,
  'Inter Miami CF': 3_300_159,
  'Minnesota United FC': 4_547_572,
  'CF Montréal': 2_948_106,
  'New England Revolution': 5_585_931,
  'Nashville SC': 2_512_683,
  'New York City FC': 3_285_135,
  'New York Red Bulls': 3_879_130,
  'Orlando City SC': 3_990_312,
  'Philadelphia Union': 4_220_769,
  'Portland Timbers': 2_767_783,
  'Real Salt Lake': 4_133_765,
  'San Diego FC': 5_095_000,  // Expansion bonus
  'Seattle Sounders FC': 4_215_203,
  'San Jose Earthquakes': 3_550_810,
  'St. Louis CITY SC': 5_306_579,
  'Sporting Kansas City': 3_390_955,
  'Toronto FC': 3_318_648,
  'Vancouver Whitecaps FC': 3_658_458,
};

// Austin FC specific - VERIFIED STARTING POINTS
export const AUSTIN_FC_VERIFIED_GAM_2025 = {
  amount: 3_162_071,
  asOfDate: '2024-12-10',
  source: 'https://www.mlssoccer.com/news/mls-publishes-2025-general-allocation-money-gam-available-to-clubs',
  note: 'Official starting GAM for 2025 season before any 2025 transactions',
};

/**
 * AUSTIN FC GAM STATUS - JANUARY 2026
 * Source: Matthew Doyle / Armchair Analyst
 * https://tacticsfreezone.substack.com/p/figuring-out-roughly-how-much-gam
 * Published: January 15, 2026
 * 
 * This is the most up-to-date verified GAM position for Austin FC!
 */
export const AUSTIN_FC_GAM_JAN_2026 = {
  // As of September 2025 (MLS official update)
  rolledOverFromSept2025: 44_636,
  
  // Transactions since September 2025:
  transactions: {
    clevelandToSKC: +50_000,       // Stefan Cleveland trade (GAM received)
    rosalesToMinnesota: 0,          // Joseph Rosales acquisition - was CASH ($1.5M), not GAM!
    nelsonToVancouver: -700_000,    // Jayden Nelson acquisition (2026 GAM sent OUT)
  },
  
  // Current rolled-over GAM (before 2026 annual allocation)
  currentRolledOver: 44_636 + 50_000 - 700_000, // = -$605,364 (NEGATIVE, but better than before!)
  
  // 2026 additions NOT yet counted:
  notYetCounted: {
    annualGAM2026: 3_280_000,           // Every team gets this
    rosterModelGAM: 0,                   // If 2/4/GAM build, could get up to $2M more
    playoffMissBonus: 0,                 // "You suck!" allocation (small)
    thirdDPDistribution: 0,              // $0 - using all 3 DP slots (Vazquez, Uzuni, Torres)
    bukariSaleGAM: 0,                   // $0! Sold at LOSS (€5.5M vs €8M acquisition) - no GAM generated
  },
  
  // Discretionary TAM (separate from GAM)
  discretionaryTAM2026: 2_125_000,
  
  source: 'https://tacticsfreezone.substack.com/p/figuring-out-roughly-how-much-gam',
  asOfDate: '2026-01-15',
  
  notes: `
    Austin FC's rolled-over GAM is negative due to Nelson trade.
    
    GAM Flow:
    - Rolled over from Sept 2025: $44,636
    - Cleveland trade: +$50,000
    - Rosales trade: $0 (was CASH $1.5M, not GAM!)
    - Nelson trade (2026 GAM OUT): -$700,000
    = Pre-2026 position: -$605,364 (small deficit)

    2026 Additions:
    - Annual GAM allocation: +$3,280,000
    - Third DP distribution: $0 (using all 3 DP slots: Vazquez, Uzuni, Torres)
    - Bukari sale GAM: $0 (sold at loss, no GAM generated)
    - Driussi sale GAM: $0 (DP not eligible for buydown)

    PROJECTED 2026 GAM AVAILABLE:
    -$605K + $3.28M + $0 = ~$2.67M
  `,
};

/**
 * AUSTIN FC 2026 ALLOCATION POSITION - CALCULATED
 * Comprehensive calculation based on all known transactions
 */
export const AUSTIN_FC_2026_ALLOCATION_POSITION = {
  // =====================================================
  // GAM POSITION
  // =====================================================
  gam: {
    // Starting position (rolled over from 2025 + trades)
    // $44,636 + $50K (Cleveland) - $700K (Nelson) = -$605,364
    rolledOverDeficit: -605_364,  // Small deficit due to Nelson trade

    // 2026 Credits
    annualAllocation: 3_280_000,
    thirdDPDistribution: 0,         // $0 - using all 3 DP slots (Vazquez, Uzuni, Torres)
    bukariSaleGAM: 0,               // $0! Sold at LOSS (€5.5M vs €8M acquisition)
    laGalaxyIntlSlot: 240_000,      // +$240K from LA Galaxy international slot trade (Feb 2026)
    rslIntlSlot: 235_000,           // +$235K from Real Salt Lake international slot trade (Jul 1, 2026)
    charlotteIntlSlot: 155_000,     // +$155K from Charlotte FC international slot trade (Sep 3, 2026)
    applewhiteLoan2026: -50_000,    // -$50K to Nashville SC for the Applewhite loan (Sep 2, 2026)
    pereiraTradeGAM2026: 1_400_000, // +$1.4M from CF Montréal in the Dani Pereira trade (Jul 2, 2026)

    // 2026 Debits (already committed)
    nelsonTradeGAM2027: -550_000,   // Owes Vancouver $550K in 2027 GAM

    // Current available GAM (2026)
    // Note: deficit includes Nelson ($700K), but Taylor ($250K) is separate
    taylorTrade2026: -250_000,
    available2026: 3_280_000 + 0 + 0 + 240_000 + 235_000 + 155_000 + 1_400_000 - 605_364 - 250_000 - 50_000, // = $4,404,636

    // Reserved for cap compliance.
    // After the August window the pre-buydown senior charge is $8.12M against a $6.425M
    // budget, so ~$1.70M of buydowns are needed - comfortably inside the $2.125M TAM pool,
    // which means no GAM has to be spent on compliance this year.
    estimatedBuydownsNeeded: 0,     // GAM portion after TAM applied

    // Free GAM after compliance
    freeGAM: 3_280_000 + 0 + 0 + 240_000 + 235_000 + 155_000 + 1_400_000 - 605_364 - 250_000 - 50_000, // = $4,404,636
  },

  // =====================================================
  // CASH FROM PLAYER SALES (NOT ALLOCATION MONEY)
  // =====================================================
  // Tracked separately on purpose: transfer cash goes to ownership, not the GAM pool, so
  // none of it can be used to buy down a budget charge or be traded like GAM.
  cashFromSales2026: {
    wolffToSportingKC: 4_500_000,
    wolffConditional: 3_100_000,
    nelsonToBolton: 1_100_000,
    nelsonConditional: 1_225_000,
    guaranteedTotal: 4_500_000 + 1_100_000,          // = $5,600,000
    maxWithConditionals: 4_500_000 + 3_100_000 + 1_100_000 + 1_225_000, // = $9,925,000
    note: 'Both August 2026 sales retain a sell-on percentage on any future transfer.',
  },

  // =====================================================
  // TAM POSITION
  // =====================================================
  tam: {
    annualAllocation: 2_125_000,

    // TAM is used first for buydowns (use-it-or-lose-it).
    // The Wolff ($200K U22 charge) and Nelson ($414K) departures cut the required buydown
    // from ~$2.44M to ~$1.70M, so TAM now covers all of it on its own.
    estimatedBuydownsUsed: 1_700_000,

    // Available for new signings
    available: 2_125_000 - 1_700_000, // = $425,000
  },

  // =====================================================
  // COMBINED FLEXIBILITY
  // =====================================================
  combined: {
    // For new signings (after cap compliance)
    // GAM: $3.28M + $0.24M LA Galaxy + $0.235M RSL + $0.155M Charlotte + $1.4M Pereira - $0.6M deficit - $0.25M Taylor - $0.05M Applewhite = $4.40M
    freeGAM: 4_404_636,
    freeTAM: 425_000,
    totalFlexibility: 4_404_636 + 425_000, // = $4,829,636

    // For trades
    tradeableGAM: 4_404_636,  // GAM is tradeable
    tradeableTAM: 0,          // TAM cannot be traded
  },

  // =====================================================
  // FUTURE OBLIGATIONS
  // =====================================================
  futureObligations: {
    '2027': {
      // Survives the Bolton sale - Austin owes this from the original Vancouver acquisition
      nelsonGAMToVancouver: 550_000,
      taylorConditionalToMiami: 50_000,
      elliottGAMToChicago: 500_000,      // $250K in January + $250K in July
      intlSlotsGAMToNewEngland: 600_000,
      vanHornGAMToColorado: 100_000,
      nwobodoGAMToCincinnati: 400_000,  // $250K Sprint Season + $150K 2027-28 season
    },
    '2028': {
      vanHornGAMToColorado: 100_000,
    },
  },

  // =====================================================
  // ASSUMPTIONS & NOTES
  // =====================================================
  assumptions: [
    'Bukari sale: $0 GAM (sold at loss - €5.5M vs €8M acquisition)',
    'Nelson sale to Bolton: $0 GAM on the same basis ($1.25M GAM acquisition cost vs $1.1M guaranteed fee)',
    'Wolff sale to Sporting KC: $0 GAM - intra-MLS cash trade, proceeds go to ownership',
    'Driussi sale: $0 GAM (DP not eligible to be bought down)',
    'TAM used first for buydowns before GAM',
    'Buydowns needed are calculated from the current roster in allocation-calculator.ts',
    'Third DP distribution: $0 (using all 3 DP slots)',
    'Model A (3 DPs + 3 U22) assumed - no $2M U22 model bonus',
    'Only 1 U22 slot is filled after the Wolff sale and the Dubersarsky loan',
  ],

  lastUpdated: '2026-12-30',
  sources: [
    'https://tacticsfreezone.substack.com/p/figuring-out-roughly-how-much-gam',
    'https://www.austinfc.com/news/',
    'https://www.mlssoccer.com/about/roster-rules-and-regulations',
  ],
};

/**
 * AUSTIN FC 2027 ALLOCATION POSITION - PROJECTED
 * Based on CBA allocations and known future obligations
 */
export const AUSTIN_FC_2027_ALLOCATION_POSITION = {
  // =====================================================
  // GAM POSITION (PROJECTED)
  // =====================================================
  gam: {
    // Annual allocation per CBA
    annualAllocation: 3_921_000,
    thirdDPDistribution: 250_000,   // Estimated - depends on roster build

    // Carried over from 2026. GAM rolls over year to year (unlike TAM), and with the
    // secondary window closed there is little left to spend it on in 2026, so nearly all of
    // the $4.40M of free 2026 GAM should carry.
    estimatedCarryover: 4_404_636,

    // 2027 Credits from prior trades
    pereiraTradeGAM2027: 700_000,   // +$700K from CF Montréal in the Dani Pereira trade

    // 2027 Debits (already committed from previous trades)
    nelsonGAMToVancouver: -550_000,
    taylorConditionalToMiami: -50_000,
    elliottGAMToChicago: -500_000,
    intlSlotsGAMToNewEngland: -600_000,
    vanHornGAMToColorado: -100_000,
    nwobodoGAMToCincinnati: -400_000,

    // Gross available (before buydowns)
    grossAvailable: 3_921_000 + 250_000 + 4_404_636 + 700_000 - 550_000 - 50_000 - 500_000 - 600_000 - 100_000 - 400_000, // = $7,075,636

    // Estimated for cap compliance (will vary based on roster)
    estimatedBuydownsNeeded: 1_500_000,

    // Free GAM after compliance
    freeGAM: 3_921_000 + 250_000 + 4_404_636 + 700_000 - 550_000 - 50_000 - 500_000 - 600_000 - 100_000 - 400_000 - 1_500_000, // = $5,575,636
  },
  
  // =====================================================
  // TAM POSITION (PROJECTED)
  // =====================================================
  tam: {
    annualAllocation: 2_025_000,
    
    // TAM is use-it-or-lose-it, so no carryover
    estimatedBuydownsUsed: 1_500_000,
    
    available: 2_025_000 - 1_500_000, // = $525,000
  },
  
  // =====================================================
  // COMBINED FLEXIBILITY (PROJECTED)
  // =====================================================
  combined: {
    freeGAM: 5_575_636,
    freeTAM: 525_000,
    totalFlexibility: 5_575_636 + 525_000, // = $6,100,636

    tradeableGAM: 5_575_636,
    tradeableTAM: 0,
  },

  // =====================================================
  // KEY NOTES
  // =====================================================
  notes: [
    'GAM allocation increases to $3.92M in 2027 (up from $3.28M)',
    'TAM allocation decreases to $2.03M in 2027 (down from $2.13M)',
    'Receives $700K GAM from CF Montréal (Pereira trade)',
    'Must pay $550K GAM to Vancouver (Nelson trade) - the Bolton sale does not cancel this',
    'Must pay $50K conditional GAM to Miami (Taylor trade)',
    'Must pay $500K GAM to Chicago (Elliott trade): $250K in January, $250K in July',
    'Must pay $600K GAM to New England for two international slots',
    'Must pay $100K GAM to Colorado (Van Horn trade), plus $100K in 2028 and up to $125K conditional',
    'Must pay $400K GAM to Cincinnati (Nwobodo trade): $250K in the 2027 Sprint Season, $150K in 2027-28, plus up to $500K conditional',
    'Separate from GAM: up to $4.325M of conditional CASH from the Wolff and Nelson sales',
    'CBA expires Jan 31, 2028 - 2027 is final full year under current rules',
  ],

  lastUpdated: '2026-12-30',
};

// ============================================================================
// MLS ALLOCATION MONEY BASICS
// ============================================================================

export const MLS_ALLOCATION_RULES = {
  // Annual allocation amounts vary by year (see MLS_ALLOCATION_BY_YEAR)
  // 2026 figures:
  annualTAM: 2_125_000,  // Targeted Allocation Money - decreasing each year
  annualGAM: 3_280_000,  // General Allocation Money - increasing each year
  
  /**
   * HOW GAM IS GENERATED
   * Source: https://www.mlssoccer.com/news/mls-publishes-2025-general-allocation-money-gam-available-to-clubs
   */
  gamSources: [
    'Annual league allocation ($2.93M in 2025)',
    'Up to $3M from eligible transfer revenue converted to GAM',
    'Via trade with another MLS club',
    'Qualifying for CONCACAF Champions Cup',
    'Failing to qualify for MLS Cup Playoffs (consolation)',
    'Third Designated Player charge distribution',
    'Having a player selected in MLS Expansion Draft',
    'U22 Initiative Roster Construction Path (up to $2M extra)',
  ],
  
  // How TAM is generated
  tamSources: [
    'Annual league allocation',
    'Cannot be traded between clubs (per official rules)',
  ],
  
  /**
   * HOW GAM CAN BE USED
   * Source: Official MLS GAM publication
   */
  gamUses: {
    // 1. Buy down salary budget charge
    salaryBuydown: {
      description: 'Buy down a player\'s Salary Budget Charge below the max ($743,750 in 2025)',
      minBuydownTo: 150_000,  // Can buy down to lesser of 50% or $150K
      example: 'Player has $450K charge, use $300K GAM → charge becomes $150K',
    },
    
    // 2. Buy down loan or transfer fee (100%!)
    transferFeeBuydown: {
      description: 'Buy down 100% of a loan or transfer fee',
      percentage: 1.0,  // Can cover entire fee!
      example: 'Club pays $500K transfer fee, applies $500K GAM → no cap impact',
      note: 'This is how GAM is used to PAY for incoming transfers within MLS',
    },
    
    // 3. Sign homegrown players
    homegrownSigning: {
      description: 'Use up to $200K GAM to sign Homegrown Players to first MLS contract',
      maxAmount: 200_000,
      allowsSupplementalRoster: true,
    },
    
    // 4. Trades
    trades: {
      canAcquire: [
        'Players',
        'International roster slots',
        'SuperDraft Priority',
        'Discovery Priority',
        'Homegrown Player priority',
        'Draft position (SuperDraft, Re-Entry, Waivers)',
      ],
      example: 'Montréal acquired Marshall-Rutty for $850K GAM ($450K 2024 + $400K 2025) + conditions',
    },
  },
  
  // Important rule changes
  ruleChanges: {
    gamExpiration: 'GAM no longer expires as of January 14, 2025 (except U22 Initiative GAM)',
    tamTrading: 'TAM cannot be traded between clubs',
    rollover: 'Unused GAM rolls over to next season',
    maxTransferGAM: 'Up to $3M from eligible transfer revenue can be converted to GAM',
  },
};

// ============================================================================
// TRANSACTION TYPES
// ============================================================================

export type TransactionType =
  | 'GAM_RECEIVED'
  | 'GAM_SPENT'
  | 'GAM_TRADED_OUT'
  | 'GAM_TRADED_IN'
  | 'TAM_RECEIVED'
  | 'TAM_SPENT'
  | 'TAM_TRADED_OUT'
  | 'TAM_TRADED_IN'
  | 'PLAYER_SALE_GAM'      // GAM from selling player abroad
  | 'BUYDOWN'
  | 'TRANSFER_FEE_PAID'    // Cash transfer fee paid (doesn't affect GAM)
  | 'TRANSFER_FEE_RECEIVED'; // Cash transfer fee received (goes to ownership, NOT the GAM pool)

export interface AllocationTransaction {
  id: string;
  date: string;             // When the GAM/TAM is allocated (the year it applies to)
  tradeDate?: string;       // When the trade actually happened (for multi-year deals)
  type: TransactionType;
  amount: number | null;  // null if undisclosed
  conditionalAmount?: number;  // additional conditional GAM
  conditionalTerms?: string;  // what triggers the conditional amount
  amountEstimated: boolean;
  description: string;
  relatedPlayer?: string;
  counterparty?: string;  // Other MLS team or 'MLS League Office'
  source: string;  // URL to official source
  notes?: string;
  verified: boolean;
}

// ============================================================================
// AUSTIN FC VERIFIED ALLOCATION HISTORY
// All transactions below have official sources
// ============================================================================

export const austinFCAllocationHistory: AllocationTransaction[] = [
  // ============================================================================
  // ANNUAL ALLOCATIONS (From MLS CBA - amounts vary by year!)
  // 
  // NOTE: For UI display, we filter to show only 2024+ transactions.
  // Historical data (2021-2023) is kept for reference but the MLS Official
  // GAM Publication ($3,162,071 entering 2025) is our authoritative baseline.
  // ============================================================================
  
  // 2021 - Austin FC's first year
  {
    id: '2021-gam-annual',
    date: '2021-03-01',
    type: 'GAM_RECEIVED',
    amount: 1_525_000,
    amountEstimated: false,
    description: 'Annual GAM allocation from MLS (2021 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  {
    id: '2021-tam-annual',
    date: '2021-03-01',
    type: 'TAM_RECEIVED',
    amount: 2_800_000,
    amountEstimated: false,
    description: 'Annual TAM allocation from MLS (2021 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  
  // 2022
  {
    id: '2022-gam-annual',
    date: '2022-03-01',
    type: 'GAM_RECEIVED',
    amount: 1_625_000,
    amountEstimated: false,
    description: 'Annual GAM allocation from MLS (2022 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  {
    id: '2022-tam-annual',
    date: '2022-03-01',
    type: 'TAM_RECEIVED',
    amount: 2_800_000,
    amountEstimated: false,
    description: 'Annual TAM allocation from MLS (2022 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  
  // 2023
  {
    id: '2023-gam-annual',
    date: '2023-03-01',
    type: 'GAM_RECEIVED',
    amount: 1_900_000,
    amountEstimated: false,
    description: 'Annual GAM allocation from MLS (2023 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  {
    id: '2023-tam-annual',
    date: '2023-03-01',
    type: 'TAM_RECEIVED',
    amount: 2_720_000,
    amountEstimated: false,
    description: 'Annual TAM allocation from MLS (2023 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  
  // 2024
  {
    id: '2024-gam-annual',
    date: '2024-03-01',
    type: 'GAM_RECEIVED',
    amount: 2_585_000,  // 2024 CBA amount - big jump
    amountEstimated: false,
    description: 'Annual GAM allocation from MLS (2024 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  {
    id: '2024-tam-annual',
    date: '2024-03-01',
    type: 'TAM_RECEIVED',
    amount: 2_400_000,  // 2024 CBA amount
    amountEstimated: false,
    description: 'Annual TAM allocation from MLS (2024 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  
  // 2025
  {
    id: '2025-gam-annual',
    date: '2025-03-01',
    type: 'GAM_RECEIVED',
    amount: 2_930_000,  // 2025 CBA amount
    amountEstimated: false,
    description: 'Annual GAM allocation from MLS (2025 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  {
    id: '2025-tam-annual',
    date: '2025-03-01',
    type: 'TAM_RECEIVED',
    amount: 2_225_000,  // 2025 CBA amount
    amountEstimated: false,
    description: 'Annual TAM allocation from MLS (2025 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  
  // 2026
  {
    id: '2026-gam-annual',
    date: '2026-03-01',  // Use March to avoid timezone issues with Jan 1
    type: 'GAM_RECEIVED',
    amount: 3_280_000,  // 2026 CBA amount
    amountEstimated: false,
    description: 'Annual GAM allocation from MLS (2026 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  {
    id: '2026-tam-annual',
    date: '2026-03-01',  // Use March to avoid timezone issues with Jan 1
    type: 'TAM_RECEIVED',
    amount: 2_125_000,  // 2026 CBA amount
    amountEstimated: false,
    description: 'Annual TAM allocation from MLS (2026 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  
  // 2027 (Final year of current CBA)
  {
    id: '2027-gam-annual',
    date: '2027-03-01',
    type: 'GAM_RECEIVED',
    amount: 3_921_000,  // 2027 CBA amount - highest GAM year
    amountEstimated: false,
    description: 'Annual GAM allocation from MLS (2027 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  {
    id: '2027-tam-annual',
    date: '2027-03-01',
    type: 'TAM_RECEIVED',
    amount: 2_025_000,  // 2027 CBA amount - lowest TAM year
    amountEstimated: false,
    description: 'Annual TAM allocation from MLS (2027 CBA rate)',
    counterparty: 'MLS League Office',
    source: 'MLS Roster Rules',
    verified: true,
  },
  
  // ============================================================================
  // TAM/GAM BUYDOWNS (ESTIMATES)
  // 
  // ⚠️ IMPORTANT: These are ESTIMATES based on roster data and cap math.
  // Exact buydown allocations are not publicly disclosed by MLS.
  // 
  // KEY CONCEPT: Total Budget Charge must be under Salary Budget!
  // - Salary Budget (2026): $6,425,000
  // - If total budget charge exceeds this, must use TAM/GAM to buy down
  // - TAM/GAM reduces individual player's budget charge (not their actual salary)
  // 
  // Source: The North End Podcast Spreadsheet + MLS roster compliance math
  // ============================================================================
  
  // --- 2026 BUYDOWNS (ESTIMATED) ---
  // Budget charge $8.86M vs $6.42M budget = $2.44M buydowns needed
  {
    id: '2026-tam-buydowns-est',
    date: '2026-03-01',
    type: 'TAM_SPENT',
    amount: 2_000_000,
    amountEstimated: true,
    description: '2026 TAM buydowns (ESTIMATE)',
    counterparty: 'Salary Buydowns',
    source: 'Estimated: $8.86M charge - $6.42M budget = $2.44M needed',
    notes: 'TAM used first (use-it-or-lose-it), then GAM for remainder',
    verified: false,
  },
  {
    id: '2026-gam-buydowns-est',
    date: '2026-03-01',
    type: 'GAM_SPENT',
    amount: 440_000,
    amountEstimated: true,
    description: '2026 GAM buydowns (ESTIMATE)',
    counterparty: 'Salary Buydowns',
    source: 'Estimated: $2.44M total - $2.0M TAM = $0.44M GAM needed',
    notes: 'GAM supplements TAM for cap compliance',
    verified: false,
  },
  
  // TODO: Add 2024 and 2025 buydown estimates when we have more detailed data
  // Historical buydowns are already accounted for in the MLS official GAM baseline

  // ============================================================================
  // VERIFIED TRANSACTIONS FROM OFFICIAL PRESS RELEASES
  // ============================================================================
  
  // Discovery Rights Trade with Minnesota United
  {
    id: '2022-minnesota-discovery-rights',
    date: '2022-01-01',
    type: 'GAM_TRADED_IN',
    amount: 50_000,
    amountEstimated: false,
    description: 'GAM received (2022) in trade of discovery rights to Kervin Arriaga',
    counterparty: 'Minnesota United FC',
    source: 'https://www.austinfc.com/news/austin-fc-trades-for-general-allocation-money',
    verified: true,
  },
  {
    id: '2023-minnesota-discovery-rights',
    date: '2023-01-01',
    type: 'GAM_TRADED_IN',
    amount: 50_000,
    amountEstimated: false,
    description: 'GAM received (2023) in trade of discovery rights to Kervin Arriaga',
    counterparty: 'Minnesota United FC',
    source: 'https://www.austinfc.com/news/austin-fc-trades-for-general-allocation-money',
    verified: true,
  },
  
  // Adam Lundkvist Trade from Houston
  {
    id: '2023-houston-lundkvist-2023gam',
    date: '2023-01-01',
    type: 'GAM_TRADED_OUT',
    amount: 300_000,
    amountEstimated: false,
    description: 'GAM sent (2023) to Houston in Adam Lundkvist trade',
    relatedPlayer: 'Adam Lundkvist',
    counterparty: 'Houston Dynamo FC',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-defender-adam-lundkvist-in-trade-with-houston-dynamo-fc',
    verified: true,
  },
  {
    id: '2024-houston-lundkvist-2024gam',
    date: '2024-01-01',
    type: 'GAM_TRADED_OUT',
    amount: 200_000,
    amountEstimated: false,
    description: 'GAM sent (2024) to Houston in Adam Lundkvist trade',
    relatedPlayer: 'Adam Lundkvist',
    counterparty: 'Houston Dynamo FC',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-defender-adam-lundkvist-in-trade-with-houston-dynamo-fc',
    verified: true,
  },
  
  // Diego Fagundez Trade to LA Galaxy
  {
    id: '2023-fagundez-la-galaxy',
    date: '2023-08-01',
    type: 'GAM_TRADED_IN',
    amount: 300_000,
    conditionalAmount: 600_000,
    conditionalTerms: 'Performance-based conditions',
    amountEstimated: false,
    description: 'GAM received in Diego Fagundez trade to LA Galaxy (guaranteed $300K 2023, up to $900K total)',
    relatedPlayer: 'Diego Fagundez',
    counterparty: 'LA Galaxy',
    source: 'https://www.austinfc.com/news/austin-fc-trades-diego-fagundez-to-la-galaxy-for-memo-rodriguez-and-general-allo',
    notes: 'Also received Memo Rodríguez in this trade',
    verified: true,
  },
  
  // U22 Initiative + International Slot Trade
  {
    id: '2024-u22-initiative-gam',
    date: '2024-01-01',
    type: 'GAM_RECEIVED',
    amount: 1_075_000,
    amountEstimated: false,
    description: 'GAM acquired via U22 Initiative participation and International Slot trade with Atlanta United',
    counterparty: 'MLS / Atlanta United',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-1-075-000-in-general-allocation-money',
    notes: 'Part of this was used to buy down Alex Ring contract',
    verified: true,
  },
  
  // International Slot Trade with New England
  {
    id: '2024-new-england-intl-slot-2024',
    date: '2024-01-01',
    type: 'GAM_TRADED_IN',
    amount: 75_000,
    amountEstimated: false,
    description: 'GAM received (2024) in International Roster Slot trade with New England',
    counterparty: 'New England Revolution',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-125-000-in-general-allocation-money-from-new-england',
    verified: true,
  },
  {
    id: '2025-new-england-intl-slot-2025',
    date: '2025-01-01',
    type: 'GAM_TRADED_IN',
    amount: 50_000,
    amountEstimated: false,
    description: 'GAM received (2025) in International Roster Slot trade with New England',
    counterparty: 'New England Revolution',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-125-000-in-general-allocation-money-from-new-england',
    verified: true,
  },
  
  // SuperDraft 2024 Trade with Colorado
  {
    id: '2024-superdraft-colorado',
    date: '2024-01-01',
    type: 'GAM_TRADED_IN',
    amount: 250_000,
    amountEstimated: false,
    description: 'GAM received from Colorado in SuperDraft 2024 trade (traded draft pick for GAM + pick)',
    relatedPlayer: 'Bryant Farkarlun',
    counterparty: 'Colorado Rapids',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-gam-and-selects-bryant-farkarlun-in-mls-superdraft-2024',
    verified: true,
  },
  
  // Robert Taylor Trade from Inter Miami
  {
    id: '2025-taylor-miami-2025gam',
    date: '2025-01-01',
    type: 'GAM_TRADED_OUT',
    amount: 450_000,
    amountEstimated: false,
    description: 'GAM sent (2025) to Inter Miami in Robert Taylor trade',
    relatedPlayer: 'Robert Taylor',
    counterparty: 'Inter Miami CF',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-robert-taylor-in-trade-with-inter-miami-cf',
    verified: true,
  },

  // International Roster Slot Trade with LA Galaxy (2026)
  {
    id: '2026-la-galaxy-intl-slot',
    date: '2026-02-01',
    type: 'GAM_TRADED_IN',
    amount: 240_000,
    amountEstimated: false,
    description: 'GAM received from LA Galaxy in exchange for 2026 international roster slot',
    counterparty: 'LA Galaxy',
    source: 'https://www.austinfc.com/news/',
    verified: true,
  },
  // International Roster Slot Trade with Real Salt Lake (July 1, 2026)
  {
    id: '2026-rsl-intl-slot',
    date: '2026-07-01',
    tradeDate: '2026-07-01',
    type: 'GAM_TRADED_IN',
    amount: 235_000,
    amountEstimated: false,
    description: 'GAM received from Real Salt Lake in exchange for a 2026 international roster slot',
    counterparty: 'Real Salt Lake',
    source: 'https://www.austinfc.com/news/austin-fc-trades-international-slot-to-real-salt-lake',
    notes: 'Press release: Austin regains the international roster slot "at the conclusion of the 2026 season", so the slot is out for the rest of 2026.',
    verified: true,
  },
  {
    id: '2026-taylor-miami-2026gam',
    date: '2026-03-01',
    tradeDate: '2025-01-09',  // Actual trade date
    type: 'GAM_TRADED_OUT',
    amount: 250_000,
    amountEstimated: false,
    description: 'GAM sent (2026) to Inter Miami in Robert Taylor trade',
    relatedPlayer: 'Robert Taylor',
    counterparty: 'Inter Miami CF',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-robert-taylor-in-trade-with-inter-miami-cf',
    verified: true,
  },
  
  // Stefan Cleveland Trade to Sporting Kansas City (2025)
  // Source: Matthew Doyle / Armchair Analyst
  {
    id: '2025-cleveland-to-skc',
    date: '2025-12-01',
    type: 'GAM_TRADED_IN',
    amount: 50_000,
    amountEstimated: false,
    description: 'GAM received from Sporting KC for Stefan Cleveland trade',
    relatedPlayer: 'Stefan Cleveland',
    counterparty: 'Sporting Kansas City',
    source: 'https://tacticsfreezone.substack.com/p/figuring-out-roughly-how-much-gam',
    verified: true,
  },
  
  // Joseph Rosales Trade from Minnesota United (Dec 2025)
  // IMPORTANT CLARIFICATION on cash trades per 2025 MLS rules:
  // - Cash trades do NOT reduce GAM pool (Minnesota gets cash, not GAM from us)
  // - BUT cash IS amortized over contract and ADDED to player's budget charge!
  // - $1.5M / 3.5 years = ~$428K/year amortized onto Rosales's cap hit
  // - This means he needs ~$428K TAM to buy down to just his salary
  // Source: https://www.austinfc.com/news/austin-fc-trades-for-joseph-rosales
  // This entry tracks GAM only - see roster file for cap impact
  
  // Jayden Nelson Trade from Vancouver (Dec 18, 2025)
  // Note: Date set to 2026-03-01 because this is 2026 GAM being traded
  {
    id: '2026-nelson-vancouver-2026gam',
    date: '2026-03-01',  // 2026 GAM allocation year
    tradeDate: '2025-12-18',  // Actual trade date
    type: 'GAM_TRADED_OUT',
    amount: 700_000,
    amountEstimated: false,
    description: 'GAM sent (2026) to Vancouver in Jayden Nelson trade',
    relatedPlayer: 'Jayden Nelson',
    counterparty: 'Vancouver Whitecaps FC',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-winger-jayden-nelson-in-trade-with-vancouver',
    notes: 'Also sent $550K in 2027 GAM and 2026 MLS SuperDraft First Round pick. Vancouver retains sell-on percentage.',
    verified: true,
  },
  
  // ============================================================================
  // OUTGOING INTERNATIONAL TRANSFERS → GAM
  // Per MLS rules, clubs receive GAM from player sales abroad!
  // Source: https://www.transfermarkt.us/austin-fc/alletransfers/verein/72309
  // ============================================================================
  
  // ============================================================================
  // SEBASTIÁN DRIUSSI SALE (Jan 2025 - Largest in club history!)
  // Source: https://www.transfermarkt.us/sebastian-driussi/profil/spieler/294853
  // 
  // ACTUAL TRANSFERMARKT DATA:
  // - Acquired from Zenit (Jul 2021): €6.40m (~$7.5M USD)
  // - Sold to River Plate (Jan 2025): €9.75m (~$11.4M USD)
  // 
  // ⚠️ CRITICAL: DRIUSSI WAS NOT ELIGIBLE TO BE BOUGHT DOWN!
  // 
  // MLS Rule: "If the DP is NOT eligible to be bought down, then that 
  // former club CANNOT convert the transfer fee into GAM at all."
  // 
  // Driussi's guaranteed compensation was ~$4.7M.
  // Even with max TAM ($2.1M), his charge would be ~$2.6M - still way
  // above the DP threshold (~$683K). He could NEVER be bought down.
  // 
  // Therefore: $0 GAM from Driussi sale.
  // ============================================================================
  // {
  //   id: '2024-driussi-sale-gam',
  //   date: '2025-01-17',
  //   type: 'PLAYER_SALE_GAM',
  //   amount: 0,  // DP not eligible to be bought down = $0 GAM
  //   description: 'NO GAM - Driussi was not eligible to be bought down (salary too high)',
  //   relatedPlayer: 'Sebastián Driussi',
  //   notes: 'Per MLS rules, DPs not eligible for buydown cannot generate GAM from sales.',
  // },

  // OSMAN BUKARI SALE (2025/26 Season) - NO GAM GENERATED
  // Sold to Widzew Lodz (Poland) for €5.50m, but acquired for €8M
  // NET RESULT: LOSS of ~€2.5M = $0 GAM (DP acquisition costs not recouped)
  // Not adding as transaction since it generated no allocation money.
  
  // CECILIO DOMÍNGUEZ - CONTRACT MUTUALLY TERMINATED (July 2022)
  // NOT a sale - no transfer fee, no GAM generated
  // Source: https://www.austinfc.com/news/austin-fc-cecilio-dominguez-mutually-agree-to-terminate-contract
  {
    id: '2027-nelson-vancouver-2027gam',
    date: '2027-03-01',
    tradeDate: '2025-12-18',  // Actual trade date
    type: 'GAM_TRADED_OUT',
    amount: 550_000,
    amountEstimated: false,
    description: 'GAM sent (2027) to Vancouver in Jayden Nelson trade',
    relatedPlayer: 'Jayden Nelson',
    counterparty: 'Vancouver Whitecaps FC',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-winger-jayden-nelson-in-trade-with-vancouver',
    verified: true,
  },
  {
    id: '2027-taylor-miami-conditional',
    date: '2027-01-01',
    tradeDate: '2025-01-09',  // Actual trade date
    type: 'GAM_TRADED_OUT',
    amount: 50_000,
    conditionalTerms: 'Conditional',
    amountEstimated: false,
    description: 'Conditional GAM (2027) to Inter Miami in Robert Taylor trade',
    relatedPlayer: 'Robert Taylor',
    counterparty: 'Inter Miami CF',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-robert-taylor-in-trade-with-inter-miami-cf',
    verified: true,
  },

  // ============================================================================
  // DANI PEREIRA TRADE TO CF MONTRÉAL (July 2, 2026)
  // Austin received GAM across 2026-2027 plus conditional GAM and a
  // sell-on percentage. Split into per-year GAM entries below.
  // ============================================================================
  {
    id: '2026-pereira-montreal-2026gam',
    date: '2026-07-02',  // 2026 GAM allocation year
    tradeDate: '2026-07-02',
    type: 'GAM_TRADED_IN',
    amount: 1_400_000,
    conditionalAmount: 250_000,
    conditionalTerms: 'Conditional GAM based on performance/appearance triggers',
    amountEstimated: false,
    description: 'GAM received (2026) from CF Montréal in Dani Pereira trade',
    relatedPlayer: 'Dani Pereira',
    counterparty: 'CF Montréal',
    source: 'https://www.austinfc.com/news/austin-fc-trades-dani-pereira-to-cf-montreal-for-up-to-2-35-million-in-general-allocation-money',
    notes: 'Also receives $700K in 2027 GAM. Austin retains a sell-on percentage on any future transfer.',
    verified: true,
  },
  {
    id: '2027-pereira-montreal-2027gam',
    date: '2027-03-01',  // 2027 GAM allocation year
    tradeDate: '2026-07-02',
    type: 'GAM_TRADED_IN',
    amount: 700_000,
    amountEstimated: false,
    description: 'GAM received (2027) from CF Montréal in Dani Pereira trade',
    relatedPlayer: 'Dani Pereira',
    counterparty: 'CF Montréal',
    source: 'https://www.austinfc.com/news/austin-fc-trades-dani-pereira-to-cf-montreal-for-up-to-2-35-million-in-general-allocation-money',
    verified: true,
  },

  // ============================================================================
  // SECONDARY WINDOW CLOSE - AUGUST 2026
  //
  // Both August sales brought in CASH, not allocation money, so neither one adds to the
  // GAM pool. That distinction matters: $5.6M of guaranteed proceeds does nothing for cap
  // compliance, which still has to be solved with TAM/GAM.
  // ============================================================================
  {
    id: '2026-wolff-sporting-kc-cash',
    date: '2026-08-26',
    tradeDate: '2026-08-26',
    type: 'TRANSFER_FEE_RECEIVED',
    amount: 4_500_000,
    conditionalAmount: 3_100_000,
    conditionalTerms: 'Performance-based incentives (up to $3.1M), plus a retained sell-on percentage',
    amountEstimated: false,
    description: 'Cash received from Sporting Kansas City in Owen Wolff trade',
    relatedPlayer: 'Owen Wolff',
    counterparty: 'Sporting Kansas City',
    source: 'https://www.austinfc.com/news/austin-fc-receives-up-to-7-6-million-from-sporting-kc-in-trade-for-owen-wolff',
    notes:
      'Sporting KC announced this as a cash trade, so the $4.5M goes to ownership rather than ' +
      'the GAM pool. Wolff also vacates a U22 Initiative slot and $200K of budget charge. ' +
      'Wolff signed through June 2031 with Sporting KC.',
    verified: true,
  },
  {
    id: '2026-nelson-bolton-cash',
    date: '2026-08-26',
    tradeDate: '2026-08-26',
    type: 'TRANSFER_FEE_RECEIVED',
    amount: 1_100_000,
    conditionalAmount: 1_225_000,
    conditionalTerms: 'Additional compensation if certain conditions are met, plus a retained sell-on percentage',
    amountEstimated: false,
    description: 'Transfer fee received from Bolton Wanderers for Jayden Nelson',
    relatedPlayer: 'Jayden Nelson',
    counterparty: 'Bolton Wanderers (EFL Championship)',
    source: 'https://www.austinfc.com/news/austin-fc-transfers-jayden-nelson-to-bolton-wanderers',
    notes:
      'Outbound international sales can generate GAM, but only on a gain. Nelson cost $1.25M ' +
      'in GAM in December 2025 and the guaranteed fee is $1.1M, so this is booked at $0 GAM - ' +
      'the same treatment as the Osman Bukari sale. Conditionals (up to $2.325M total) could ' +
      'flip that. Austin still owes Vancouver $550K in 2027 GAM from the original acquisition.',
    verified: true,
  },

  // ============================================================================
  // SEPTEMBER 2026 AND 2026-27 OFFSEASON
  // ============================================================================
  {
    id: '2026-applewhite-nashville-loan',
    date: '2026-09-02',
    tradeDate: '2026-09-02',
    type: 'GAM_TRADED_OUT',
    amount: 50_000,
    amountEstimated: false,
    description: 'GAM sent (2026) to Nashville SC for the loan of Chris Applewhite',
    relatedPlayer: 'Chris Applewhite',
    counterparty: 'Nashville SC',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-chris-applewhite-on-loan',
    notes: 'Loan runs through June 2027 and includes a purchase option.',
    verified: true,
  },
  {
    id: '2026-charlotte-intl-slot',
    date: '2026-09-03',
    tradeDate: '2026-09-03',
    type: 'GAM_TRADED_IN',
    amount: 155_000,
    amountEstimated: false,
    description: 'GAM received from Charlotte FC in exchange for a 2026 international roster slot',
    counterparty: 'Charlotte FC',
    source: 'https://www.austinfc.com/news/austin-fc-receives-155-000-in-general-allocation-money-in-trade-with-charlotte-fc',
    notes: 'The slot returned to Austin at the conclusion of the 2026 season.',
    verified: true,
  },
  {
    id: '2027-elliott-chicago-january',
    date: '2027-01-01',
    tradeDate: '2026-12-22',
    type: 'GAM_TRADED_OUT',
    amount: 250_000,
    amountEstimated: false,
    description: 'GAM sent (January 2027) to Chicago Fire in Jack Elliott trade',
    relatedPlayer: 'Jack Elliott',
    counterparty: 'Chicago Fire FC',
    source: 'https://www.austinfc.com/news/austin-fc-trades-for-defender-jack-elliott',
    notes: 'First half of $500K in total 2027 GAM.',
    verified: true,
  },
  {
    id: '2027-elliott-chicago-july',
    date: '2027-07-01',
    tradeDate: '2026-12-22',
    type: 'GAM_TRADED_OUT',
    amount: 250_000,
    amountEstimated: false,
    description: 'GAM sent (July 2027) to Chicago Fire in Jack Elliott trade',
    relatedPlayer: 'Jack Elliott',
    counterparty: 'Chicago Fire FC',
    source: 'https://www.austinfc.com/news/austin-fc-trades-for-defender-jack-elliott',
    notes: 'Second half of $500K in total 2027 GAM.',
    verified: true,
  },
  {
    id: '2027-new-england-intl-slots',
    date: '2027-03-01',
    tradeDate: '2026-12-23',
    type: 'GAM_TRADED_OUT',
    amount: 600_000,
    amountEstimated: false,
    description: 'GAM sent (2027) to New England for two international roster slots',
    counterparty: 'New England Revolution',
    source: 'https://www.austinfc.com/news/austin-fc-acquires-two-international-slots-in-trade-with-new-england',
    notes: 'Slots are for the 2027 MLS Sprint Season and bring Austin to 10.',
    verified: true,
  },
  {
    id: '2027-van-horn-colorado',
    date: '2027-03-01',
    tradeDate: '2026-12-26',
    type: 'GAM_TRADED_OUT',
    amount: 100_000,
    amountEstimated: false,
    description: 'GAM sent (2027) to Colorado Rapids for the rights to Matthew Van Horn',
    relatedPlayer: 'Matthew Van Horn',
    counterparty: 'Colorado Rapids',
    source: 'https://www.austinfc.com/news/austin-fc-signs-top-collegiate-talent-matthew-van-horn',
    notes: 'Colorado can also receive up to $125K in conditional GAM if performance targets are met.',
    verified: true,
  },
  {
    id: '2028-van-horn-colorado',
    date: '2028-03-01',
    tradeDate: '2026-12-26',
    type: 'GAM_TRADED_OUT',
    amount: 100_000,
    amountEstimated: false,
    description: 'GAM sent (2028) to Colorado Rapids for the rights to Matthew Van Horn',
    relatedPlayer: 'Matthew Van Horn',
    counterparty: 'Colorado Rapids',
    source: 'https://www.austinfc.com/news/austin-fc-signs-top-collegiate-talent-matthew-van-horn',
    notes: 'Second half of $200K in guaranteed GAM.',
    verified: true,
  },
  {
    id: '2027-nwobodo-cincinnati-sprint',
    date: '2027-01-01',
    tradeDate: '2026-12-30',
    type: 'GAM_TRADED_OUT',
    amount: 250_000,
    amountEstimated: false,
    description: 'GAM sent (2027 Sprint Season) to FC Cincinnati in Obinna Nwobodo trade',
    relatedPlayer: 'Obinna Nwobodo',
    counterparty: 'FC Cincinnati',
    source: 'https://www.austinfc.com/news/austin-fc-trades-for-midfielder-obinna-nwobodo',
    notes: 'Cincinnati can also receive up to $500K in conditional GAM if performance incentives are met.',
    verified: true,
  },
  {
    id: '2027-nwobodo-cincinnati-2027-28',
    date: '2027-07-01',
    tradeDate: '2026-12-30',
    type: 'GAM_TRADED_OUT',
    amount: 150_000,
    amountEstimated: false,
    description: 'GAM sent (2027-28 season) to FC Cincinnati in Obinna Nwobodo trade',
    relatedPlayer: 'Obinna Nwobodo',
    counterparty: 'FC Cincinnati',
    source: 'https://www.austinfc.com/news/austin-fc-trades-for-midfielder-obinna-nwobodo',
    notes: 'Second part of $400K in guaranteed GAM.',
    verified: true,
  },
];

// ============================================================================
// AUSTIN FC TRANSFER HISTORY (From Transfermarkt)
// Source: https://www.transfermarkt.us/austin-fc/alletransfers/verein/72309
// 
// Key insight: Outgoing international transfers generate GAM!
// ============================================================================

export const AUSTIN_FC_TRANSFER_HISTORY = {
  // 2026/27 Season - through the Aug 26, 2026 secondary window close
  // Fees are Transfermarkt's EUR valuations; USD figures come from the club's releases.
  '2026-27': {
    arrivals: [
      { player: 'Przemysław Płacheta', fee: 0, feeEUR: 0, from: 'Oxford United', type: 'Free' },
      { player: 'Jorge Alastuey', fee: 0, feeEUR: 0, from: 'Austin FC II', type: 'Internal promotion' },
    ],
    departures: [
      // Wolff: intra-MLS CASH trade, so no GAM generated despite the size of the fee
      { player: 'Owen Wolff', fee: 4_500_000, feeEUR: 3_850_000, to: 'Sporting Kansas City', type: 'MLS trade (CASH)', gam: 0 },
      { player: 'Dani Pereira', fee: 1_400_000, feeEUR: 1_840_000, to: 'CF Montréal', type: 'MLS trade (GAM)', gam: 1_400_000 },
      // Nelson: sold below his $1.25M GAM acquisition cost, so $0 GAM generated
      { player: 'Jayden Nelson', fee: 1_100_000, feeEUR: 944_000, to: 'Bolton Wanderers', type: 'International', gam: 0 },
      { player: 'Nicolás Dubersarsky', fee: 0, feeEUR: 0, to: 'Club Atlético Tigre', type: 'Loan (through Jun 2027)' },
      { player: 'CJ Fodrey', fee: 0, feeEUR: 0, to: 'Falkirk FC', type: 'Loan (through Jun 2027)' },
      { player: 'Robert Taylor', fee: 0, feeEUR: 0, to: 'Without Club', type: 'Contract buyout' },
    ],
    netTransferRecord: '+€6.63m',
    estimatedGAMFromSales: 1_400_000,  // Pereira only - Wolff was cash, Nelson was a loss
    note:
      'Guaranteed cash in: $4.5M (Wolff) + $1.1M (Nelson) = $5.6M, with up to $4.325M more in ' +
      'conditionals. Only the Pereira trade added GAM.',
  },

  // 2025/26 Season
  '2025-26': {
    arrivals: [
      { player: 'Joseph Rosales', fee: 1_500_000, feeEUR: 1_500_000, from: 'Minnesota United FC', type: 'MLS trade (CASH)' },
      { player: 'Jayden Nelson', fee: 1_250_000, feeEUR: 1_250_000, from: 'Vancouver Whitecaps FC', type: 'MLS trade (GAM)' },
      { player: 'Nicky Beloko', fee: 0, from: 'FC Luzern', type: 'Free' },
      { player: 'Jon Bell', fee: 0, from: 'Seattle Sounders FC', type: 'Free' },
      { player: 'Mateja Djordjević', fee: null, from: 'FK TSC Backa Topola', type: 'Unknown' },
    ],
    departures: [
      // Bukari sold at LOSS - $0 GAM (acquired €8M, sold €5.5M)
      { player: 'Osman Bukari', fee: 5_500_000, feeEUR: 5_500_000, to: 'Widzew Lodz', type: 'International', gam: 0 },
      { player: 'Stefan Cleveland', fee: 43_000, feeEUR: 43_000, to: 'Sporting Kansas City', type: 'MLS trade' },
      { player: 'Nicky Beloko', fee: 0, to: 'FC Lausanne-Sport', type: 'Free' },
      { player: 'Julio Cascante', fee: 0, to: 'Without Club', type: 'Released' },
      { player: 'Diego Rubio', fee: 0, to: 'Without Club', type: 'Released' },
    ],
    netTransferRecord: '+€3.27m',
    estimatedGAMFromSales: 0,
    note: 'Bukari: $0 GAM - sold at LOSS (€5.5M sale vs €8M acquisition)',
  },
  
  // 2024/25 Season
  '2024-25': {
    arrivals: [
      { player: 'Myrto Uzuni', fee: 4_500_000, from: 'Granada CF', type: 'International' },
      { player: 'Osman Bukari', fee: 8_000_000, from: 'FK Crvena zvezda', type: 'International' },
      { player: 'Brandon Vazquez', fee: 7_500_000, from: 'FC Cincinnati', type: 'MLS trade' },
      { player: 'Robert Taylor', fee: 500_000, from: 'Inter Miami CF', type: 'MLS trade (GAM)' },
      { player: 'Dani Pereira', fee: 0, from: 'Orlando City SC', type: 'MLS trade' },
      { player: 'Guilherme Biro', fee: 1_500_000, from: 'Corinthians', type: 'International' },
      { player: 'Jon Gallagher', fee: 0, from: 'Aberdeen FC', type: 'Free' },
    ],
    departures: [
      // Driussi: DP NOT eligible to be bought down (salary ~$4.7M), so $0 GAM
      // Per Transfermarkt: acquired €6.4M (Jul 2021), sold €9.75M (Jan 2025)
      { player: 'Sebastián Driussi', fee: 9_750_000, feeEUR: 9_750_000, to: 'River Plate', type: 'International', gam: 0 },
      { player: 'Alex Ring', fee: 0, to: 'Without Club', type: 'Released' },
      { player: 'Emiliano Rigoni', fee: 0, to: 'Without Club', type: 'Released' },
      { player: 'Gyasi Zardes', fee: 0, to: 'Without Club', type: 'Released' },
    ],
    netTransferRecord: '+€3.35m',  // Driussi sold for profit per Transfermarkt
    estimatedGAMFromSales: 0,
    note: 'Driussi: $0 GAM - DP NOT eligible to be bought down (salary ~$4.7M exceeded buydown limit)',
  },
  
  // 2023/24 Season  
  '2023-24': {
    arrivals: [
      { player: 'Djordje Mihailovic', fee: 6_000_000, from: 'CF Montréal', type: 'MLS trade' },
      { player: 'Emiliano Rigoni', fee: 4_000_000, from: 'EC São Paulo', type: 'International' },
      { player: 'Leo Väisänen', fee: 650_000, from: 'IF Elfsborg', type: 'International' },
    ],
    departures: [
      { player: 'Diego Fagundez', fee: 0, to: 'LA Galaxy', type: 'MLS trade (received GAM)', gam: 900_000 },
      { player: 'Adam Lundqvist', fee: 0, to: 'IF Elfsborg', type: 'End of loan' },
    ],
    estimatedGAMFromSales: 0,
    gamFromMLSTrades: 900_000,
  },
  
  // 2022/23 Season
  '2022-23': {
    arrivals: [
      { player: 'Sebastián Driussi', fee: 6_400_000, feeEUR: 6_400_000, from: 'Zenit St. Petersburg', type: 'International' },
      { player: 'Danny Hoesen', fee: 0, from: 'D.C. United', type: 'Free' },
    ],
    departures: [
      // Domínguez contract mutually terminated July 2022 - NOT a sale, no fee, no GAM
      { player: 'Cecilio Domínguez', fee: 0, to: 'Contract Terminated', type: 'Mutual Termination', gam: 0 },
    ],
    estimatedGAMFromSales: 0,
    note: 'Domínguez contract mutually terminated - no transfer fee, no GAM generated',
  },
};

// ============================================================================
// GAM FROM OUTGOING SALES SUMMARY
// ============================================================================

export const GAM_FROM_PLAYER_SALES = {
  total: 900_000, // Total GAM from player sales/trades
  byYear: {
    2022: 0,         // Domínguez: $0 GAM - contract mutually terminated, not sold
    2023: 900_000,   // Fagundez (MLS trade GAM - traded to LA Galaxy)
    2024: 0,         // Driussi: $0 GAM - DP not eligible to be bought down (salary ~$4.7M)
    2025: 0,         // Bukari: $0 GAM - Sold at LOSS (€5.5M sale vs €8M acquisition)
  },
  note: 'CRITICAL: DPs not eligible for buydown cannot generate GAM. Contract terminations and losses generate $0 GAM.',
};

// ============================================================================
// VERIFIED NON-GAM PLAYER MOVEMENTS
// These players did NOT involve GAM in their departure/arrival
// ============================================================================

export const NON_GAM_MOVEMENTS = [
  {
    player: 'Alex Ring',
    movement: 'Contract extension',
    date: '2022-01-03',
    details: 'Signed multi-year extension with Austin FC (2022-2023 guaranteed, options for 2024-2025)',
    source: 'https://www.austinfc.com/news/austin-fc-club-captain-alex-ring-agree-to-new-contract',
    note: 'Ring was NOT traded away. His contract was bought down using U22 Initiative GAM.',
  },
  {
    player: 'Ethan Finlay',
    movement: 'Free agent signing',
    date: '2021-12-01',
    details: 'Joined Austin FC as a free agent',
    source: 'https://www.austinfc.com/news/austin-fc-signs-midfielder-ethan-finlay',
    note: 'No GAM involved in acquisition. Later re-signed in October 2023.',
  },
  {
    player: 'Ethan Finlay',
    movement: 'Contract extension',
    date: '2023-10-01',
    details: 'Re-signed with Austin FC through end of 2024 with option for 2025',
    source: 'https://www.austinfc.com/news/austin-fc-agrees-to-new-contract-with-ethan-finlay',
    note: 'Extension, not a trade. No GAM involved.',
  },
  {
    player: 'Diego Fagundez',
    movement: 'Contract extension (before trade)',
    date: '2022-12-09',
    details: 'Signed multi-year extension through end of 2025 with option for 2026',
    source: 'https://www.austinfc.com/news/austin-fc-diego-fagundez-agree-to-new-multi-year-contract',
    note: 'This was before his trade to LA Galaxy in August 2023.',
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get only verified transactions
 */
export function getVerifiedTransactions(): AllocationTransaction[] {
  return austinFCAllocationHistory.filter(t => t.verified);
}

/**
 * Calculate GAM balance by year
 */
export function getGAMBalanceByYear(): Record<number, { received: number; spent: number; net: number }> {
  const byYear: Record<number, { received: number; spent: number; net: number }> = {};
  
  austinFCAllocationHistory.forEach(t => {
    if (!t.type.includes('GAM')) return;
    
    const year = new Date(t.date).getFullYear();
    if (!byYear[year]) {
      byYear[year] = { received: 0, spent: 0, net: 0 };
    }
    
    const amount = t.amount || 0;
    
    if (t.type === 'GAM_RECEIVED' || t.type === 'GAM_TRADED_IN' || t.type === 'PLAYER_SALE_GAM') {
      byYear[year].received += amount;
      byYear[year].net += amount;
    } else if (t.type === 'GAM_SPENT' || t.type === 'GAM_TRADED_OUT') {
      byYear[year].spent += amount;
      byYear[year].net -= amount;
    }
  });
  
  return byYear;
}

/**
 * Calculate TAM balance by year
 */
export function getTAMBalanceByYear(): Record<number, { received: number; spent: number; net: number }> {
  const byYear: Record<number, { received: number; spent: number; net: number }> = {};
  
  austinFCAllocationHistory.forEach(t => {
    if (!t.type.includes('TAM')) return;
    
    const year = new Date(t.date).getFullYear();
    if (!byYear[year]) {
      byYear[year] = { received: 0, spent: 0, net: 0 };
    }
    
    const amount = t.amount || 0;
    
    if (t.type === 'TAM_RECEIVED' || t.type === 'TAM_TRADED_IN') {
      byYear[year].received += amount;
      byYear[year].net += amount;
    } else if (t.type === 'TAM_SPENT' || t.type === 'TAM_TRADED_OUT' || t.type === 'BUYDOWN') {
      byYear[year].spent += amount;
      byYear[year].net -= amount;
    }
  });
  
  return byYear;
}

/**
 * Get transactions for a specific player
 */
export function getPlayerTransactions(playerName: string): AllocationTransaction[] {
  return austinFCAllocationHistory.filter(
    t => t.relatedPlayer?.toLowerCase().includes(playerName.toLowerCase())
  );
}

/**
 * Get transactions with a specific counterparty
 */
export function getTransactionsByCounterparty(teamName: string): AllocationTransaction[] {
  return austinFCAllocationHistory.filter(
    t => t.counterparty?.toLowerCase().includes(teamName.toLowerCase())
  );
}

// ============================================================================
// SUMMARY FOR AI CONTEXT
// ============================================================================

export const AUSTIN_FC_ALLOCATION_SUMMARY = `
# Austin FC Allocation Money Summary

## HOW THE SALARY CAP WORKS

**Key Concept: Total Budget Charge must fit under Salary Budget!**

1. Each player has a "budget charge" - what counts against the team's salary cap
2. The SUM of all budget charges must be ≤ Salary Budget (2026: $6.425M)
3. If total exceeds budget, team MUST use TAM/GAM to "buy down" player charges
4. The buydown reduces the cap hit, NOT the player's actual salary

**Example (2026):**
- Brandon Vazquez earns $3.55M but counts as only $803K (DP designation)
- Robert Taylor earns $633K and counts as $633K (under max, no buydown needed)
- If total budget charge is $8.86M vs $6.42M budget = need $2.44M in buydowns

## Annual Allocations by Year (CBA)

| Year | GAM | TAM | Salary Budget | Max Cap Hit |
|------|-----|-----|---------------|-------------|
| 2021 | $1.53M | $2.80M | $4.90M | $612K |
| 2022 | $1.63M | $2.80M | $4.90M | $612K |
| 2023 | $1.90M | $2.72M | $5.21M | $651K |
| 2024 | $2.59M | $2.40M | $5.47M | $684K |
| 2025 | $2.93M | $2.23M | $5.95M | $744K |
| 2026 | $3.28M | $2.13M | $6.43M | $803K |

## Estimated TAM/GAM Usage by Year

**2021:** ~$3.2M used (TAM: $2.4M, GAM: $0.8M)
- Inaugural roster building with multiple TAM-level signings

**2022:** ~$3.1M used (TAM: $2.5M, GAM: $0.6M)
- Driussi signed as DP (helps cap - $6.7M salary only counts as $612K)

**2023:** ~$2.5M used (TAM: $2.3M, GAM: $0.2M)
- Mid-year Fagundez trade freed cap space

**2024:** ~$2.4M used (TAM: $1.4M, GAM: $1.0M)
- VERIFIED: Ring buydown $981K GAM, Zardes buydown $316K TAM
- Declared U22 Initiative Model - got extra $1M GAM

**2025:** ~$2.1M used (TAM: $1.6M, GAM: $0.5M)
- VERIFIED: Cascante buydown $110K TAM
- 3 DPs (Vazquez, Uzuni, Bukari) helps minimize buydowns needed

**2026:** ~$2.44M needed (TAM: $2.0M est, GAM: $0.44M est)
- Budget charge $8.86M vs $6.42M budget
- 2 DPs (Vazquez, Uzuni), 3 U22s help
- All non-DP/U22 players under max cap hit = efficient roster construction

## Verified GAM Trades

**Received:**
- Minnesota (discovery rights): $100K total
- LA Galaxy (Fagundez): $300K + up to $600K conditional
- U22 Initiative: $1.075M (2024)
- New England (intl slot): $125K total
- Colorado (SuperDraft): $250K

**Sent:**
- Houston (Lundkvist): $500K total
- Inter Miami (Taylor): $750K total
- Vancouver (Nelson): $1.25M total (2026+2027)

## AUSTIN FC GAM STATUS (January 2026)

**Rolled-over GAM (as of Sept 2025):** $44,636 ← Very low!
**Source:** https://tacticsfreezone.substack.com/p/figuring-out-roughly-how-much-gam

### Recent Transactions:
- Cleveland to SKC: +$50K GAM
- Rosales from Minnesota: $1.5M CASH (not GAM!) - doesn't affect GAM pool
- Nelson from Vancouver: -$700K GAM (2026) + -$550K (2027)

### 2026 Position (before annual allocation):
Rolled-over: ~$44K + $50K - $700K = **-$605K** (small deficit)

### Add 2026 Annual Allocation:
-$605K + $3,280K = **~$2.67M available**

### Plus potential Bukari sale GAM:
If converted: +~$2.1M → Total: **~$4.3M**

---

## Previous Official Starting Point (2025)
Amount: $3,162,071
Source: https://www.mlssoccer.com/news/mls-publishes-2025-general-allocation-money-gam-available-to-clubs
As of: December 10, 2024 (entering 2025 season)

## GAM from Player Sales Abroad (Per MLS Rules)

| Year | Player | Fee | Est. GAM | Notes |
|------|--------|-----|----------|-------|
| 2022 | Cecilio Domínguez | €2M | ~$800K | Non-DP, normal tiers |
| 2025 | Sebastián Driussi | €9.75M | **$0** | DP NOT eligible to be bought down (salary ~$4.7M) |
| 2025 | Osman Bukari | €5.5M | **$0** | DP sold at LOSS (acquired €8M) |
| **Total** | | | **~$800K** | Only Domínguez generated GAM |

**Critical DP Rule:** "If a DP is NOT eligible to be bought down, the club CANNOT convert the transfer fee into GAM at all."

**Source:** https://www.transfermarkt.us/austin-fc/alletransfers/verein/72309

## Outgoing Transfer → GAM Conversion Rules

When selling players abroad, MLS clubs receive GAM based on tiers:
- First $1M net revenue → 50% to GAM
- $1M-$3M → 40% to GAM  
- $3M+ → 25% to GAM
- **Max GAM per sale: $3,000,000** (per MLS 2025 publication)

Bonuses: +15% for homegrown, +10% for U23 players

## Key Rules
- GAM rolls over (as of 1/14/25) - unused carries to next season
- TAM does NOT roll over - use it or lose it each year
- TAM cannot be traded between clubs
- GAM can be traded
- **Outgoing international transfers generate GAM** (often overlooked!)
`;
