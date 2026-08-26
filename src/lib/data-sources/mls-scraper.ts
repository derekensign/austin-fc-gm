/**
 * MLS Website Scraper
 * Scrapes standings and other data from mlssoccer.com
 * 
 * Source: https://www.mlssoccer.com/standings/
 * 
 * IMPORTANT: Puppeteer is a devDependency - this module won't work on Vercel.
 * Scraping should be done locally and data committed to the repo.
 */

import { getCached, setCache } from '../cache/file-cache';
import {
  MLS_2026_EASTERN_STANDINGS,
  MLS_2026_WESTERN_STANDINGS,
  MLS_STANDINGS_LAST_UPDATED,
  MLS_STANDINGS_SEASON,
} from '@/data/mls-standings-2026';

// Dynamic import for puppeteer (devDependency - may not be available on Vercel)
let puppeteer: typeof import('puppeteer') | null = null;

async function loadPuppeteer() {
  if (!puppeteer) {
    try {
      puppeteer = await import('puppeteer');
    } catch {
      throw new Error(
        'Puppeteer is not available. This feature requires running locally with puppeteer installed (npm install puppeteer).'
      );
    }
  }
  return puppeteer;
}

export interface MLSStanding {
  rank: number;
  team: {
    name: string;
    abbreviation: string;
    logo?: string;
  };
  conference: 'Eastern' | 'Western';
  points: number;
  gamesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  homeRecord?: string;
  awayRecord?: string;
  lastFive?: string;
  pointsPerGame?: number;
}

export interface MLSStandingsData {
  eastern: MLSStanding[];
  western: MLSStanding[];
  lastUpdated: string;
  season: number;
}

const CACHE_KEY = `mls-standings-${MLS_STANDINGS_SEASON}`;
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

/**
 * Scrape MLS standings from mlssoccer.com
 */
export async function scrapeMLSStandings(forceRefresh = false): Promise<MLSStandingsData | null> {
  // Check cache first
  if (!forceRefresh) {
    const cached = await getCached<MLSStandingsData>(CACHE_KEY);
    if (cached) {
      console.log('Using cached MLS standings');
      return cached;
    }
  }

  console.log('Scraping MLS standings from mlssoccer.com...');

  let browser;
  try {
    const pptr = await loadPuppeteer();
    browser = await pptr.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    
    // Set a reasonable viewport
    await page.setViewport({ width: 1280, height: 800 });
    
    // Navigate to standings page
    await page.goto('https://www.mlssoccer.com/standings/', {
      waitUntil: 'networkidle2',
      timeout: 30000,
    });

    // Wait for the standings table to load
    await page.waitForSelector('table', { timeout: 15000 });

    // Extract standings data
    const standingsData = await page.evaluate(() => {
      const eastern: any[] = [];
      const western: any[] = [];
      
      // Find all tables on the page
      const tables = document.querySelectorAll('table');
      
      tables.forEach((table, tableIndex) => {
        const rows = table.querySelectorAll('tbody tr');
        const isEastern = tableIndex === 0; // Assuming first table is Eastern
        
        rows.forEach((row, rowIndex) => {
          const cells = row.querySelectorAll('td');
          if (cells.length < 5) return;
          
          // Extract team name from the row
          const teamCell = cells[0];
          const teamNameEl = teamCell.querySelector('span, a, div');
          const teamName = teamNameEl?.textContent?.trim() || cells[0]?.textContent?.trim() || '';
          
          // Extract team logo if available
          const logoEl = teamCell.querySelector('img');
          const logo = logoEl?.getAttribute('src') || '';
          
          // Extract numeric values
          const getValue = (index: number): number => {
            const text = cells[index]?.textContent?.trim() || '0';
            return parseInt(text, 10) || 0;
          };
          
          // Standard MLS standings table format:
          // Team | GP | W | L | T | GF | GA | GD | PTS
          const standing = {
            rank: rowIndex + 1,
            team: {
              name: teamName,
              abbreviation: teamName.substring(0, 3).toUpperCase(),
              logo: logo,
            },
            conference: isEastern ? 'Eastern' : 'Western',
            gamesPlayed: getValue(1),
            wins: getValue(2),
            losses: getValue(3),
            draws: getValue(4),
            goalsFor: getValue(5),
            goalsAgainst: getValue(6),
            goalDiff: getValue(7),
            points: getValue(8),
          };
          
          if (isEastern) {
            eastern.push(standing);
          } else {
            western.push(standing);
          }
        });
      });
      
      return { eastern, western };
    });

    await browser.close();

    // Validate we got data and it looks correct
    // Check if team names look valid (not just numbers/ranks)
    const hasValidTeamNames = (standings: any[]) => 
      standings.some(s => s.team.name && isNaN(Number(s.team.name)) && s.team.name.length > 2);
    
    if (standingsData.eastern.length === 0 && standingsData.western.length === 0) {
      console.error('No standings data extracted');
      return getStaticStandings();
    }
    
    // If team names look like numbers (parsing failed), use the static snapshot
    if (!hasValidTeamNames(standingsData.eastern) && !hasValidTeamNames(standingsData.western)) {
      console.warn('Scraped data has invalid team names, using the static real-data snapshot');
      return getStaticStandings();
    }

    const result: MLSStandingsData = {
      eastern: standingsData.eastern as MLSStanding[],
      western: standingsData.western as MLSStanding[],
      lastUpdated: new Date().toISOString(),
      season: MLS_STANDINGS_SEASON,
    };

    // Cache the result
    await setCache(CACHE_KEY, result, CACHE_TTL);
    console.log(`Scraped ${result.eastern.length} Eastern + ${result.western.length} Western teams`);

    return result;
  } catch (error) {
    console.error('Error scraping MLS standings:', error);
    if (browser) await browser.close();
    
    // Fall back to the committed real-data snapshot
    return getStaticStandings();
  }
}

/**
 * Get Austin FC's standing from the scraped data
 */
export async function getAustinFCStanding(forceRefresh = false): Promise<MLSStanding | null> {
  const standings = await scrapeMLSStandings(forceRefresh);
  if (!standings) return null;
  
  // Austin FC is in the Western Conference
  const austinStanding = standings.western.find(
    s => s.team.name.toLowerCase().includes('austin')
  );
  
  return austinStanding || null;
}

/**
 * Static standings fallback — REAL data, not mock data.
 *
 * This is the production data path, not just a dev convenience: Puppeteer is a devDependency and
 * cannot launch on Vercel, so every deployed request lands here. The values come from
 * `src/data/mls-standings-2026.ts`, regenerated by `scripts/fetch-mls-standings.ts`.
 */
function getStaticStandings(): MLSStandingsData {
  return {
    eastern: MLS_2026_EASTERN_STANDINGS,
    western: MLS_2026_WESTERN_STANDINGS,
    lastUpdated: MLS_STANDINGS_LAST_UPDATED,
    season: MLS_STANDINGS_SEASON,
  };
}

/**
 * Get all standings with Austin FC highlighted
 */
export async function getAllStandingsWithAustin(forceRefresh = false): Promise<{
  standings: MLSStandingsData;
  austinFC: MLSStanding | null;
} | null> {
  const standings = await scrapeMLSStandings(forceRefresh);
  if (!standings) return null;
  
  const austinFC = standings.western.find(
    s => s.team.name.toLowerCase().includes('austin')
  ) || null;
  
  return { standings, austinFC };
}

