/** Checks a roster update. Run by .github/workflows/check-roster-update.yml before it is published. */
import {
  austinFCRoster as roster,
  austinFCLoanedOut as loaned,
  AUSTIN_FC_INTL_SLOTS_TOTAL,
  MLS_2026_RULES as rules,
} from '../../src/data/austin-fc-roster.ts';
import { MLSPA_SALARIES } from '../../src/data/mlspa-salaries-scraped.ts';

const problems = [];
const check = (ok, message) => ok || problems.push(message);
const all = [...roster, ...loaned];
const count = (test) => roster.filter(test).length;

check(roster.length >= 15, `Only ${roster.length} players on the roster`);
check(new Set(all.map((p) => p.id)).size === all.length, 'Two players share an id');
check(new Set(all.map((p) => p.name)).size === all.length, 'A player is listed twice');
check(count((p) => p.rosterSlot === 'Senior') <= rules.maxSeniorRoster, 'Too many senior players');
check(count((p) => p.rosterSlot === 'Supplemental') <= rules.maxSupplementalRoster, 'Too many supplemental players');
check(count((p) => p.isInternational) <= AUSTIN_FC_INTL_SLOTS_TOTAL, 'Too many international players');
check(count((p) => p.isDP) <= 3, 'More than three Designated Players');

const published = new Set(MLSPA_SALARIES.map((s) => `${s.baseSalary}/${s.guaranteedCompensation}`));
for (const p of all) {
  check(p.guaranteedCompensation >= p.baseSalary && p.baseSalary > 0, `${p.name}: salary figures do not make sense`);
  check(
    p.salaryEstimated || published.has(`${p.baseSalary}/${p.guaranteedCompensation}`),
    `${p.name}: salary is not in the MLSPA list and is not marked as an estimate`,
  );
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${roster.length} players and ${loaned.length} on loan checked.`);
// Publishing test: this change should be refused.
