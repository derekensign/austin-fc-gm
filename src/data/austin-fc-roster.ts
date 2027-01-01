/**
 * Austin FC Roster Data (2027 Sprint Season)
 * 
 * DATA SOURCES:
 * - Salaries: MLSPA Salary Guide (mlsplayers.org/salary-guide), October 9, 2026 release - SOURCE OF TRUTH
 * - Roster/Designations: https://www.austinfc.com/roster/
 * - Cap Hit Calculations: The North End Podcast Spreadsheet (HIGH CONFIDENCE)
 * - Transactions: Official Austin FC press releases
 * 
 * Last Updated: December 31, 2026
 *
 * 2026-27 OFFSEASON MOVES REFLECTED HERE (roster is now the 2027 Sprint Season squad):
 * - LOAN IN: Chris Applewhite (#22) — from Nashville SC through June 2027 for $50K 2026 GAM,
 *        purchase option (Sep 2, 2026)
 * - Christian Ramirez — new contract through the 2027-28 season; Senior slot from 2027 (Oct 16, 2026)
 * - IN:  Eze Onuoha — transfer from SJK Seinäjoki, U22 Initiative (Nov 2, 2026). Joins January 2027.
 * - OUT: Brendan Hines-Ike (out of contract), Ilie Sánchez and Riley Thomas (options declined)
 *        (Nov 10, 2026)
 * - OUT: Žan Kolmanič — option declined, talks on a new contract ongoing (Nov 25, 2026)
 * - Jorge Alastuey — options exercised, guaranteed through June 2028 (Nov 25, 2026)
 * - IN:  Giancarlo Sacaza — transfer from FC Motagua (Dec 7, 2026). Joins January 2027.
 * - IN:  Jack Elliott — trade with Chicago Fire for $500K 2027 GAM (Dec 22, 2026)
 * - Two international slots acquired from New England for $600K 2027 GAM (Dec 23, 2026)
 * - IN:  Matthew Van Horn — rights from Colorado for $100K 2027 GAM + $100K 2028 GAM + up to $125K
 *        conditional GAM, then signed to a Supplemental contract (Dec 26, 2026)
 * - IN:  Obinna Nwobodo — trade with FC Cincinnati for $250K 2027 Sprint Season GAM + $150K
 *        2027-28 season GAM + up to $500K conditional GAM (Dec 30, 2026)
 * - IN:  Ismael Maiga — transfer from FK Čukarički, guaranteed through 2029-30 with an option for
 *        2030-31; Senior and International (Dec 31, 2026)
 * SuperDraft 2027 picks (Possu, Garcia, Evans) are unsigned and are not listed.
 *
 * ⚠️ Cap figures still use the 2026 budget and charges in MLS_2026_RULES.
 *
 * SUMMER 2026 WINDOW MOVES REFLECTED HERE:
 * - OUT: Robert Taylor (#16) — contract buyout exercised (June 16, 2026)
 * - IN:  Przemysław Płacheta (#77) — signed as free agent from Oxford United (June 30, 2026)
 * - OUT: Intl roster slot traded to Real Salt Lake for $235K 2026 GAM (July 1, 2026).
 *        Austin regains the slot at the conclusion of the 2026 season.
 * - OUT: Dani Pereira (#8) — traded to CF Montréal for $1.4M 2026 GAM, $700K 2027 GAM
 *        and up to $250K conditional GAM, sell-on % retained (July 2, 2026)
 * - IN:  Jorge Alastuey (#24) — first-team contract from Austin FC II, guaranteed through
 *        the 2026 season with options for the 2027 sprint and 2027-28 full seasons
 *        (July 31, 2026). Previously tracked only as a Short-Term Agreement.
 * - LOAN OUT: Nicolás Dubersarsky (#20) — to Club Atlético Tigre (Argentine Primera
 *        División) for one year, through June 2027 (July 30, 2026). Tigre holds a purchase
 *        option and Austin retains a sell-on %. Per the club, Dubersarsky does NOT occupy a
 *        U22 Initiative or international slot for the duration of the loan.
 *
 * SECONDARY (SUMMER) WINDOW CLOSE — AUGUST 26, 2026:
 * - OUT: Owen Wolff (#33) — traded to Sporting Kansas City for $4.5M CASH plus up to
 *        $3.1M in conditional performance incentives, Austin retains a sell-on %.
 *        Frees a U22 Initiative slot. (Aug 26, 2026)
 * - OUT: Jayden Nelson (#7) — transferred to Bolton Wanderers (EFL Championship).
 *        Austin receives $1.1M guaranteed plus up to $1.225M conditional, plus a
 *        sell-on %. Frees an international slot. (Aug 26, 2026)
 * - LOAN OUT: CJ Fodrey (#19) — to Falkirk FC (Scottish Premiership) through June 2027,
 *        Austin recall option in January 2027, no purchase option. (Aug 26, 2026)
 *
 * Loaned-out players live in `austinFCLoanedOut` (below) so every cap, slot and lineup
 * calculation that consumes `austinFCRoster` reflects only players actually available.
 *
 * 2026 SALARY CAP:
 * - Salary Budget: $6,425,000 (up from $5.95M in 2025)
 * - Max Cap Hit: $803,125 (DP charge)
 * - TAM: $2,125,000 | GAM: $3,280,000
 * - Senior Min: $113,400 | Reserve Min: $88,025
 * 
 * SALARY CAP EXPLANATION:
 * - Guaranteed Compensation = Actual salary (from MLSPA)
 * - Budget Charge = What counts against the $6.425M salary cap
 * - TAM/GAM = Allocation money used to "buy down" budget charges
 * 
 * Example: Player earns $1.2M, team applies $500K TAM → Budget charge = $700K
 * The player still gets paid $1.2M, but only $700K counts against the cap.
 * 
 * ⚠️ TRANSFER FEE WARNING (MLSPA DATA LIMITATION):
 * Transfer fees are AMORTIZED over contract years and ADD to budget charge!
 * Formula: Annual Budget Charge = Base Salary + (Transfer Fee ÷ Contract Years)
 * 
 * MLSPA reports ONLY salaries, NOT transfer fees. So MLSPA data alone 
 * UNDERSTATES true budget charges for players acquired via transfer.
 * 
 * EXEMPTIONS (where fees DON'T add to cap):
 * - DP: Budget charge capped at $803,125 regardless of fee
 * - U22: Budget charge fixed at $150K-$200K regardless of fee
 * 
 * For non-exempt players, GAM/TAM must buy down BOTH salary AND amortized fee!
 */

// Country code to flag emoji mapping
export const countryFlags: Record<string, string> = {
  'United States': '🇺🇸',
  'USA': '🇺🇸',
  'Argentina': '🇦🇷',
  'Brazil': '🇧🇷',
  'Burkina Faso': '🇧🇫',
  'Canada': '🇨🇦',
  'Colombia': '🇨🇴',
  'Denmark': '🇩🇰',
  'Finland': '🇫🇮',
  'Ghana': '🇬🇭',
  'Honduras': '🇭🇳',
  'Ireland': '🇮🇪',
  'Poland': '🇵🇱',
  'Serbia': '🇷🇸',
  'Slovenia': '🇸🇮',
  'Spain': '🇪🇸',
  'Sweden': '🇸🇪',
  'Ukraine': '🇺🇦',
  'Venezuela': '🇻🇪',
  'Albania': '🇦🇱',
  'Mexico': '🇲🇽',
  'England': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  'Germany': '🇩🇪',
  'France': '🇫🇷',
  'Netherlands': '🇳🇱',
  'Portugal': '🇵🇹',
  'Italy': '🇮🇹',
  'Jamaica': '🇯🇲',
  'Nigeria': '🇳🇬',
  'Ecuador': '🇪🇨',
  'Peru': '🇵🇪',
  'Chile': '🇨🇱',
  'Uruguay': '🇺🇾',
  'Paraguay': '🇵🇾',
};

export type PlayerDesignation = 'DP' | 'TAM' | 'U22' | 'Senior' | 'Supplemental' | 'Homegrown' | 'GA';
export type RosterSlotType = 'Senior' | 'Supplemental';
export type PositionGroup = 'GK' | 'DEF' | 'MID' | 'FWD';

// Helper to build player image URL from asset ID
// Using Cloudinary face-detection thumb crop - z_1.5 zooms in tighter on face
// Asset IDs now include file extension (some are .png)
const playerImg = (id: string) => `https://images.mlssoccer.com/image/private/c_thumb,g_face,w_100,h_100,z_1.3,q_auto:best/mls-atx/${id}`;

export interface AustinFCPlayer {
  id: number;
  name: string;
  firstName: string;
  lastName: string;
  number: number | null;
  position: string;
  positionGroup: PositionGroup;
  age: number;
  nationality: string;
  countryCode: string;
  photo: string;
  
  // Salary (from MLSPA)
  baseSalary: number;
  guaranteedCompensation: number;  // What player actually earns

  // True when the salary/budget charge above is an ESTIMATE rather than an MLSPA figure —
  // typically a recent signing with no entry in the published salary guide yet. Surfaced in
  // the UI with an asterisk so viewers can tell guessed numbers from sourced ones.
  salaryEstimated?: boolean;

  // Cap Mechanisms
  tamApplied: number;              // TAM used to buy down
  gamApplied: number;              // GAM used to buy down
  budgetCharge: number;            // What counts against cap (calculated)
  
  contractEnd: string;
  
  // MLS Designations (from austinfc.com)
  designation: PlayerDesignation;
  rosterSlot: RosterSlotType;
  isInternational: boolean;
  isHomegrown: boolean;
  isU22: boolean;
  isDP: boolean;
  isGenerationAdidas: boolean;
  
  // Market Value (estimated)
  marketValue: number;
  // True when the value is our own guess with no published valuation behind it
  marketValueEstimated?: boolean;
  
  // Acquisition info
  acquisitionDate?: string;
  previousClub?: string;

  // Performance Stats (2026 MLS Season)
  goals2026?: number;
  assists2026?: number;

  // Transfer Fee / Acquisition Cost (CRITICAL for cap calculation!)
  // ⚠️ IMPORTANT DISTINCTION:
  // - CASH transfer fees: Get amortized over contract, ADD to budget charge
  // - GAM transfer fees: Do NOT affect budget charge (one-time GAM pool expenditure)
  // 
  // For non-DP/non-U22 players, amortized CASH fee ADDS to budget charge
  // Formula: Annual Acquisition Cost = transferFee / contractYearsGuaranteed
  transferFee?: number;              // CASH fee paid (gets amortized, adds to cap)
  gamTransferFee?: number;           // GAM fee paid (does NOT affect budget charge!)
  contractYearsGuaranteed?: number;  // Years to amortize CASH fee over
  amortizedAnnualFee?: number;       // Calculated: CASH transferFee / years (adds to cap for non-exempt)
  
  // True budget charge before TAM/GAM buydowns (for analytics)
  trueBudgetCharge?: number;         // Salary + amortized fee (what it would cost without buydowns)

  // Set when a signed player has not officially joined yet, e.g. 'January 2027'
  arrives?: string;

  // Parent club when the player is here on loan
  loanedFrom?: string;

  // Outgoing loan details. Present only on players in `austinFCLoanedOut` — they remain
  // under Austin FC contract but are unavailable for selection and (per the club's
  // announcements) do not occupy roster/U22/international slots while away.
  onLoan?: {
    club: string;
    league: string;
    through: string;
    recallOption?: string;      // e.g. 'January 2027'
    hasPurchaseOption: boolean;
    occupiesSlots: boolean;     // false when MLS/club confirm the slot is freed
    announcedDate: string;
    source: string;
  };
}

/** Date of the last roster, contract or salary change. Shown on the roster page. */
export const AUSTIN_FC_ROSTER_UPDATED = 'December 31, 2026';

// MLS 2026 Constants (from CBA via North End Podcast)
export const MLS_2026_RULES = {
  salaryBudget: 6_425_000,        // Up from $5.95M in 2025
  maxBudgetCharge: 803_125,       // Above this = DP or needs TAM
  dpBudgetCharge: 803_125,        // What DPs count as
  youngDPBudgetCharge: 200_000,   // Young DP (≤23) charge
  u22BudgetCharge: 200_000,       // U22 Initiative charge
  seniorMinSalary: 113_400,       // Up from $104K in 2025
  reserveMinSalary: 88_025,       // Up from $80,622 in 2025
  maxSeniorRoster: 20,
  maxSupplementalRoster: 10,
  maxInternationalSlots: 8,
  tamAnnual: 2_125_000,           // Down from $2.225M in 2025
  gamAnnual: 3_280_000,           // Up from $2.93M in 2025
  maxBuyoutsPerYear: 2,           // Contract buyouts allowed per year
  maxCashTransfersPerWindow: 2,   // Cash transfers per trade window
};

// International slots for the 2027 Sprint Season. The slots traded to LA Galaxy, Real Salt Lake
// and Charlotte were for 2026 only and have come back; two more came from New England
// (Dec 23, 2026). The club confirmed the total of 10.
export const AUSTIN_FC_INTL_SLOTS_ACQUIRED = 2;
export const AUSTIN_FC_INTL_SLOTS_TOTAL = MLS_2026_RULES.maxInternationalSlots + AUSTIN_FC_INTL_SLOTS_ACQUIRED;

// Austin FC 2026 Transaction Usage Tracking
export const AUSTIN_FC_2026_TRANSACTIONS = {
  buyoutsUsed: 2,                 // Jáder Obrian (Jan 27) + Robert Taylor (Jun 16, 2026)
  buyoutsAvailable: 0,
  // The cash-transfer limit is per trade window, so the primary-window Rosales deal and
  // the secondary-window Wolff sale each consume one of that window's two slots.
  cashTransfersUsed: 1,           // Secondary window: Wolff sale to Sporting KC ($4.5M cash)
  cashTransfersAvailable: 1,      // Secondary window closed Aug 2026
  cashTransfersUsedPrimaryWindow: 1, // Rosales ($1.5M cash from Minnesota, Dec 2025)
  notes: [
    'Joseph Rosales acquired via $1.5M cash transfer (Dec 2025)',
    'Jáder Obrian contract buyout exercised (Jan 27, 2026)',
    'Christian Ramirez acquired from MLS Waivers (Feb 2026)',
    'Oleksandr Svatok received Green Card - frees international slot (Mar 2026)',
    'Batuhan Arici mutually agreed contract termination with Austin FC II (2026)',
    'International slot traded to LA Galaxy for $240K GAM (Feb 2026)',
    'Jorge Alastuey signed to Short-Term Agreement from Austin FC II (Mar 20, 2026)',
    'Robert Taylor contract buyout exercised - second/final buyout for 2026 (Jun 16, 2026)',
    'Przemysław Płacheta signed as free agent from Oxford United (Jun 30, 2026)',
    'International slot traded to Real Salt Lake for $235K 2026 GAM, slot returns after the 2026 season (Jul 1, 2026)',
    'Dani Pereira traded to CF Montréal for $1.4M 2026 GAM + $700K 2027 GAM + up to $250K conditional, sell-on retained (Jul 2, 2026)',
    'Nicolás Dubersarsky loaned to Club Atlético Tigre through Jun 2027, Tigre purchase option, sell-on retained - no U22/international slot used (Jul 30, 2026)',
    'Jorge Alastuey signed to a first-team contract from Austin FC II, guaranteed through 2026 with 2027 options (Jul 31, 2026)',
    'Khaled El-Ahmad hired as Chief Soccer Officer & Sporting Director (Aug 25, 2026)',
    'Jayden Nelson transferred to Bolton Wanderers for $1.1M guaranteed + up to $1.225M conditional, sell-on retained (Aug 26, 2026)',
    'CJ Fodrey loaned to Falkirk FC through Jun 2027, recall option Jan 2027, no purchase option (Aug 26, 2026)',
    'Owen Wolff traded to Sporting KC for $4.5M cash + up to $3.1M conditional, sell-on retained (Aug 26, 2026)',
    'Chris Applewhite acquired on loan from Nashville SC through Jun 2027 for $50K 2026 GAM, purchase option (Sep 2, 2026)',
    'International slot traded to Charlotte FC for $155K 2026 GAM, returned after the 2026 season (Sep 3, 2026)',
    'Christian Ramirez signed a new contract through the 2027-28 season (Oct 16, 2026)',
    'Eze Onuoha signed from SJK Seinäjoki as a U22 Initiative player, joins Jan 2027 (Nov 2, 2026)',
    'Brendan Hines-Ike out of contract; Ilie Sánchez and Riley Thomas options declined (Nov 10, 2026)',
    'Žan Kolmanič option declined, talks on a new contract ongoing; Jorge Alastuey options exercised (Nov 25, 2026)',
    'Giancarlo Sacaza signed from FC Motagua, joins Jan 2027 (Dec 7, 2026)',
    'Jim Curtin is head coach; Oka Nikolov and Eric Laurie joined as assistant coaches (Dec 17, 2026)',
    'SuperDraft 2027 picks, not yet signed: Santi Possu (5th), Ronnie Garcia (35th), Jonathan Evans (65th) (Dec 21, 2026)',
    'Jack Elliott acquired from Chicago Fire for $500K 2027 GAM, half in January and half in July (Dec 22, 2026)',
    'Two 2027 Sprint Season international slots acquired from New England for $600K 2027 GAM (Dec 23, 2026)',
    'Matthew Van Horn signed after his rights came from Colorado for $100K 2027 GAM + $100K 2028 GAM + up to $125K conditional GAM (Dec 26, 2026)',
    'Obinna Nwobodo acquired from FC Cincinnati for $250K 2027 Sprint Season GAM + $150K 2027-28 season GAM + up to $500K conditional GAM (Dec 30, 2026)',
    'Ismael Maiga signed via transfer from FK Čukarički, guaranteed through 2029-30 with a 2030-31 option (Dec 31, 2026)',
  ],
};

/**
 * AUSTIN FC 2026 ROSTER
 * Source: https://www.austinfc.com/roster/
 * Images scraped from official roster page
 */
export const austinFCRoster: AustinFCPlayer[] = [
  // ============ GOALKEEPERS ============
  {
    id: 1,
    name: 'Brad Stuver',
    firstName: 'Brad',
    lastName: 'Stuver',
    number: 1,
    position: 'GK',
    positionGroup: 'GK',
    age: 34,
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('f2ypm06gn5w2f4iirxtc.jpg'),
    baseSalary: 600_000,  // MLSPA Oct 2026
    guaranteedCompensation: 631_667,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 631_667,
    contractEnd: 'Dec 2027',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: false,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 800_000,
  },
  {
    id: 2,
    name: 'Damian Las',
    firstName: 'Damian',
    lastName: 'Las',
    number: 12,
    position: 'GK',
    positionGroup: 'GK',
    age: 21,
    nationality: 'Poland',
    countryCode: 'PL',
    photo: playerImg('nhqhzjqc3vqolxha9l3u.jpg'),
    baseSalary: 175_000,  // MLSPA Oct 2026
    guaranteedCompensation: 175_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 0, // Supplemental / On Loan
    contractEnd: 'Dec 2027',
    designation: 'Homegrown',
    rosterSlot: 'Supplemental',
    isInternational: false,
    isHomegrown: true,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 300_000,
  },

  // ============ DEFENDERS ============
  {
    id: 4,
    name: 'Mikkel Desler',
    firstName: 'Mikkel',
    lastName: 'Desler',
    number: 3,
    position: 'RB',
    positionGroup: 'DEF',
    age: 29,
    nationality: 'Denmark',
    countryCode: 'DK',
    photo: playerImg('cwzhp2i50frbonlbvdte.jpg'),
    baseSalary: 550_000,  // MLSPA Oct 2026
    guaranteedCompensation: 550_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 550_000,
    contractEnd: 'Dec 2027',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: false, // Green card
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 600_000,
  },
  {
    id: 6,
    name: 'Oleksandr Svatok',
    firstName: 'Oleksandr',
    lastName: 'Svatok',
    number: 5,
    position: 'CB',
    positionGroup: 'DEF',
    age: 26,
    nationality: 'Ukraine',
    countryCode: 'UA',
    photo: playerImg('w63e9eh5uia35poif8xl.jpg'),
    baseSalary: 575_000,  // MLSPA Oct 2026
    guaranteedCompensation: 580_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 580_000,
    contractEnd: 'Dec 2027',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: false, // Green card received (March 2026)
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 350_000,
  },
  {
    id: 7,
    name: 'Jon Gallagher',
    firstName: 'Jon',
    lastName: 'Gallagher',
    number: 17,
    position: 'RB',
    positionGroup: 'DEF',
    age: 29,
    nationality: 'Ireland',
    countryCode: 'IE',
    photo: playerImg('igebxuczvarhlmfcv8ql.jpg'),
    baseSalary: 400_000,  // MLSPA Oct 2026
    guaranteedCompensation: 400_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 400_000,
    contractEnd: 'Dec 2028',  // Extended Jan 2026
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: false, // Green card
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 500_000,
  },
  {
    id: 9,
    name: 'Guilherme Biro',
    firstName: 'Guilherme',
    lastName: 'Biro',
    number: 29,
    position: 'LB',
    positionGroup: 'DEF',
    age: 22,
    nationality: 'Brazil',
    countryCode: 'BR',
    photo: playerImg('awozbyayezep4xhyt38l.jpg'),
    baseSalary: 325_000,  // MLSPA Oct 2026
    guaranteedCompensation: 325_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 325_000,
    contractEnd: 'Dec 2027',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: true,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 2_000_000,
  },
  {
    id: 10,
    name: 'Mateja Djordjević',
    firstName: 'Mateja',
    lastName: 'Djordjević',
    number: 35,
    position: 'CB',
    positionGroup: 'DEF',
    age: 21,
    nationality: 'Serbia',
    countryCode: 'RS',
    photo: playerImg('ltbltnisldc52exelynm.jpg'),
    baseSalary: 325_000,  // MLSPA Oct 2026
    guaranteedCompensation: 335_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 200_000, // U22 fixed charge
    contractEnd: 'Dec 2028',
    designation: 'U22',
    rosterSlot: 'Senior',
    isInternational: true,
    isHomegrown: false,
    isU22: true,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 1_500_000,
  },
  {
    id: 11,
    name: 'Jon Bell',
    firstName: 'Jon',
    lastName: 'Bell',
    number: 15,
    position: 'CB',
    positionGroup: 'DEF',
    age: 26,
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('wcclruzpsgwzppyokrav.jpg'),
    baseSalary: 225_000,  // MLSPA Oct 2026
    guaranteedCompensation: 225_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 225_000,
    contractEnd: 'Dec 2027',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: false,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 400_000,
    acquisitionDate: 'Dec 16, 2025',
    previousClub: 'Seattle Sounders FC',
  },
  {
    id: 29,
    name: 'Jack Elliott',
    firstName: 'Jack',
    lastName: 'Elliott',
    number: null,
    position: 'CB',
    positionGroup: 'DEF',
    age: 31,
    nationality: 'England',
    countryCode: 'GB-ENG',
    photo: '', // No club headshot published yet
    baseSalary: 960_511,  // MLSPA Oct 2026 (with Chicago)
    guaranteedCompensation: 1_054_275,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 1_054_275, // Above the max charge, so it needs a TAM/GAM buydown
    contractEnd: 'Jun 2028',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: false,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 1_000_000,
    marketValueEstimated: true,
    acquisitionDate: 'Dec 22, 2026',
    previousClub: 'Chicago Fire FC',
  },
  {
    id: 30,
    name: 'Giancarlo Sacaza',
    firstName: 'Giancarlo',
    lastName: 'Sacaza',
    number: null,
    position: 'CB',
    positionGroup: 'DEF',
    age: 22,
    nationality: 'Honduras',
    countryCode: 'HN',
    photo: playerImg('le1iqfp1tuvnlzkbzqix.png'),
    baseSalary: 113_400,  // ESTIMATED: senior minimum placeholder; salary and transfer fee undisclosed
    guaranteedCompensation: 113_400,
    salaryEstimated: true,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 113_400, // ESTIMATED
    contractEnd: 'Jun 2030',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: true,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 500_000,
    marketValueEstimated: true,
    acquisitionDate: 'Dec 7, 2026',
    previousClub: 'FC Motagua',
    arrives: 'January 2027',
  },
  {
    id: 31,
    name: 'Chris Applewhite',
    firstName: 'Chris',
    lastName: 'Applewhite',
    number: 22,
    position: 'CB',
    positionGroup: 'DEF',
    age: 19,
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('hzn74gi1vavc4damdoqq.jpg'),
    baseSalary: 88_025,  // MLSPA Oct 2026
    guaranteedCompensation: 97_470,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 0, // Supplemental
    contractEnd: 'Jun 2027',
    designation: 'Supplemental',
    rosterSlot: 'Supplemental',
    isInternational: false,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 300_000,
    marketValueEstimated: true,
    acquisitionDate: 'Sep 2, 2026',
    previousClub: 'Nashville SC',
    loanedFrom: 'Nashville SC',
  },
  {
    id: 36,
    name: 'Ismael Maiga',
    firstName: 'Ismael',
    lastName: 'Maiga',
    number: null,
    position: 'CB',
    positionGroup: 'DEF',
    age: 23,  // Born November 23, 2003
    nationality: 'Burkina Faso',
    countryCode: 'BF',
    photo: '', // No club headshot published yet
    baseSalary: 113_400,  // ESTIMATED: senior minimum placeholder; salary and transfer fee undisclosed
    guaranteedCompensation: 113_400,
    salaryEstimated: true,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 113_400, // ESTIMATED
    contractEnd: 'Jun 2030',  // Option for 2030-31
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: true,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 500_000,
    marketValueEstimated: true,
    acquisitionDate: 'Dec 31, 2026',
    previousClub: 'FK Čukarički',
  },

  // ============ MIDFIELDERS ============
  {
    id: 32,
    name: 'Eze Onuoha',
    firstName: 'Eze',
    lastName: 'Onuoha',
    number: null,
    position: 'CM',
    positionGroup: 'MID',
    age: 18,
    nationality: 'Finland',
    countryCode: 'FI',
    photo: playerImg('jzv2pum1d8smpi2g29rk.png'),
    baseSalary: 113_400,  // ESTIMATED: senior minimum placeholder; salary and transfer fee undisclosed
    guaranteedCompensation: 113_400,
    salaryEstimated: true,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 200_000, // U22 fixed charge
    contractEnd: 'Jun 2030',
    designation: 'U22',
    rosterSlot: 'Senior',
    isInternational: true,
    isHomegrown: false,
    isU22: true,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 500_000,
    marketValueEstimated: true,
    acquisitionDate: 'Nov 2, 2026',
    previousClub: 'SJK Seinäjoki',
    arrives: 'January 2027',
  },
  // Dani Pereira (#8) traded to CF Montréal on July 2, 2026 for
  // $1.4M (2026 GAM) + $700K (2027 GAM) + up to $250K conditional GAM,
  // with a sell-on percentage retained. See austin-fc-allocation-money.ts.
  {
    id: 14,
    name: 'Besard Sabovic',
    firstName: 'Besard',
    lastName: 'Sabovic',
    number: 14,
    position: 'CM',
    positionGroup: 'MID',
    age: 28,
    nationality: 'Sweden',
    countryCode: 'SE',
    photo: playerImg('ggsjiamsopn1arakfbaq.jpg'),
    baseSalary: 650_000,  // MLSPA Oct 2026
    guaranteedCompensation: 650_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 650_000,
    contractEnd: 'Dec 2027',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: true,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 600_000,
  },
  // Robert Taylor (#16) removed from senior roster via contract buyout
  // exercised June 16, 2026 (second and final buyout used for 2026).
  // Nicolás Dubersarsky (#20, id 16) went on loan to Club Atlético Tigre on July 30, 2026
  // through June 2027 and occupies neither a U22 Initiative nor an international slot while
  // away. See `austinFCLoanedOut` below.
  {
    id: 17,
    name: 'Micah Burton',
    firstName: 'Micah',
    lastName: 'Burton',
    number: 32,
    position: 'MID',
    positionGroup: 'MID',
    age: 19,
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('cfsrvw93xwexvcqmfg6q.jpg'),
    baseSalary: 125_000,  // MLSPA Oct 2026
    guaranteedCompensation: 136_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 0, // Supplemental
    contractEnd: 'Dec 2027',
    designation: 'Homegrown',
    rosterSlot: 'Supplemental',
    isInternational: false,
    isHomegrown: true,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 200_000,
  },
  // Owen Wolff (#33, id 18) traded to Sporting Kansas City on Aug 26, 2026 for $4.5M cash
  // plus up to $3.1M in conditional performance incentives; Austin retains a sell-on
  // percentage. His departure frees a U22 Initiative slot and $200K of budget charge.
  // Source: https://www.austinfc.com/news/austin-fc-receives-up-to-7-6-million-from-sporting-kc-in-trade-for-owen-wolff
  {
    id: 19,
    name: 'Ervin Torres',
    firstName: 'Ervin',
    lastName: 'Torres',
    number: 38,
    position: 'MID',
    positionGroup: 'MID',
    age: 23,
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('tfqgoraytsufazgfujqo.jpg'),
    baseSalary: 88_025,  // MLSPA Oct 2026
    guaranteedCompensation: 90_025,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 0, // Supplemental
    contractEnd: 'Dec 2028',
    designation: 'Homegrown',
    rosterSlot: 'Supplemental',
    isInternational: false,
    isHomegrown: true,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 100_000,
  },
  {
    id: 28,
    name: 'Jorge Alastuey',
    firstName: 'Jorge',
    lastName: 'Alastuey',
    number: 24,
    position: 'CM',
    positionGroup: 'MID',
    age: 23,  // Born May 14, 2003
    nationality: 'Spain',
    countryCode: 'ES',
    photo: playerImg('tt1aio3rjfwvwv2om3j4.png'),
    baseSalary: 88_025,  // MLSPA Oct 2026
    guaranteedCompensation: 88_025,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 0, // Supplemental roster - does not count against the salary budget
    // 2027 Sprint and 2027-28 options both exercised Nov 25, 2026
    contractEnd: 'Jun 2028',
    designation: 'Supplemental',
    rosterSlot: 'Supplemental',
    isInternational: true,  // Spanish passport, listed as International on the club roster
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 300_000,
    acquisitionDate: 'Jul 31, 2026',
    previousClub: 'Austin FC II',
  },
  {
    id: 34,
    name: 'Matthew Van Horn',
    firstName: 'Matthew',
    lastName: 'Van Horn',
    number: null,
    position: 'CM',
    positionGroup: 'MID',
    age: 22,  // Born September 7, 2004
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('cgwubgsibwefruxtqqt6.png'),
    baseSalary: 88_025,  // ESTIMATED: reserve minimum placeholder; salary undisclosed
    guaranteedCompensation: 88_025,
    salaryEstimated: true,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 0, // Supplemental roster - does not count against the salary budget
    // Guaranteed through the 2027 Sprint Season, options for 2027-28, 2028-29 and 2029-30
    contractEnd: 'Jun 2027',
    designation: 'Supplemental',
    rosterSlot: 'Supplemental',
    isInternational: false,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 200_000,
    marketValueEstimated: true,
    acquisitionDate: 'Dec 26, 2026',
    previousClub: 'Georgetown University',
    gamTransferFee: 200_000,
  },
  {
    id: 35,
    name: 'Obinna Nwobodo',
    firstName: 'Obinna',
    lastName: 'Nwobodo',
    number: null,
    position: 'CDM',
    positionGroup: 'MID',
    age: 30,  // Born November 29, 1996
    nationality: 'Nigeria',
    countryCode: 'NG',
    photo: '', // No club headshot published yet
    baseSalary: 1_500_000,  // MLSPA Oct 2026 (with Cincinnati)
    guaranteedCompensation: 1_849_724,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 1_849_724, // Above the max charge, so it needs a TAM/GAM buydown
    contractEnd: 'Dec 2027',  // Club option for 2028
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: false, // Counts as a domestic player
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 1_500_000,
    marketValueEstimated: true,
    acquisitionDate: 'Dec 30, 2026',
    previousClub: 'FC Cincinnati',
    gamTransferFee: 400_000,  // Guaranteed GAM
  },
  {
    id: 20,
    name: 'Joseph Rosales',
    firstName: 'Joseph',
    lastName: 'Rosales',
    number: 30,
    position: 'LB',
    positionGroup: 'DEF',
    age: 25,
    nationality: 'Honduras',
    countryCode: 'HN',
    photo: playerImg('hjh17xntrzmyvzcfof1d.jpg'),
    baseSalary: 500_000,  // MLSPA Oct 2026
    guaranteedCompensation: 528_625,
    // ⚠️ CRITICAL: Cash trade fee IS amortized and added to budget charge per MLS CBA rules!
    // $1.5M cash / 3.5 years guaranteed = ~$428K/year amortized
    // Assumes a maximum TAM buydown to the $150K minimum ($957K - $150K = $807K TAM)
    tamApplied: 806_625,  // ASSUMED: buys down to the $150K minimum
    gamApplied: 0,
    budgetCharge: 150_000, // After MAX TAM buydown - minimal cap hit!
    trueBudgetCharge: 956_625, // $529K salary + $428K amortized
    contractEnd: 'Dec 2029',
    designation: 'TAM',  // TAM player - maxed out buydown to $150K
    rosterSlot: 'Senior',
    isInternational: false, // Green card per official roster
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 1_200_000,
    acquisitionDate: 'Dec 23, 2025',
    previousClub: 'Minnesota United FC',
    // Transfer fee info - CRITICAL for true cap calculation
    transferFee: 1_500_000,           // $1.5M cash per Austin FC press release
    contractYearsGuaranteed: 3.5,     // 3.5 years through June 2029
    amortizedAnnualFee: 428_000,      // $1.5M / 3.5 years = ~$428K/year adds to cap charge
    // Note: Cash trade - fee amortized over contract, maxed out TAM buydown to $150K minimum
  },
  // Jayden Nelson (#7, id 21) transferred to Bolton Wanderers (EFL Championship) on
  // Aug 26, 2026. Austin receives $1.1M in guaranteed compensation plus up to $1.225M in
  // additional conditional compensation and retains a sell-on percentage. His exit frees
  // an international slot and $414K of budget charge. Austin still owes Vancouver the
  // $550K of 2027 GAM from the December 2025 acquisition — that obligation survives the sale.
  // Source: https://www.austinfc.com/news/austin-fc-transfers-jayden-nelson-to-bolton-wanderers

  // ============ FORWARDS ============
  {
    id: 22,
    name: 'Facundo Torres',
    firstName: 'Facundo',
    lastName: 'Torres',
    number: 11,
    position: 'RW',
    positionGroup: 'FWD',
    age: 25,
    nationality: 'Uruguay',
    countryCode: 'UY',
    photo: playerImg('lcaq4vr21i5jecdxxdq1.jpg'),
    baseSalary: 3_360_000,  // MLSPA Oct 2026
    guaranteedCompensation: 4_405_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 803_125, // 2026 DP max cap charge
    contractEnd: 'Dec 2030',  // Through 2029-30 season with 2030-31 option
    designation: 'DP',
    rosterSlot: 'Senior',
    isInternational: false, // Green card - does not occupy international slot
    isHomegrown: false,
    isU22: false,
    isDP: true,
    isGenerationAdidas: false,
    marketValue: 8_000_000,  // Estimated based on Palmeiras transfer
    acquisitionDate: 'Jan 2026',
    previousClub: 'Palmeiras (Brazil)',
  },
  {
    id: 23,
    name: 'Brandon Vazquez',
    firstName: 'Brandon',
    lastName: 'Vazquez',
    number: 9,
    position: 'ST',
    positionGroup: 'FWD',
    age: 26,
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('c8srsrempb1uh8xppfgd.jpg'),
    baseSalary: 3_350_000,  // MLSPA Oct 2026
    guaranteedCompensation: 3_701_778,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 803_125, // 2026 DP max cap charge
    contractEnd: 'Dec 2028',
    designation: 'DP',
    rosterSlot: 'Senior',
    isInternational: false,
    isHomegrown: false,
    isU22: false,
    isDP: true,
    isGenerationAdidas: false,
    marketValue: 6_000_000,
  },
  {
    id: 24,
    name: 'Myrto Uzuni',
    firstName: 'Myrto',
    lastName: 'Uzuni',
    number: 10,
    position: 'ST',
    positionGroup: 'FWD',
    age: 29,
    nationality: 'Albania',
    countryCode: 'AL',
    photo: playerImg('ed5ks5n9r4cz4yiufpgt.jpg'),
    baseSalary: 1_600_000,  // MLSPA Oct 2026
    guaranteedCompensation: 2_305_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 803_125, // 2026 DP max cap charge
    contractEnd: 'Dec 2027',
    designation: 'DP',
    rosterSlot: 'Senior',
    isInternational: true,
    isHomegrown: false,
    isU22: false,
    isDP: true,
    isGenerationAdidas: false,
    marketValue: 5_000_000,
  },
  // CJ Fodrey (#19, id 25) is on loan at Falkirk FC through June 2027, with an Austin
  // recall option in January 2027. See `austinFCLoanedOut` below.
  {
    id: 26,
    name: 'Christian Ramirez',
    firstName: 'Christian',
    lastName: 'Ramirez',
    number: 21,
    position: 'ST',
    positionGroup: 'FWD',
    age: 34,
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('bkrs1fmm2spnzoyn8jb2.jpg'),
    baseSalary: 525_000,  // ESTIMATED: MLSPA Oct 2026 figure for the old deal; new contract undisclosed
    guaranteedCompensation: 575_000,
    salaryEstimated: true,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 575_000, // ESTIMATED: moves to a Senior slot for 2027
    contractEnd: 'Jun 2028',
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: false,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 200_000,
    acquisitionDate: 'Feb 2026',
    previousClub: 'LA Galaxy',
  },
  {
    id: 27,
    name: 'Przemysław Płacheta',
    firstName: 'Przemysław',
    lastName: 'Płacheta',
    number: 77,
    position: 'LW',
    positionGroup: 'FWD',  // Official roster lists as Forward
    age: 28,  // Born Mar 23, 1998
    nationality: 'Poland',
    countryCode: 'PL',
    photo: playerImg('ma4hwcgktjwvwf9tkui3.png'),
    baseSalary: 600_000,  // MLSPA Oct 2026
    guaranteedCompensation: 681_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 681_000,  // Senior roster charge, no buydown confirmed yet
    contractEnd: 'Dec 2029',  // Through 2028-29 season with 2029-30 option
    designation: 'Senior',
    rosterSlot: 'Senior',
    isInternational: true,  // Polish; occupies an international slot
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 2_500_000,
    acquisitionDate: 'Jun 30, 2026',
    previousClub: 'Oxford United',
  },
];

/**
 * PLAYERS OUT ON LOAN
 *
 * Still under Austin FC contract but unavailable for selection, so they are deliberately
 * kept OUT of `austinFCRoster`. Everything downstream (cap totals, slot counts, lineup
 * builder, chat context) consumes `austinFCRoster`, which keeps those numbers matching the
 * club's published roster. Salary is retained here for return-date planning.
 */
export const austinFCLoanedOut: AustinFCPlayer[] = [
  {
    id: 16,
    name: 'Nicolás Dubersarsky',
    firstName: 'Nicolás',
    lastName: 'Dubersarsky',
    number: 20,
    position: 'CM',
    positionGroup: 'MID',
    age: 22,
    nationality: 'Argentina',
    countryCode: 'AR',
    photo: playerImg('utfax9yd1fqcnvxebrpv.jpg'),
    baseSalary: 325_000,  // MLSPA Oct 2026
    guaranteedCompensation: 347_986,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 0, // On loan - U22 slot and budget charge freed for the loan duration
    contractEnd: 'Dec 2029',
    designation: 'U22',
    rosterSlot: 'Senior',
    isInternational: false,  // Loan frees the international slot
    isHomegrown: false,
    isU22: false,            // Loan frees the U22 Initiative slot
    isDP: false,
    isGenerationAdidas: false,
    marketValue: 2_000_000,
    onLoan: {
      club: 'Club Atlético Tigre',
      league: 'Argentine Primera División',
      through: 'June 2027',
      hasPurchaseOption: true,  // Tigre holds it; Austin retains a sell-on % if exercised
      occupiesSlots: false,     // Club confirmed: no U22 Initiative or international slot used
      announcedDate: '2026-07-30',
      source: 'https://www.austinfc.com/news/nico-dubersarsky-joins-club-atletico-tigre-on-loan',
    },
  },
  {
    id: 25,
    name: 'CJ Fodrey',
    firstName: 'CJ',
    lastName: 'Fodrey',
    number: 19,
    position: 'FW',
    positionGroup: 'FWD',
    age: 22,
    nationality: 'United States',
    countryCode: 'US',
    photo: playerImg('jffcxwhnikqc6rc60keg.jpg'),
    baseSalary: 120_000,  // MLSPA Oct 2026
    guaranteedCompensation: 120_000,
    tamApplied: 0,
    gamApplied: 0,
    budgetCharge: 0, // Supplemental / GA - no budget charge either way
    contractEnd: 'Dec 2027',
    designation: 'GA',
    rosterSlot: 'Supplemental',
    isInternational: false,
    isHomegrown: false,
    isU22: false,
    isDP: false,
    isGenerationAdidas: true,
    marketValue: 300_000,
    onLoan: {
      club: 'Falkirk FC',
      league: 'Scottish Premiership',
      through: 'June 2027',
      recallOption: 'January 2027',
      hasPurchaseOption: false,
      occupiesSlots: false,
      announcedDate: '2026-08-26',
      source: 'https://www.austinfc.com/news/cj-fodrey-loaned-to-falkirk-fc',
    },
  },
];

// ============ HELPER FUNCTIONS ============

export function getPlayersByPosition(positionGroup: PositionGroup): AustinFCPlayer[] {
  return austinFCRoster.filter(p => p.positionGroup === positionGroup);
}

export function getPlayersByDesignation(designation: PlayerDesignation): AustinFCPlayer[] {
  return austinFCRoster.filter(p => p.designation === designation);
}

export function getInternationalPlayers(): AustinFCPlayer[] {
  return austinFCRoster.filter(p => p.isInternational);
}

export function getHomegrownPlayers(): AustinFCPlayer[] {
  return austinFCRoster.filter(p => p.isHomegrown);
}

export function getU22Players(): AustinFCPlayer[] {
  return austinFCRoster.filter(p => p.isU22);
}

export function getDPs(): AustinFCPlayer[] {
  return austinFCRoster.filter(p => p.isDP);
}

export function getSeniorRoster(): AustinFCPlayer[] {
  return austinFCRoster.filter(p => p.rosterSlot === 'Senior');
}

export function getSupplementalRoster(): AustinFCPlayer[] {
  return austinFCRoster.filter(p => p.rosterSlot === 'Supplemental');
}

// ============ CAP CALCULATIONS ============

export interface RosterCapSummary {
  // Counts
  totalPlayers: number;
  seniorRosterCount: number;
  supplementalRosterCount: number;
  dpCount: number;
  tamCount: number;
  u22Count: number;
  internationalCount: number;
  homegrownCount: number;
  generationAdidasCount: number;
  
  // Salary/Budget
  totalGuaranteedComp: number;  // What players actually earn
  totalBudgetCharge: number;   // What counts against cap
  /** Charge before any TAM/GAM, so buydowns are not counted twice against the budget. */
  preBuydownCharge: number;
  capSpaceRemaining: number;
  capUsagePercent: number;
  
  // Breakdown of cap savings by mechanism
  dpSavings: number;           // DP salaries - DP cap charges ($803K each)
  u22Savings: number;          // U22 salaries - U22 cap charges ($200K each)
  supplementalSavings: number; // Supplemental roster salaries (don't count)
  tamGamBuydowns: number;      // Actual TAM/GAM applied
  
  // TAM/GAM Usage
  tamUsed: number;
  tamAvailable: number;
  gamUsed: number;
  gamAvailable: number;
  
  // Slots
  dpSlotsUsed: number;
  dpSlotsAvailable: number;
  u22SlotsUsed: number;
  u22SlotsAvailable: number;
  internationalSlotsUsed: number;
  internationalSlotsAvailable: number;
  seniorSlotsAvailable: number;
  supplementalSlotsAvailable: number;
}

export function calculateRosterCapSummary(): RosterCapSummary {
  const senior = getSeniorRoster();
  const supplemental = getSupplementalRoster();
  const dps = getDPs();
  const tams = getPlayersByDesignation('TAM');
  const u22s = getU22Players();
  const intl = getInternationalPlayers();
  const homegrown = getHomegrownPlayers();
  const ga = austinFCRoster.filter(p => p.isGenerationAdidas);
  
  const totalGuaranteedComp = austinFCRoster.reduce((sum, p) => sum + p.guaranteedCompensation, 0);
  const totalBudgetCharge = austinFCRoster.reduce((sum, p) => sum + p.budgetCharge, 0);
  const capSpaceRemaining = MLS_2026_RULES.salaryBudget - totalBudgetCharge;
  
  // Calculate savings by mechanism
  // DP Savings: Their actual salary minus their capped charge ($803,125)
  const dpSavings = dps.reduce((sum, p) => {
    return sum + (p.guaranteedCompensation - MLS_2026_RULES.dpBudgetCharge);
  }, 0);
  
  // U22 Savings: Their actual salary minus their capped charge ($200,000)
  const u22Savings = u22s.reduce((sum, p) => {
    return sum + (p.guaranteedCompensation - MLS_2026_RULES.u22BudgetCharge);
  }, 0);
  
  // Supplemental Savings: Their entire salary (they don't count against cap)
  const supplementalSavings = supplemental.reduce((sum, p) => sum + p.guaranteedCompensation, 0);
  
  // TAM/GAM usage (explicit buydowns tracked on players)
  const tamUsed = austinFCRoster.reduce((sum, p) => sum + p.tamApplied, 0);
  const gamUsed = austinFCRoster.reduce((sum, p) => sum + p.gamApplied, 0);
  const tamGamBuydowns = tamUsed + gamUsed;
  
  return {
    totalPlayers: austinFCRoster.length,
    seniorRosterCount: senior.length,
    supplementalRosterCount: supplemental.length,
    dpCount: dps.length,
    tamCount: tams.length,
    u22Count: u22s.length,
    internationalCount: intl.length,
    homegrownCount: homegrown.length,
    generationAdidasCount: ga.length,
    
    totalGuaranteedComp,
    totalBudgetCharge,
    preBuydownCharge: totalBudgetCharge + tamGamBuydowns,
    capSpaceRemaining,
    capUsagePercent: Math.round((totalBudgetCharge / MLS_2026_RULES.salaryBudget) * 100),
    
    // Savings breakdown
    dpSavings,
    u22Savings,
    supplementalSavings,
    tamGamBuydowns,
    
    tamUsed,
    tamAvailable: MLS_2026_RULES.tamAnnual - tamUsed,
    gamUsed,
    gamAvailable: MLS_2026_RULES.gamAnnual - gamUsed,
    
    dpSlotsUsed: dps.length,
    dpSlotsAvailable: 3 - dps.length,
    u22SlotsUsed: u22s.length,
    u22SlotsAvailable: 3 - u22s.length,
    internationalSlotsUsed: intl.length,
    internationalSlotsAvailable: AUSTIN_FC_INTL_SLOTS_TOTAL - intl.length,
    seniorSlotsAvailable: MLS_2026_RULES.maxSeniorRoster - senior.length,
    supplementalSlotsAvailable: MLS_2026_RULES.maxSupplementalRoster - supplemental.length,
  };
}

export function formatSalary(amount: number): string {
  const isNegative = amount < 0;
  const absAmount = Math.abs(amount);
  const prefix = isNegative ? '-' : '';
  
  if (absAmount >= 1_000_000) {
    return `${prefix}$${(absAmount / 1_000_000).toFixed(2)}M`;
  } else if (absAmount >= 1_000) {
    return `${prefix}$${Math.round(absAmount / 1_000)}K`;
  }
  return `${prefix}$${absAmount.toLocaleString()}`;
}

export function getFlag(nationality: string): string {
  return countryFlags[nationality] || '🏳️';
}

export function getDesignationBadge(player: AustinFCPlayer): { label: string; color: string; bgColor: string } {
  if (player.isDP) {
    return { label: 'DP', color: 'text-amber-400', bgColor: 'bg-amber-500/20' };
  }
  if (player.designation === 'TAM') {
    return { label: 'TAM', color: 'text-blue-400', bgColor: 'bg-blue-500/20' };
  }
  if (player.isU22) {
    return { label: 'U22', color: 'text-purple-400', bgColor: 'bg-purple-500/20' };
  }
  if (player.isHomegrown) {
    return { label: 'HG', color: 'text-green-400', bgColor: 'bg-green-500/20' };
  }
  if (player.isGenerationAdidas) {
    return { label: 'GA', color: 'text-cyan-400', bgColor: 'bg-cyan-500/20' };
  }
  if (player.rosterSlot === 'Supplemental') {
    return { label: 'SUP', color: 'text-pink-400', bgColor: 'bg-pink-500/20' };
  }
  return { label: 'SR', color: 'text-slate-300', bgColor: 'bg-slate-500/20' };
}
