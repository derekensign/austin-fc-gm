/**
 * Look for official news that probably changes the roster or cap, and open one issue per story.
 *
 * Run every weekday by .github/workflows/roster-news.yml. A plain keyword filter: it over-flags on
 * purpose, because whoever handles the issue confirms the story first. Each issue holds only the
 * story's title and link. Set DRY_RUN=true to print instead of opening issues.
 */
import { execFileSync } from 'node:child_process';

const DRY_RUN = process.env.DRY_RUN === 'true';
const LABEL = 'roster-news';
const LOOKBACK_DAYS = Number(process.env.LOOKBACK_DAYS ?? 14);
/** Everything published before this is already on the site. */
const BASELINE = process.env.BASELINE ?? '2026-12-30T17:00:00Z';

const CLUB_MOVE =
  /\b(sign(s|ed|ing)?|re-sign\w*|acquir\w*|trad(e|es|ed|ing)|loan\w*|transfer\w*|contract\w*|extension|option\w*|waive\w*|buyout|bought out|part(s|ed)? ways|depart\w*|terminat\w*|recall\w*|selects|selected|draft|homegrown|designated player|u22|international (roster )?slots?|allocation money|roster)\b/i;
const NOT_FIRST_TEAM = /\b(academy|foundation|austin fc ii|season ticket|partner(s|ship)?|sponsor\w*|jersey|gala)\b/i;
const LEAGUE_RULES = /\b(roster (rules|regulations|construction)|salary (budget|cap)|allocation money|cba|collective bargaining)\b/i;

const SOURCES = [
  { site: 'https://www.austinfc.com', wanted: (title) => CLUB_MOVE.test(title) && !NOT_FIRST_TEAM.test(title) },
  { site: 'https://www.mlssoccer.com', wanted: (title) => LEAGUE_RULES.test(title) },
];

async function getPage(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': 'verdemanager-news-check' },
        signal: AbortSignal.timeout(30_000),
      });
      if (!response.ok) throw new Error(`${response.status} from ${url}`);
      return await response.text();
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 3_000));
    }
  }
}

const ENTITIES = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
const decode = (text) =>
  text
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, hex, code) => String.fromCodePoint(Number.parseInt(code, hex ? 16 : 10)))
    .replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all);
/** Keep titles to one line of plain text, so a headline cannot add formatting or mentions. */
const plain = (text) => decode(text).replace(/[\s`<>[\]@#*_|]+/g, ' ').trim().slice(0, 180);

function gh(...args) {
  return execFileSync('gh', args, { encoding: 'utf8' });
}

const cutoff = new Date(Math.max(Date.parse(BASELINE), Date.now() - LOOKBACK_DAYS * 86_400_000));
const found = [];

for (const { site, wanted } of SOURCES) {
  const page = await getPage(`${site}/news/`);
  const stories = new Map();
  for (const [tag] of page.matchAll(/<a\b[^>]*href="\/news\/[a-z0-9-]+"[^>]*>/g)) {
    const slug = tag.match(/href="\/news\/([a-z0-9-]+)"/)[1];
    const title = tag.match(/\btitle="([^"]*)"/)?.[1];
    if (title) stories.set(slug, plain(title));
  }
  // An empty list means the page changed, not that there is no news.
  if (stories.size < 5) throw new Error(`Only ${stories.size} stories found on ${site}/news/. Has the page layout changed?`);

  for (const [slug, title] of stories) {
    if (!wanted(title)) continue;
    const url = `${site}/news/${slug}`;
    const published = (await getPage(url)).match(/"datePublished":\s*"([^"]+)"/)?.[1];
    if (!published) throw new Error(`No publication date on ${url}`);
    if (new Date(published) >= cutoff) found.push({ key: url, title, url, published });
  }
  console.log(`${site}: ${stories.size} stories read`);
}

// A new union salary list replaces our estimates.
const guide = 'https://www.mlsplayers.org/salary-guide';
const release = (await getPage(guide)).match(/as of ([A-Z][a-z]+ \d{1,2}, \d{4})/i)?.[1];
if (!release) throw new Error(`No release date on ${guide}. Has the page layout changed?`);
const { MLSPA_RELEASE_DATE } = await import('../../src/data/mlspa-salaries-scraped.ts');
if (Date.parse(release) > Date.parse(MLSPA_RELEASE_DATE)) {
  found.push({ key: `${guide} (${release})`, title: `New MLSPA salary list, ${release}`, url: guide, published: release });
}

const existing = DRY_RUN
  ? []
  : JSON.parse(gh('issue', 'list', '--label', LABEL, '--state', 'all', '--limit', '1000', '--json', 'body')).map((issue) => issue.body);

for (const { key, title, url, published } of found) {
  if (existing.some((body) => body.split('\n').includes(`Story: ${key}`))) continue;
  console.log(`Flagged: ${title} (${published}) ${url}`);
  if (DRY_RUN) continue;
  const body = `Story: ${key}\n\nPublished: ${published}\n\nThe weekday news check flagged this from its headline. It may not affect the roster.`;
  gh('issue', 'create', '--title', `Roster news: ${title}`, '--label', LABEL, '--body', body);
}
if (found.length === 0) console.log('Nothing new.');
