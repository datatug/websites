/**
 * Challenge content contract: the honest Learn hub, the Incident Replay landing, and the exact
 * bare-route boundary that puts them on datatug.app.
 *
 * The website and the app share the datatug.app host: this Worker answers the paths it registers
 * and the app answers everything else with status 200. A wrong entry here is therefore invisible
 * until it is live, and a page that claims an unreleased capability cannot be caught by a broken
 * link either. These checks pin the copy and the boundary instead:
 *
 *   content   four groups, honest availability, difficulty and estimated time; four published
 *             lessons; one pinned graded exercise; no invented group route;
 *   landing    released versus planned is explicit, and no Play/subscribe/team control exists;
 *   routing   ONE exact bare alias, the same narrow policy as /demo, with no wildcard and no
 *             zone-rule change; every published link uses the query-safe canonical /en/ address.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  AVAILABILITY_LABEL,
  GROUPS,
  HUB_INTRO,
  RELEASED_EXERCISE,
  REPLAY_INTEREST,
  REPLAY_LANDING,
} from '../../src/content/learn/challenge-hub.ts';
import { CHALLENGE_LANDING_PAGES, FEATURE_PAGES, LINKS } from '../../src/links.ts';
import { features } from '../../src/content/features.ts';
import { PAGES as ZONE_PAGES } from '../../scripts/zone-config.mjs';

const read = (p) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), 'utf8');
const exists = (p) => existsSync(fileURLToPath(new URL(p, import.meta.url)));
const source = (p) => read(`../../src/${p}`);
const literal = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const COUNT_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five'];
/** The one string LearnLayout emits as both the visible lede and the meta description. */
const hubDescription = () => source('pages/en/learn/index.astro').match(/<LearnLayout[^>]*description="([^"]+)"/)?.[1];

const LESSONS = ['group-by-and-having', 'where-vs-having', 'joins-vs-subqueries', 'window-functions'];

test('the hub has exactly the four honest groups, in order, with a status each', () => {
  assert.deepEqual(GROUPS.map((g) => g.id), ['sql-data', 'ai-data', 'incident-stories', 'team-challenges']);
  assert.deepEqual(GROUPS.map((g) => g.title), ['SQL & Data Skills', 'AI & Data', 'Incident Stories', 'Team Challenges']);
  assert.deepEqual(GROUPS.map((g) => g.availability), ['available', 'available', 'planned', 'planned']);
  // text, not colour alone: every status has printable words
  assert.equal(AVAILABILITY_LABEL.available, 'Available now');
  assert.equal(AVAILABILITY_LABEL.planned, 'Planned — not released');
  for (const group of GROUPS) {
    assert.ok(group.summary.trim(), group.id);
    assert.ok(AVAILABILITY_LABEL[group.availability], group.id);
  }
  // the stale sentence this hub replaces must be gone from the hub copy
  assert.doesNotMatch(HUB_INTRO, /challenge platform is not available/i);
});

test('the SQL & Data Skills group publishes the four existing lessons with difficulty and an estimated time', () => {
  const sql = GROUPS.find((g) => g.id === 'sql-data');
  assert.equal(sql.href, '/en/learn/sql/');
  assert.deepEqual(sql.lessons.map((l) => l.slug), LESSONS);
  for (const lesson of sql.lessons) {
    assert.ok(lesson.title.trim(), lesson.slug);
    assert.ok(lesson.summary.trim(), lesson.slug);
    assert.ok(lesson.difficulty.trim(), lesson.slug);
    // an estimate, never a measured page time
    assert.match(lesson.estimatedTime, /^Estimated \d+ minutes$/, lesson.slug);
    assert.equal(lesson.href, `/en/learn/sql/${lesson.slug}/`);
    assert.ok(exists(`../../src/pages/en/learn/sql/${lesson.slug}.astro`), `${lesson.slug}: the page this hub links is built`);
  }
  // and nothing else is claimed as a published SQL lesson
  assert.equal(sql.lessons.length, LESSONS.length);
});

test('AI & Data publishes the MCP explainer and the read-only role lesson, and planned groups have no invented route', () => {
  const ai = GROUPS.find((g) => g.id === 'ai-data');
  assert.equal(ai.availability, 'available');
  assert.deepEqual(ai.lessons.map((lesson) => lesson.slug), ['what-is-an-mcp-server', 'read-only-database-access-for-ai-agents']);
  assert.equal(ai.lessons[0].href, '/en/learn/ai/what-is-an-mcp-server/');
  assert.equal(ai.lessons[1].href, '/en/learn/ai/read-only-database-access-for-ai-agents/');
  assert.equal(ai.lessons[1].href, LINKS.readOnlyAgentAccess);
  assert.match(ai.lessons[1].estimatedTime, /^Estimated \d+ minutes$/);
  assert.ok(exists('../../src/pages/en/learn/ai/read-only-database-access-for-ai-agents.astro'));
  assert.match(ai.plannedNote, /not published yet/);
  assert.doesNotMatch(ai.plannedNote, /No lesson is published/);
  // the only planned group with a page links to the page this site already builds for its editorial direction
  assert.equal(ai.href, '/en/learn/ai/');
  assert.ok(exists('../../src/pages/en/learn/ai/index.astro'));
  for (const id of ['incident-stories', 'team-challenges']) {
    const group = GROUPS.find((g) => g.id === id);
    assert.equal(group.href, undefined, `${id}: a planned group must not have an invented route`);
    assert.equal(group.lessons.length, 0, id);
    assert.ok(group.plannedNote.trim(), id);
  }
  // the Replay landing is a released page that describes planned work, not a group route
  const stories = GROUPS.find((g) => g.id === 'incident-stories');
  assert.deepEqual(stories.related, { label: 'Read the Incident Replay landing', href: LINKS.incidentReplay });
  assert.equal(REPLAY_LANDING.href, '/en/features/incident-replay/');
});

test('the released exercise is the one exact pinned graded challenge, never a mutable latest link', () => {
  const url = new URL(RELEASED_EXERCISE.href);
  assert.equal(url.origin, 'https://datatug.app');
  assert.equal(url.pathname, '/project/github.com/datatug/datatug-demo-project/demo-project-1/-/challenge/delete-duplicates/v/1');
  assert.deepEqual([...url.searchParams], [['commit', '2367ff86532b01bb2309a5b5b6e79713446e4862']]);
  assert.equal(url.hash, '');
  assert.doesNotMatch(RELEASED_EXERCISE.href, /latest|\/qa\//i);
  assert.equal(RELEASED_EXERCISE.href, LINKS.challengeDeleteDuplicates);
  assert.match(RELEASED_EXERCISE.difficulty, /Beginner to intermediate/);
  assert.match(RELEASED_EXERCISE.estimatedTime, /^Estimated \d+ minutes$/);
  assert.match(RELEASED_EXERCISE.pin, /2367ff8/);
  assert.match(RELEASED_EXERCISE.pin, /nine fixtures/);
  assert.match(RELEASED_EXERCISE.pin, /3\.54\.1/);
});

test('the hub page renders the data, not hand-written status claims or a fake platform', () => {
  const hub = source('pages/en/learn/index.astro');
  assert.match(hub, /import LearnLayout from '\.\.\/\.\.\/\.\.\/layouts\/LearnLayout\.astro';/);
  assert.match(hub, /from '\.\.\/\.\.\/\.\.\/content\/learn\/challenge-hub\.ts'/);
  assert.match(hub, /<StatusPill status=\{group\.availability\}/);
  assert.doesNotMatch(hub, /challenge platform is not available/i);
  // no invented group route: the planned groups are never wrapped in an anchor
  assert.doesNotMatch(hub, /href="\/en\/learn\/incident-stories/);
  assert.doesNotMatch(hub, /href="\/en\/learn\/team-challenges/);
  // the released exercise is a real, single call to action
  assert.match(hub, /href=\{RELEASED_EXERCISE\.href\}/);
  assert.equal((hub.match(/data-released-exercise/g) ?? []).length, 1);
  // no control that would imply a platform exists
  assert.doesNotMatch(hub, /<form|<input|<button/i);
});

test('the visible lede and meta description describe the four groups the page actually shows', () => {
  const description = hubDescription();
  assert.ok(description, 'the hub passes a description to LearnLayout');
  assert.match(description, new RegExp(`\\b${COUNT_WORDS[GROUPS.length]}\\b learning groups`, 'i'));
  // the page it describes is one SQL group plus three non-SQL groups, so it must not say "SQL groups"
  assert.doesNotMatch(description, /\bSQL (?:learning )?groups\b/i);
  assert.ok(GROUPS.filter((group) => /SQL/i.test(group.title)).length < GROUPS.length);
});

const DIST_LEARN = '../../dist/en/learn/index.html';

test('the built hub emits that exact copy as the visible lede and the meta description', { skip: exists(DIST_LEARN) ? false : 'dist/ not built (run `pnpm build`)' }, () => {
  const description = hubDescription();
  assert.ok(description, 'the hub passes a description to LearnLayout');
  // LearnLayout emits this one string twice: as the visible lede and as the meta description
  const built = read(DIST_LEARN);
  assert.equal((built.match(new RegExp(`<p class="learn-lede">${literal(description)}</p>`, 'g')) ?? []).length, 1);
  assert.equal((built.match(new RegExp(`<meta name="description" content="${literal(description)}">`, 'g')) ?? []).length, 1);
  // and no visitor sees the rejected "four SQL groups" claim any more
  assert.doesNotMatch(built, /Four SQL groups/i);
});

test('the Incident Replay landing is a dedicated page that explains the problem, the plan and the boundary', () => {
  assert.ok(exists('../../src/pages/en/features/incident-replay.astro'), 'the landing is built');
  assert.ok(CHALLENGE_LANDING_PAGES.includes('incident-replay'));
  assert.ok(!FEATURE_PAGES.includes('incident-replay'), 'a planned capability must not join the shipped-feature registry');
  assert.ok(!features.some((feature) => feature.slug === 'incident-replay'));
  const landing = source('pages/en/features/incident-replay.astro');
  // reuses the inner layout and the shared status presentation, adds no second page system
  assert.match(landing, /import InnerLayout from '\.\.\/\.\.\/\.\.\/layouts\/InnerLayout\.astro';/);
  assert.match(landing, /import StatusPill from '@datatug\/site-kit\/components\/StatusPill\.astro';/);
  assert.match(landing, /import '\.\.\/\.\.\/\.\.\/styles\/features\.css';/);
  assert.match(landing, /<h1>Your last incident could train your next expert\.<\/h1>/);
  // the four required subjects of REQ:landing
  for (const copy of [/static postmortem/i, /guided replay|guided, versioned/i, /Private team learning|private team/i, /Synthetic training data|data boundary/i]) assert.match(landing, copy);
  // planned capabilities are labelled planned, and the one released exercise is available
  assert.match(landing, /<StatusPill status="planned" locale="en"/);
  assert.match(landing, /<StatusPill status="available" locale="en"/);
  assert.match(landing, /private authoring|Private authoring/i);
  // no unshipped capability is presented as live: no Play button, no subscription form, no team control
  assert.doesNotMatch(landing, /<form|<input|<button/i);
  assert.doesNotMatch(landing, /Try (?:the )?Phantom Orders/i);
  assert.doesNotMatch(landing, /<a[^>]+href="[^"]*subscri/i);
  assert.doesNotMatch(landing, /href="[^"]*(?:invite|roster|share)/i);
  // the interest action is the existing contact address, explicitly visitor-initiated
  assert.equal(REPLAY_INTEREST.email, 'support@sneat.co');
  assert.equal(REPLAY_INTEREST.href, 'mailto:support@sneat.co?subject=Incident%20Replay%20interest');
  assert.match(landing, /href=\{REPLAY_INTEREST\.href\}/);
  assert.match(landing, /does not add you to a mailing list/);
  // the one released CTA is the pinned exercise, and it is not described as a Replay story
  assert.equal((landing.match(/data-released-exercise/g) ?? []).length, 1);
  assert.match(landing, /href=\{RELEASED_EXERCISE\.href\}/);
  assert.match(landing, /not an Incident Replay story/);
});

test('every newly published link uses the canonical /en/ address', () => {
  // the alias exists as a redirect source only; nothing links to it
  for (const text of [source('pages/en/learn/index.astro'), source('pages/en/features/incident-replay.astro'), read('../../src/links.ts')]) {
    assert.doesNotMatch(text, /href="\/features\/incident-replay"/, 'a published link must use the canonical /en/ address');
  }
  assert.equal(LINKS.incidentReplay, '/en/features/incident-replay/');
  assert.match(LINKS.incidentReplay, /^\/en\//);
});

/** wrangler.jsonc: JSON with whole-line comments (the same reader tests/unit/deploy.test.mjs uses). */
const wrangler = JSON.parse(read('../../wrangler.jsonc').split('\n').filter((l) => !l.trim().startsWith('//')).join('\n'));

test('the bare alias is ONE exact route, with no /features/* wildcard and no /features/ routes that belong to the app', () => {
  const patterns = wrangler.routes.map((r) => r.pattern);
  assert.equal(patterns.filter((p) => p === 'datatug.app/features/incident-replay').length, 1);
  assert.equal(patterns.filter((p) => p.startsWith('datatug.app/features/')).length, 1, 'only the exact alias may be registered');
  assert.ok(!patterns.includes('datatug.app/features/*'));
  assert.ok(!patterns.includes('datatug.app/*'));
  for (const p of patterns) assert.doesNotMatch(p, /\?/, `${p}: a Cloudflare route may not contain a query string`);
  // the /demo exception and every other exception are preserved
  for (const preserved of ['datatug.app/demo', 'datatug.app/en/*', 'datatug.app/ru/*', 'datatug.app/static/*', 'datatug.app/install/*', 'datatug.app/get-cli', 'datatug.app/get-cli.ps1', 'datatug.app/run-cli', 'datatug.app/run-cli.ps1', 'datatug.app/robots.txt', 'datatug.app/llms.txt', 'datatug.app/favicon.ico', 'datatug.app/favicon.svg', 'datatug.app/sitemap*', 'datatug.app/']) {
    assert.ok(patterns.includes(preserved), preserved);
  }
});

test('the generated redirect is temporary, exact and query-free, and /demo is unchanged', () => {
  const config = read('../../astro.config.mjs');
  assert.match(config, /const DEMO_REDIRECT = \{ from: '\/demo', to: '\/en\/demo\/', status: 302 \};/);
  assert.match(config, /const INCIDENT_REPLAY_REDIRECT = \{ from: '\/features\/incident-replay', to: '\/en\/features\/incident-replay\/', status: 302 \};/);
  // one writer, both entries: the built file is pinned by tests/unit/dist.test.mjs
  assert.match(config, /\[DEMO_REDIRECT, INCIDENT_REPLAY_REDIRECT, PAIN_POINTS_REDIRECT, \.\.\.INSTALL_REDIRECTS\]\.map/);
  // no trailing-slash or wildcard variant is created here
  assert.doesNotMatch(config, /from: '\/features\/incident-replay\/'/);
  assert.doesNotMatch(config, /from: '\/features\/\*'/);
});

test('no zone rule is added: the alias is a Worker route, not a zone setting', () => {
  // the zone rule group that rewrites bare names keeps its four pages
  assert.deepEqual(ZONE_PAGES, ['terms', 'privacy', 'compare', 'pricing']);
  for (const file of ['../../scripts/zone-config.mjs', '../../scripts/zone-rules.mjs']) {
    assert.doesNotMatch(read(file), /incident-replay/, `${file}: no zone rule for the landing`);
  }
});
