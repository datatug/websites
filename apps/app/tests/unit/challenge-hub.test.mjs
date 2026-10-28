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
  PHANTOM_ORDERS,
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
  // Incident Stories is released now; AI & Data and Team Challenges stay planned.
  assert.deepEqual(GROUPS.map((g) => g.availability), ['available', 'planned', 'available', 'planned']);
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

test('Incident Stories publishes the released Phantom Orders lesson; AI & Data and Team Challenges stay planned', () => {
  const ai = GROUPS.find((g) => g.id === 'ai-data');
  assert.equal(ai.availability, 'planned');
  assert.deepEqual(ai.lessons, []);
  assert.match(ai.plannedNote, /No lesson is published/);
  // the only planned group with a page links to the page this site already builds for its editorial direction
  assert.equal(ai.href, '/en/learn/ai/');
  assert.ok(exists('../../src/pages/en/learn/ai/index.astro'));

  const team = GROUPS.find((g) => g.id === 'team-challenges');
  assert.equal(team.availability, 'planned', 'team learning stays separately planned');
  assert.equal(team.href, undefined, 'a planned group must not have an invented route');
  assert.equal(team.lessons.length, 0);
  assert.match(team.plannedNote, /Not released/);

  // the first published Incident Story is a real lesson with a real external address
  const stories = GROUPS.find((g) => g.id === 'incident-stories');
  assert.equal(stories.availability, 'available');
  assert.equal(stories.href, undefined, 'the story is a lesson, not an invented group route');
  assert.equal(stories.lessons.length, 1);
  const [story] = stories.lessons;
  assert.equal(story.slug, 'phantom-orders');
  assert.match(story.title, /The Phantom Orders/);
  assert.equal(story.href, PHANTOM_ORDERS.href);
  assert.equal(story.href, LINKS.phantomOrders);
  assert.equal(story.difficulty, PHANTOM_ORDERS.difficulty);
  assert.equal(story.estimatedTime, PHANTOM_ORDERS.estimatedTime);
  assert.deepEqual(stories.related, { label: 'Read the Incident Replay landing', href: LINKS.incidentReplay });

  // the landing shares the one delivered status; private authoring and team are not in it
  assert.equal(REPLAY_LANDING.href, '/en/features/incident-replay/');
  assert.equal(REPLAY_LANDING.availability, 'available');
});

test('The Phantom Orders is the exact immutable public story: six chapters, one revision, one pin', () => {
  const url = new URL(PHANTOM_ORDERS.href);
  assert.equal(url.origin, 'https://datatug.app');
  assert.equal(url.pathname, '/stories/phantom-orders/v/1/cases/duplicate-payments');
  assert.equal(url.search, '');
  assert.equal(url.hash, '');
  assert.doesNotMatch(PHANTOM_ORDERS.href, /latest/i);
  assert.equal(PHANTOM_ORDERS.href, LINKS.phantomOrders);

  // the optional direct entry is the SAME revision, case 4 only
  const direct = new URL(PHANTOM_ORDERS.retryEvidenceHref);
  assert.equal(direct.pathname, '/stories/phantom-orders/v/1/cases/retry-evidence');
  assert.equal(PHANTOM_ORDERS.retryEvidenceHref, LINKS.phantomOrdersRetryEvidence);

  // the six declared chapter identities, in the story's order
  assert.deepEqual(PHANTOM_ORDERS.chapters.map((chapter) => chapter.id), [
    'duplicate-payments',
    'payment-impact',
    'failure-window',
    'retry-evidence',
    'root-cause',
    'prevention',
  ]);
  for (const chapter of PHANTOM_ORDERS.chapters) {
    assert.ok(chapter.title.trim(), chapter.id);
    assert.ok(chapter.why.trim(), chapter.id);
  }
  // the public pin names the immutable commit and declaration digest, not a floating revision
  assert.match(PHANTOM_ORDERS.pin, /revision 1/i);
  assert.match(PHANTOM_ORDERS.pin, /37eb65c/);
  assert.match(PHANTOM_ORDERS.pin, /86f29de7/);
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

test('the Incident Replay landing introduces the released story and keeps the boundary explicit', () => {
  assert.ok(exists('../../src/pages/en/features/incident-replay.astro'), 'the landing is built');
  assert.ok(CHALLENGE_LANDING_PAGES.includes('incident-replay'));
  assert.ok(!FEATURE_PAGES.includes('incident-replay'), 'a story landing must not join the platform feature registry');
  assert.ok(!features.some((feature) => feature.slug === 'incident-replay'));
  const landing = source('pages/en/features/incident-replay.astro');
  // reuses the inner layout and the shared status presentation, adds no second page system
  assert.match(landing, /import InnerLayout from '\.\.\/\.\.\/\.\.\/layouts\/InnerLayout\.astro';/);
  assert.match(landing, /import StatusPill from '@datatug\/site-kit\/components\/StatusPill\.astro';/);
  assert.match(landing, /import '\.\.\/\.\.\/\.\.\/styles\/features\.css';/);
  assert.match(landing, /<h1>Practise the investigation, not just the postmortem\.<\/h1>/);

  // the delivered capability, stated precisely: fiction, six chapters, SQL, structured answers, a Check
  for (const copy of [/wholly synthetic/i, /six-chapter/i, /labelled fictional transcript/i, /native SQL/i, /structured evidence/i, /prevention Check/i, /broken/i, /repaired/i, /mutated/i]) assert.match(landing, copy);
  // the six declared chapter titles are rendered from the typed source
  assert.match(landing, /PHANTOM_ORDERS\.chapters\.map/);
  assert.match(landing, /href=\{PHANTOM_ORDERS\.href\}/);
  assert.match(landing, /PHANTOM_ORDERS\.retryEvidenceHref/, 'the optional case 4 direct entry is the same story');

  // Watch and Play are separate presentations, and only an accepted challenge pass counts
  assert.match(landing, /<strong>Play<\/strong>/);
  assert.match(landing, /<strong>Watch<\/strong>/);
  assert.match(landing, /never completes a step/i);
  assert.match(landing, /acceptance-based/i);
  assert.match(landing, /session storage/i);
  assert.match(landing, /partial progress/i);

  // the story is released; private authoring and team learning stay separately planned
  assert.match(landing, /<StatusPill status=\{REPLAY_LANDING\.availability\}/);
  assert.equal((landing.match(/<StatusPill status="planned"/g) ?? []).length, 2);
  assert.match(landing, /Private authoring/);
  assert.match(landing, /Team learning/);
  assert.match(landing, /no authoring control, team signup, invitation, roster, share/i);

  // no form/button/control that would imply a host or a platform exists here
  assert.doesNotMatch(landing, /<form|<input|<button/i);
  assert.doesNotMatch(landing, /<a[^>]+href="[^"]*subscri/i);
  assert.doesNotMatch(landing, /href="[^"]*(?:invite|roster|share)/i);

  // the removed "nothing is playable" copy cannot come back
  for (const removed of [
    /Your last incident could train/i,
    /No Phantom Orders story is playable/i,
    /no Phantom Orders walkthrough is released/i,
    /What a guided replay would add/i,
    /planned way to turn a reviewed incident/i,
    /no Play button/i,
  ]) assert.doesNotMatch(landing, removed);

  // and no claim the delivered scope does not support
  assert.match(landing, /not a customer incident and not a published postmortem/i);
  assert.match(landing, /not a measured or benchmark time/i);
  assert.match(landing, /does not offer a universal AI mentor/i);
  assert.match(landing, /not video playback/i);
  assert.match(landing, /no production monitoring Watch is enrolled/i);
  assert.match(landing, /does not offer[\s\S]*team comparison/i);
  assert.doesNotMatch(landing, /leaderboard|cloud-saved progress is available/i);

  // the interest action is the existing contact address, explicitly visitor-initiated
  assert.equal(REPLAY_INTEREST.email, 'support@sneat.co');
  assert.equal(REPLAY_INTEREST.href, 'mailto:support@sneat.co?subject=Incident%20Replay%20interest');
  assert.match(landing, /href=\{REPLAY_INTEREST\.href\}/);
  assert.match(landing, /does not add you to a mailing list/);

  // the standalone exercise remains one exact, unchanged, separately labelled CTA
  assert.equal((landing.match(/data-released-exercise/g) ?? []).length, 1);
  assert.match(landing, /href=\{RELEASED_EXERCISE\.href\}/);
  assert.match(landing, /not part of The Phantom Orders/);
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
  for (const preserved of ['datatug.app/demo', 'datatug.app/en/*', 'datatug.app/ru/*', 'datatug.app/static/*', 'datatug.app/install/*', 'datatug.app/robots.txt', 'datatug.app/favicon.ico', 'datatug.app/favicon.svg', 'datatug.app/sitemap*', 'datatug.app/']) {
    assert.ok(patterns.includes(preserved), preserved);
  }
});

test('the generated redirect is temporary, exact and query-free, and /demo is unchanged', () => {
  const config = read('../../astro.config.mjs');
  assert.match(config, /const DEMO_REDIRECT = \{ from: '\/demo', to: '\/en\/demo\/', status: 302 \};/);
  assert.match(config, /const INCIDENT_REPLAY_REDIRECT = \{ from: '\/features\/incident-replay', to: '\/en\/features\/incident-replay\/', status: 302 \};/);
  // one writer, both entries: the built file is pinned by tests/unit/dist.test.mjs
  assert.match(config, /\[DEMO_REDIRECT, INCIDENT_REPLAY_REDIRECT, PAIN_POINTS_REDIRECT\]\.map/);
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
