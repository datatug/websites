// The five problem-first solution landings (/en/solutions/<slug>/), their overview and the home page's entry points: content rules on the data
// file, then the built pages. Strategy: the orchestration brief of 2026-11-06, Workstream C.
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOLUTIONS, SOLUTION_CTA, GRAPH_EDGES, NARRATIVE, OVERVIEW, solutionHref, tallies } from '../../src/content/solutions.ts';
import { SOLUTION_PAGES, LINKS } from '../../src/links.ts';
import { FEATURES, statusOf } from '../../../../packages/site-kit/src/features.ts';
import { LOCALES } from '../../locales.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const built = existsSync(join(dist, 'en/solutions/index.html'));
const opts = { skip: built ? false : 'no build (run `astro build` first)' };
const read = (f) => readFileSync(join(dist, f), 'utf8');
const page = (slug) => read(`en/solutions/${slug}/index.html`);
const hrefs = (html) => [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => m[1]);
const main = (html) => html.slice(html.indexOf('<main'), html.indexOf('</main>'));

test('the five solutions, in order, at the slugs of the brief', () => {
  assert.deepEqual(SOLUTION_PAGES, ['safe-data-access', 'incident-investigation', 'data-understanding', 'data-exploration', 'data-monitoring']);
  assert.equal(LINKS.solutions, '/en/solutions/');
  for (const slug of SOLUTION_PAGES) assert.equal(solutionHref(slug), `/en/solutions/${slug}/`);
});

test('every page has its own title and description, a persona, a pain, a before and an after', () => {
  const titles = new Set([OVERVIEW.title]);
  const descriptions = new Set([OVERVIEW.description]);
  for (const s of SOLUTIONS) {
    assert.ok(!titles.has(s.title), `${s.slug}: title is not unique`);
    titles.add(s.title);
    assert.ok(!descriptions.has(s.description), `${s.slug}: description is not unique`);
    descriptions.add(s.description);
    assert.ok(s.description.length >= 140 && s.description.length <= 160, `${s.slug}: description is ${s.description.length} characters`);
    assert.ok(s.persona.who && s.persona.moment, s.slug);
    assert.ok(s.pain.length >= 1, s.slug);
    assert.ok(s.before.length >= 3 && s.after.length >= 3, s.slug);
    assert.ok(s.flow.nodes.length >= 4, s.slug);
    assert.match(s.flow.caption, /illustration/i, `${s.slug}: the illustration says it is one`);
  }
});

test('2 or 3 intersections each, to other solutions, explained; the brief\'s named intersections are all there', () => {
  for (const s of SOLUTIONS) {
    assert.ok(s.intersections.length >= 2 && s.intersections.length <= 3, s.slug);
    for (const i of s.intersections) {
      assert.notEqual(i.slug, s.slug);
      assert.ok(SOLUTION_PAGES.includes(i.slug), i.slug);
      assert.ok(i.why.length > 40, `${s.slug} → ${i.slug}: say why`);
    }
  }
  const has = (from, to, re) => assert.match(SOLUTIONS.find((s) => s.slug === from).intersections.find((i) => i.slug === to)?.why ?? '', re, `${from} → ${to}`);
  has('data-understanding', 'data-exploration', /suggested joins/);
  has('data-understanding', 'incident-investigation', /related records/i);
  has('data-exploration', 'data-monitoring', /Check/);
  has('incident-investigation', 'data-monitoring', /monitoring rule/);
  has('safe-data-access', 'incident-investigation', /Perimeter/);
});

test('truthfulness: every capability a step needs is in the kit\'s registry, or is Watch (planned, not in the registry yet)', () => {
  for (const s of SOLUTIONS) for (const step of s.after) {
    if (!step.needs) continue;
    if ('feature' in step.needs) assert.ok(step.needs.feature in FEATURES, `${s.slug}: ${step.needs.feature} is not in the registry`);
    else {
      assert.equal(step.needs.name, 'Watch', `${s.slug}: ${step.needs.name} must come from the registry`);
      assert.equal(step.needs.status, 'planned');
    }
  }
  // Perimeter is not shown as released while the registry says otherwise
  const safe = SOLUTIONS.find((s) => s.slug === 'safe-data-access');
  assert.ok(safe.after.some((step) => step.needs && 'feature' in step.needs && step.needs.feature === 'perimeter'));
});

test('the graph and the narrative name only solutions that exist; the narrative follows the brief\'s order', () => {
  for (const e of GRAPH_EDGES) assert.ok(SOLUTION_PAGES.includes(e.from) && SOLUTION_PAGES.includes(e.to) && e.label && e.short, JSON.stringify(e));
  assert.equal(new Set(GRAPH_EDGES.flatMap((e) => [e.from, e.to])).size, 5, 'every solution is a node with an edge');
  assert.deepEqual(NARRATIVE.map((n) => n.solution), ['incident-investigation', 'safe-data-access', 'data-understanding', 'data-exploration', 'incident-investigation', 'data-monitoring']);
  assert.match(NARRATIVE[0].text, /11045/);
});

// Founder 2026-11-06, "make it less dramatic": the story is an ordinary support request (the order exists; its payment and shipment do not line
// up), so the narrative, the cards, the alt texts and the meta use no alarm words.
test('calm wording: no "missing", "lost", "never shipped" or "alarm" in the solutions copy; the story opens with a customer asking', () => {
  const alarm = /\bmissing\b|\blost\b|never shipped|alarm|reported missing/i;
  const copy = [...NARRATIVE.flatMap((n) => [n.title, n.text]), ...SOLUTIONS.flatMap((s) => [s.job, s.pitch, s.alt, s.problemAlt, s.title, s.description, s.lede, s.persona.moment])];
  for (const line of copy) assert.doesNotMatch(line, alarm, line);
  assert.equal(NARRATIVE[0].title, 'A customer asks where order 11045 is');
});

// "Tallies, not time claims" (founder 2026-11-06): every before/after step says who does it and in which tool, the tallies shown are counted
// from that metadata, and no step (nor its who line) states a duration or a speed-up: measuring those is Hypothesis B's job.
const DURATION = /\b\d+\s*(?:seconds?|minutes?|mins?|hours?|hrs?|days?|weeks?)\b|\b(?:minutes?|hours?)\b|\bfaster\b|\bquicker\b|speed[- ]?up|in no time|instantly/i;
test('before/after: every step has who, icon and tool; no duration or speed-up claims in the steps', async () => {
  const { PERSONAS } = await import('../../src/content/personas.ts');
  const sets = [...SOLUTIONS.map((s) => [s.slug, s.before, s.after]), ...PERSONAS.map((p) => [`for/${p.slug}`, p.task.before, p.task.after])];
  for (const [where, before, after] of sets) {
    for (const step of [...before, ...after]) {
      assert.ok(step.who && step.icon && step.tool, `${where}: "${step.text}" has who, icon and tool`);
      assert.doesNotMatch(`${step.text} ${step.who}`, DURATION, `${where}: "${step.text}"`);
    }
  }
  // the guard itself catches what it must
  for (const bad of ['Answer in 5 minutes', 'two hours faster', 'a speed-up for support']) assert.match(bad, DURATION);
});

test('built: each before/after shows the tallies counted from its steps', opts, async () => {
  const { PERSONAS } = await import('../../src/content/personas.ts');
  const check = (html, before, after, where) => {
    for (const [side, steps] of [['before', before], ['after', after]]) {
      const part = html.slice(html.indexOf(`data-side="${side}"`));
      for (const item of tallies(steps).items) assert.ok(part.includes(`data-tally="${item.key}" data-n="${item.n}">${item.text}</span>`), `${where} ${side}: ${item.text}`);
    }
  };
  for (const s of SOLUTIONS) check(page(s.slug), s.before, s.after, s.slug);
  for (const p of PERSONAS) check(read(`en/for/${p.slug}/index.html`), p.task.before, p.task.after, p.slug);
});

test('built: each solution page has one h1, its own title, description and canonical, one primary action (the demo), and its links resolve', opts, () => {
  for (const s of SOLUTIONS) {
    const html = page(s.slug);
    assert.match(html, new RegExp(`<title>${s.title} — DataTug</title>`), s.slug);
    assert.ok(html.includes(`<meta name="description" content="${s.description.replace(/’/g, '’')}"`), `${s.slug}: description`);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://datatug\\.app/en/solutions/${s.slug}/"`), s.slug);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, s.slug);
    // one primary action, the same everywhere (the hero's and the closing section's button are the same link)
    const primaries = [...main(html).matchAll(/class="features-button features-button--primary" href="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(primaries.length >= 1 && primaries.every((h) => h === SOLUTION_CTA.href), `${s.slug}: ${primaries}`);
    assert.equal(SOLUTION_CTA.href, LINKS.demoProjectStart);
    // the intersections are links to the other solutions
    for (const i of s.intersections) assert.ok(hrefs(main(html)).includes(solutionHref(i.slug)), `${s.slug} → ${i.slug}`);
    // a status pill for each step that needs a capability
    // (counted in the before/after: the page's signature section carries pills of its own)
    const ba = html.slice(html.indexOf('<section class="ba"'), html.indexOf('</section>', html.indexOf('<section class="ba"')));
    assert.equal((ba.match(/class="solution-needs"/g) ?? []).length, s.after.filter((step) => step.needs).length, s.slug);
    // the built page shows the fallback or the live-demo status, whichever build this is (no build-mode marker on datatug.app)
    for (const step of s.after) if (step.needs && 'feature' in step.needs) assert.match(main(html), new RegExp(`data-status="(?:${statusOf(step.needs.feature, false)}|${statusOf(step.needs.feature, true)})" data-feature="${step.needs.feature}"`), `${s.slug}: ${step.needs.feature}`);
    // every link to this site's own pages is a page this site builds
    for (const href of hrefs(html)) {
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      const path = href.replace(/#.*$/, '');
      const target = path === '/' ? 'index.html' : `${path.slice(1)}index.html`;
      assert.ok(existsSync(join(dist, target)), `${s.slug}: ${href} is not a built page`);
    }
    // the breadcrumb's structured data names the overview
    assert.match(html, /"name":"Solutions","item":"https:\/\/datatug\.app\/en\/solutions\/"/, s.slug);
    assert.ok(html.includes(`"name":"${s.name}","item":"https://datatug.app/en/solutions/${s.slug}/"`), `${s.slug}: the breadcrumb's last name is the solution's name`);
  }
});

test('built: the overview has the graph (five nodes, labelled edges, a text alternative), the illustrative narrative, and links to all five', opts, () => {
  const html = read('en/solutions/index.html');
  assert.match(html, new RegExp(`<title>${OVERVIEW.title} — DataTug</title>`));
  assert.match(html, /<link rel="canonical" href="https:\/\/datatug\.app\/en\/solutions\/"/);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  // the drawing is aria-hidden: the list of edges after it is the text alternative
  assert.match(html, /<svg class="solution-graph__svg"[^>]*aria-hidden="true"/);
  assert.equal((html.match(/<li>[^]*?<\/li>/g) ?? []).filter((li) => li.includes('leads to')).length, GRAPH_EDGES.length);
  const svg = html.slice(html.indexOf('<svg class="solution-graph__svg"'), html.indexOf('</svg>', html.indexOf('<svg class="solution-graph__svg"')));
  // the drawing holds the six wakes and nothing focusable; the five nodes are links outside it (SolutionGraph.astro)
  assert.equal((svg.match(/class="sg-edge\b/g) ?? []).length, GRAPH_EDGES.length);
  assert.doesNotMatch(svg, /<a\b/);
  const nodes = html.slice(html.indexOf('<ul class="sg-nodes"'), html.indexOf('</ul>', html.indexOf('<ul class="sg-nodes"')));
  assert.deepEqual(hrefs(nodes), SOLUTION_PAGES.map(solutionHref));
  for (const e of GRAPH_EDGES) assert.ok(svg.includes(`>${e.short.replace(/’/g, '’')}</text>`), e.short);
  assert.match(html, /Illustrative vision · not a live demo/);
  for (const slug of SOLUTION_PAGES) assert.ok(hrefs(main(html)).includes(solutionHref(slug)), slug);
});

test('built: the English home page has the five entry points, after the hero; the other languages do not, and every footer links the overview', opts, () => {
  for (const f of ['index.html', 'en/index.html']) {
    const html = read(f);
    const section = html.slice(html.indexOf('<section class="home-solutions"'), html.indexOf('</section>', html.indexOf('<section class="home-solutions"')));
    assert.ok(section.length > 0, f);
    assert.deepEqual(hrefs(section), [...SOLUTION_PAGES.map(solutionHref), '/en/solutions/'], f);
    assert.ok(html.indexOf('class="home-hero"') < html.indexOf('class="home-solutions"'), `${f}: after the hero`);
  }
  for (const l of LOCALES.filter((l) => l !== 'en')) {
    const html = read(`${l}/index.html`);
    assert.doesNotMatch(html, /class="home-solutions"/, l);
    assert.match(html, /<footer class="site-footer">[\s\S]*href="\/en\/solutions\/" hreflang="en"/, `${l}: the footer's link, marked English`);
  }
});

// The reviewer's guard (review of 2450fe6): a claim about an unshipped part must say so in the same sentence-bearing string.
test('truthfulness guard: copy naming MeaningGraph, Watch, masking, approvals or audit also says planned / in development / meant / designed / building / today', () => {
  const risky = /MeaningGraph|Watch|mask|approv|audit/i;
  const hedged = /planned|in development|meant|designed|building|today/i;
  const strings = [
    ...SOLUTIONS.flatMap((s) => [[`${s.slug} description`, s.description], [`${s.slug} lede`, s.lede], ...s.intersections.map((i) => [`${s.slug} → ${i.slug}`, i.why])]),
    ...NARRATIVE.map((n) => [`narrative: ${n.title}`, n.text]),
  ];
  for (const [where, text] of strings) if (risky.test(text)) assert.match(text, hedged, `${where}: "${text}"`);
});
