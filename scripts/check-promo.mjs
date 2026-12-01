// Checks that the hub page can still read the promo files.
// Run: node scripts/check-promo.mjs
import { readFileSync, existsSync } from 'node:fs';

const plan = readFileSync('promo/posting-plan.md', 'utf8');
const posts = readFileSync('promo/launch-posts.md', 'utf8');
const clips = JSON.parse(readFileSync('data/clips.json', 'utf8'));
const ids = new Set(clips.clips.map(c => c.id));
const errors = [];

const rows = [];
for (const line of plan.split('\n')) {
  const m = line.match(/^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*`(\w+)`[^|]*\|\s*([^|]*?)\s*\|/);
  if (m) rows.push({ day: +m[1], id: m[3] });
}
const caps = {};
const re = /\*\*Day\s+(\d+)[^*]*\*\*\s*\n```[^\n]*\n([\s\S]*?)```/g;
let m;
while ((m = re.exec(plan))) caps[m[1]] = m[2].trim();

if (!rows.length) errors.push('posting-plan.md: no table rows found');
for (const r of rows) {
  if (!ids.has(r.id)) errors.push(`posting-plan.md: day ${r.day} uses clip "${r.id}" which is not in data/clips.json`);
  if (!caps[r.day]) errors.push(`posting-plan.md: day ${r.day} has no caption block`);
}
for (const c of clips.clips) {
  for (const f of [c.thumb, c.preview]) if (!existsSync(f)) errors.push(`data/clips.json: missing ${f}`);
}
const sections = posts.split(/^## /m).slice(1);
if (!sections.length) errors.push('launch-posts.md: no "## " sections found');
for (const s of sections) if (!/```/.test(s)) errors.push(`launch-posts.md: section "${s.split('\n')[0]}" has no code block`);

console.log(`plan rows: ${rows.length}, captions: ${Object.keys(caps).length}, post sections: ${sections.length}, clips: ${clips.clips.length}`);
if (errors.length) { console.error(errors.map(e => '✗ ' + e).join('\n')); process.exit(1); }
console.log('✓ promo files OK');
