# Austin FC GM - Project Context

## Project Overview

Verde Manager - An Austin FC roster management and lineup builder application built with Next.js, React, and TypeScript.

**Live URL:** https://verdemanager.com (also: https://austinfc-gm.vercel.app)

**Key Features:**
- Interactive lineup builder with drag-and-drop players
- Formation selector with tactical overlays
- Roster management with salary cap tracking
- MLS transfer market data integration
- PNG/PDF export of lineups

## Tech Stack

- **Framework:** Next.js 16.1.3 (Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom CSS variables
- **State Management:** React Context API
- **Animation:** Framer Motion
- **Export:** html-to-image, jsPDF

## Project Structure

```
src/
├── app/                      # Next.js app router pages
│   ├── lineup/              # Lineup builder page
│   └── mls-market/          # MLS transfer market (in development)
├── components/
│   ├── layout/              # Layout components (Sidebar, etc.)
│   └── lineup/              # Lineup builder components
│       ├── SoccerField.tsx  # Soccer field with id="lineup-field"
│       ├── LineupExporter.tsx # PNG/PDF export functionality
│       ├── DraggablePlayer.tsx
│       └── FormationSelector.tsx
├── context/
│   ├── LineupContext.tsx    # Lineup state management
│   └── AllocationContext.tsx # Salary cap tracking
├── data/                     # Static data files
│   ├── austin-fc-roster.ts  # Current roster data
│   └── mls-transfers-*.json # Transfer market data
└── lib/                      # Utility functions
```

## Data Sources

### MLS Player Stats (2025 Season)

**Source:** MLSSoccer.com Stats Page
**Scraping Script:** `scripts/scrape-mls-stats-all-pages.ts`
**Last Updated:** Feb 13, 2026

- **Total Players Scraped:** 1011 players across 34 pages
- **JSON Data:** `data/mls-player-stats-2025.json` (178KB, all 1011 players)
- **TypeScript Export:** `src/data/mls-stats.ts` → `leaguePlayerStats` array (top 84 players)
- **Selection Criteria:** Top 50 goal scorers + Top 50 assist providers (deduplicated)

**Column Mapping (CORRECTED):**
- GP, GS, Mins, Sub, **G** (index 4), Pass%, **A** (index 6), Conv%, SOT, KP, **xG** (index 10), F, FS, OFF, YC, RC

**Key Stats Tracked:**
- Goals, Assists, Minutes Played, Appearances, Games Started, xG (Expected Goals)

**Important Notes:**
- Team abbreviations are mapped to full names in `generate-top-players-ts.ts`
- Initial scraping had goals/assists columns swapped - this has been corrected
- Uses Playwright with `button[aria-label="Next results"]` selector for pagination
- Includes notable players: L. Messi (29G 19A), D. Bouanga (24G 9A), S. Surridge (24G 5A)

## Known Issues & Solutions

### PNG/PDF Export Sizing

**Problem:** Exported lineup images were coming out tiny and distorted because the export function used hardcoded dimensions (2400x3200) that didn't match the actual DOM element size.

**Solution (Feb 2026):** Updated `LineupExporter.tsx` to use actual element dimensions via `getBoundingClientRect()`:

```typescript
// Get the actual element dimensions
const rect = element.getBoundingClientRect();

const dataUrl = await toPng(element, {
  quality: 1.0,
  backgroundColor: '#1a1a1a',
  pixelRatio: 4, // High resolution export (4x the screen resolution)
  width: rect.width,
  height: rect.height,
});
```

**Key takeaway:** When using `html-to-image` library, always use the actual element dimensions rather than hardcoded values to ensure correct scaling.

### Export Target Element

The export function targets the element with `id="lineup-field"` which is located in `SoccerField.tsx`. This element contains:
- Soccer field background image (`/public/soccer-field.png`)
- Tactical overlays (when enabled)
- Player positioning layer with draggable players

## Development Guidelines

### CSS Variables

The project uses CSS custom properties for theming:
- `--verde`: Austin FC green (#A4D825)
- `--obsidian`: Dark background colors
- `--obsidian-light`: Lighter dark shade
- `--obsidian-lighter`: Card borders

### Component Patterns

1. **Drag and Drop:** Uses Framer Motion's drag functionality with `dragSnapToOrigin={true}` for bench players
2. **State Management:** Context providers wrap pages that need shared state
3. **Export Functionality:** Always test exports at different viewport sizes since dimensions are derived from DOM

### Dev Server

```bash
npm run dev  # Runs on http://localhost:3000
```

**Note:** If you see a lock error, kill existing Next.js processes and remove `.next/dev/lock`

## Data Management

### Roster Data
- Located in `src/data/austin-fc-roster.ts`
- Contains player info: name, number, position, salary, etc.
- Used throughout the app for lineup building and roster management

### Transfer Data
- Multiple JSON files in `data/` directory
- Scripts in `scripts/` folder scrape transfer market data
- Integration with MLS market page (in development)

## Git Workflow

- **Main Branch:** `main`
- **Remote:** `origin`
- Standard feature branch workflow recommended

## Deployment

Hosted on Vercel with automatic deployments from main branch.

## Future Considerations

1. **MLS Market Integration:** New `/mls-market` route is in development
2. **Mobile Responsiveness:** Lineup builder works on mobile but could be optimized
3. **Player Photos:** Some players missing photos, fallback shows initials
4. **Export Formats:** Consider adding more export options (SVG, higher res PNG)

## Tips for AI Assistants

1. **Before modifying exports:** Always test with actual DOM dimensions, not assumptions
2. **State updates:** Use the Context API hooks (`useLineup()`, `useAllocation()`) for state
3. **Player data:** Check `austin-fc-roster.ts` for current roster before suggesting changes
4. **Tactical features:** Formation positions and tactical overlays are tightly coupled
5. **CSS:** Prefer Tailwind classes, but use CSS variables for theme colors

## Recent Changes

- **2026-08-26:** Real MLS 2026 standings + estimated-salary asterisks. Details below.
- **2026-08-26:** Full site update for the secondary (summer) transfer window close. Details below.
- **2026-02-13:** Added real 2025 MLS player stats (goals, assists, minutes, appearances) from MLSSoccer.com
- **2026-02-13:** Created Playwright scraper to fetch league-wide 2025 stats for MLS market feature
- **2026-02-13:** Updated `src/data/mls-stats.ts` with 30 top MLS players (2025 season data)
- **2026-02-13:** Fixed PNG/PDF export sizing issue by using actual element dimensions
- **2026-02-13:** Moved project to `/Users/derekensing/soccer-projects/` directory structure

## 2025 MLS Stats Integration

Successfully scraped and integrated 2025 MLS season stats for the MLS market feature:

**Data Source:** MLSSoccer.com stats page
**Scraper:** `scripts/scrape-mls-2025-final.ts` (Playwright-based)
**Data File:** `data/mls-player-stats-2025.json` (30 top players)
**Integration:** `src/data/mls-stats.ts` (TypeScript format)

**Stats included:**
- Goals and assists
- Games played and minutes
- Player names and teams

**Top performers (2025):**
- Messi (Inter Miami): 2G, 29A
- Bouanga (LAFC): 2G, 24A
- Musovski (Seattle): 15G, 14A

**Note:** API-Football free plan only has 2022-2024 access, so we used web scraping for 2025 data.

## August 2026 Transfer Window Update

Site-wide refresh after the MLS secondary transfer window closed on **August 26, 2026**.
All dates below were confirmed against `time[datetime]` values on austinfc.com press releases
via `scripts/scrape-austin-fc-transactions.ts` (output: `src/data/austin-fc-transactions-scraped.json`).

### Moves reflected

| Date | Move | Terms |
|---|---|---|
| Jun 16, 2026 | Robert Taylor buyout | Second/final 2026 buyout used |
| Jun 30, 2026 | Przemysław Płacheta IN | Free agent from Oxford United (salary ESTIMATED) |
| Jul 1, 2026 | Intl slot → Real Salt Lake | $235K 2026 GAM; **slot returns only after the 2026 season** |
| Jul 2, 2026 | Dani Pereira → CF Montréal | $1.4M 2026 GAM + $700K 2027 GAM + up to $250K conditional |
| Jul 30, 2026 | Nicolás Dubersarsky LOAN | Club Atlético Tigre through Jun 2027; Tigre purchase option |
| Jul 31, 2026 | Jorge Alastuey IN | First-team deal from Austin FC II; guaranteed 2026 + 2027 options |
| Aug 26, 2026 | Owen Wolff → Sporting KC | **$4.5M CASH** + up to $3.1M conditional; frees a U22 slot |
| Aug 26, 2026 | Jayden Nelson → Bolton | $1.1M guaranteed + up to $1.225M conditional; frees an intl slot |
| Aug 26, 2026 | CJ Fodrey LOAN | Falkirk FC through Jun 2027; Austin recall option Jan 2027 |

Post-window roster: **22 active + 2 out on loan**, 16 senior / 6 supplemental, 3 DP / 1 U22,
6 international slots used of 6 available (8 base − 2 traded).

### CASH vs GAM — important modeling rule

Intra-MLS **cash** trades and international sale proceeds go to **ownership, not the GAM pool**.
They cannot buy down a budget charge and cannot be traded. Tracked separately:

- New `AllocationTransaction` type `TRANSFER_FEE_RECEIVED` in `src/data/austin-fc-allocation-money.ts`.
  Safe to add because `getGAMBalanceByYear`/`getTAMBalanceByYear` early-return unless the type
  string contains `GAM`/`TAM`.
- New `cashFromSales2026` block on `AUSTIN_FC_2026_ALLOCATION_POSITION`
  ($5.6M guaranteed / up to $9.925M with conditionals).
- GAM from a **foreign** sale accrues only on a **gain**. Both the Bukari and Nelson sales were
  at a loss versus acquisition cost, so both are booked at **$0 GAM** (documented as an
  assumption, not a verified figure).

### Loaned-out players

Players on outgoing loans live in a separate `austinFCLoanedOut` export, deliberately **not** in
`austinFCRoster`. Everything downstream (cap totals, slot counts, lineup builder, chat context,
valuations) consumes `austinFCRoster`, so keeping loans out means all 11 consumers stay correct
with no per-consumer filtering. The `onLoan` field carries club/league/through/recall/purchase
details. The roster page renders them in an "Out on Loan" section below the table.

### Bugs fixed along the way

- `AUSTIN_FC_2026_INTL_SLOTS_TRADED` was 1; the RSL press release says the slot returns only at
  the conclusion of the 2026 season, so it is **2** (LA Galaxy + RSL).
- The Pereira trade GAM (+$1.4M 2026, +$700K 2027) existed as transactions but was never folded
  into the position objects, so Free GAM was understated by $1.4M.
- The GAM breakdown panels on `/transactions` and in `SalaryCapCard` listed only some of the
  credits/debits, so the rows did not sum to the displayed Free GAM. Both now show intl-slot
  trades, the Pereira trade, the Taylor debit and carryover.
- `src/data/valuations.ts` had a hand-maintained Austin FC block two windows stale (still listed
  Driussi, Pereira, Wolff). Austin rows are now **derived from `austinFCRoster`**; only non-Austin
  comparables are hand-maintained.

### New script

`scripts/scrape-roster-photo-map.ts` — pairs each roster player with its Cloudinary headshot
asset ID. The older `scrape-roster-images.ts` prints names and URLs as two unpaired lists.

Gotchas encountered:
- Roster link text is only "Player Page", so the player name comes from the URL slug.
- The headshot sits outside the anchor, so the script walks up to 8 ancestor levels for an
  `mls-atx/` img.
- Do **not** use named arrow functions inside `page.evaluate()` — tsx/esbuild injects a `__name`
  helper that is not defined in the browser context (`ReferenceError: __name is not defined`).

### Running the scrapers

`node_modules/.bin` has no tsx/ts-node, and system node is 18.x while package.json requires 22.x:

```bash
source ~/.nvm/nvm.sh && nvm use 22.22.2 && npx --yes tsx@4 scripts/<script>.ts
```

## MLS Standings (2026) — real data

**The static fallback IS the production data path.** `src/lib/data-sources/mls-scraper.ts` needs
Puppeteer, which is a devDependency that cannot launch on Vercel, so every deployed request falls
through to the static snapshot. Before this change that fallback was a hand-written function named
`getMockStandings()` frozen at **April 12, 2026** — so the live site showed four-month-old standings.

Now:

- `.github/scripts/update-standings.mjs` pulls real standings from ESPN's public JSON endpoints
  (no browser required) and writes `src/data/mls-standings.ts`.
  - Standings: `site.api.espn.com/apis/v2/sports/soccer/usa.1/standings?season=2026`
  - Schedule:  `site.api.espn.com/apis/site/v2/sports/soccer/usa.1/teams/<id>/schedule?season=2026`
  - ESPN returns stats as a flat `{name, value}` array, not named fields — look each up by name.
  - Entries come back in arbitrary order; sort by the `rank` stat ESPN supplies.
  - Standings carry no form column, so last-5 form is derived by replaying each club's completed
    fixtures. ESPN returns events newest-first, so sort ascending before slicing the tail.
  - Note ESPN's `pointsFor`/`pointsAgainst`/`pointDifferential` are **goals**, and `ties` is draws.
- `getMockStandings()` → `getStaticStandings()`, reading the generated file. Renamed because
  calling real committed data "mock" is what let it rot unnoticed.
- `transformStandings()` in `/api/data/refresh` now passes `lastFive` through as `form`
  (it was hardcoded `''`, so the Recent Form widget never rendered).
- `CACHE_KEY` and the scraped-result `season` were both still `2025`; now driven by
  `MLS_STANDINGS_SEASON`.
- `teamStats` in `src/data/roster.ts` was an **unused** export frozen at `points: 0` /
  "Season not started". Now derived from the standings snapshot so it can't drift.

The file is now `src/data/mls-standings.ts`, refreshed daily by `.github/workflows/standings.yml`, which pushes
to main only when the table changed and its checks pass. By hand: `node .github/scripts/update-standings.mjs`.
The script only knows the seasons it lists: add the next to its `SEASONS` map before it starts.

Austin FC final 2026 regular season: **14th West**, 8-16-10, 34 pts, 42 GF / 65 GA (−23), form LWLLL.

**Offseason state (Dec 30, 2026):** `austinFCRoster` is the 2027 Sprint Season squad, but cap math still
uses `MLS_2026_RULES`. `arrives` marks signings who join in January and `loanedFrom` marks loans in.
International slots come from `AUSTIN_FC_INTL_SLOTS_TOTAL` (10 for the 2027 Sprint Season).

## Estimated-salary asterisks

Salaries come from the MLSPA guide at https://www.mlsplayers.org/salary-guide (plain HTML table, latest release:
October 9, 2026). It covers everyone under MLS contract, so look up new arrivals from other MLS clubs there. Guilherme
Biro is listed as "Guilherme da Trindade Dubas". Four players still carry estimates: **Giancarlo Sacaza**,
**Eze Onuoha** and **Matthew Van Horn** joined later (league minimums), and **Christian Ramirez** signed a new deal
on October 16, so the published figure is for the old one.

A `salaryEstimated?: boolean` flag on `AustinFCPlayer` marks them, and it is surfaced everywhere a
figure appears so a viewer can tell a guess from a sourced number:

- `src/data/roster.ts` — the derived `Player` type had no passthrough, which is what blocked the
  flag from reaching the roster table (that page imports `roster`, not `austinFCRoster`).
- `/roster` — amber `*` on both the cap-hit and salary cells, a legend entry, and a footnote that
  **names the players**. The footnote list is derived by filtering `roster`, not hardcoded, so it
  can never disagree with the asterisks actually rendered.
- `RosterOverview` — asterisk on the salary figure only, suppressed in market-value mode.
- `/api/chat` — tags those salaries `[ESTIMATED]` in the roster list and adds an explicit
  instruction to say so when citing one, since the prompt otherwise tells the model the roster
  block is the source of truth.
