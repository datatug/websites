// The eight persona pages (`/en/for/<slug>/`, src/content/personas.ts) and their index. Founder 2026-11-06: "qa-testers is must have. Let's build
// 8 - all except DBAs." Content checks run on the source; the `built:` checks read dist/ (run `pnpm build` first, as `pnpm test` does).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PERSONAS, PERSONAS_INDEX, personaHref, personasFor } from '../../src/content/personas.ts';
import { SOLUTIONS, solutionHref } from '../../src/content/solutions.ts';
import { PERSONA_PAGES } from '../../src/links.ts';

const dist = new URL('../../dist/', import.meta.url);
const opts = { skip: !existsSync(new URL('en/for/index.html', dist)) && 'no build (run pnpm build)' };
const read = (f) => readFileSync(new URL(f, dist), 'utf8');

test('eight roles, all except DBAs, QA testers included, at the slugs of the brief', () => {
  assert.deepEqual(PERSONA_PAGES, ['developers', 'ai-agent-builders', 'helpdesk', 'sre-on-call', 'security-and-compliance', 'data-analysts', 'qa-testers', 'engineering-managers']);
  for (const p of PERSONAS) {
    assert.ok(p.day.length >= 3 && p.day.length <= 4, `${p.slug}: three or four "your day" pains`);
    assert.ok(p.solutions.primary.length >= 1 && p.solutions.primary.length <= 3, `${p.slug}: one to three primary solutions`);
    for (const s of [...p.solutions.primary, ...p.solutions.secondary]) assert.ok(SOLUTIONS.some((x) => x.slug === s), `${p.slug}: ${s} resolves`);
    assert.equal(new Set([...p.solutions.primary, ...p.solutions.secondary]).size, p.solutions.primary.length + p.solutions.secondary.length, `${p.slug}: a solution is primary or secondary, not both`);
    assert.deepEqual(Object.keys(p.why).sort(), [...p.solutions.primary].sort(), `${p.slug}: one sentence per primary solution`);
    assert.ok((p.title + ' — DataTug').length <= 60, `${p.slug}: title ${p.title.length}`);
    assert.ok(p.description.length >= 140 && p.description.length <= 160, `${p.slug}: description ${p.description.length}`);
    assert.ok(p.alt.length > 30, `${p.slug}: alt`);
    for (const step of p.task.after) assert.ok(step.needs, `${p.slug}: "${step.text}" names its capability, with its status`);
  }
  assert.ok(PERSONAS_INDEX.description.length >= 140 && PERSONAS_INDEX.description.length <= 160);
  assert.equal(PERSONAS.find((p) => p.slug === 'ai-agent-builders').cta.href, 'https://datatug.ai/perimeter/#perimeter-start');
  assert.equal(PERSONAS.find((p) => p.slug === 'engineering-managers').extra.href, '/en/pricing/');
  // the reverse list is derived, primary first, and every solution matters to at least two roles
  for (const s of SOLUTIONS) {
    const who = personasFor(s.slug);
    assert.ok(who.length >= 2, `${s.slug}: ${who.length} roles`);
    const firstSecondary = who.findIndex((w) => !w.primary);
    if (firstSecondary >= 0) assert.ok(who.slice(firstSecondary).every((w) => !w.primary), `${s.slug}: primary roles first`);
    for (const w of who) assert.ok((w.primary ? w.persona.solutions.primary : w.persona.solutions.secondary).includes(s.slug));
  }
});

// The same guard as the solution pages: copy that names an unshipped part says so in the same string.
// Widened after the review of 87e86cb: Perimeter, Checks, cases, scoped access and grants are in development or planned too. The guard reads
// the descriptions, ledes, "why" sentences and the "With DataTug" steps (the "Today" steps describe the visitor's present, not the product).
test('truthfulness guard: persona copy naming an unshipped part (MeaningGraph, Watch, masking, approvals, audit, Perimeter, Checks, cases, scoped access, grants) also says planned / in development / meant / designed / building / today', () => {
  const risky = /MeaningGraph|Watch|mask|approv|audit|Perimeter|Check|case\b|scoped|grant/i;
  const hedged = /planned|in development|meant|designed|building|today/i;
  const strings = PERSONAS.flatMap((p) => [
    [`${p.slug} description`, p.description], [`${p.slug} lede`, p.lede],
    ...p.task.after.map((a) => [`${p.slug} after`, a.text]),
    ...Object.entries(p.why).map(([sol, text]) => [`${p.slug} × ${sol}`, text]),
  ]);
  for (const [where, text] of strings) if (risky.test(text)) assert.match(text, hedged, `${where}: "${text}"`);
});

test('built: each persona page has its title, canonical, breadcrumb (Home › For your role › role), hero picture, CTA and solution cards', opts, () => {
  for (const p of PERSONAS) {
    const html = read(`en/for/${p.slug}/index.html`);
    assert.match(html, new RegExp(`<title>${p.title} — DataTug</title>`), p.slug);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://datatug\\.app${personaHref(p.slug)}"`), p.slug);
    assert.match(html, /"@type":"BreadcrumbList"/, p.slug);
    assert.ok(html.includes('"name":"For your role","item":"https://datatug.app/en/for/"'), `${p.slug}: breadcrumb`);
    assert.ok(html.includes(`/static/illustrations/persona-${p.slug}-1264.webp`), `${p.slug}: hero picture`);
    const primary = p.cta ? p.cta.href : 'https://datatug.app/demo/start';
    assert.ok(html.includes(`class="features-button features-button--primary" href="${primary}"`), `${p.slug}: primary action`);
    for (const s of p.solutions.primary) assert.ok(html.includes(`<li id="${s}"><a href="${solutionHref(s)}" data-funnel="persona-${p.slug}"`), `${p.slug}: card ${s}, anchored`);
    for (const s of p.solutions.secondary) assert.ok(html.includes(`id="${s}" class="role-chip" href="${solutionHref(s)}"`), `${p.slug}: chip ${s}, anchored`);
  }
  const index = read('en/for/index.html');
  for (const p of PERSONAS) assert.ok(index.includes(`href="${personaHref(p.slug)}"`), `index: ${p.slug}`);
});

test('built: the English home has the role row right after the gate; other languages do not; every footer links /en/for/; solution pages list their roles', opts, () => {
  const home = read('en/index.html');
  const gateEnd = home.indexOf('</section>', home.indexOf('<section class="home-solutions"'));
  const row = home.indexOf('<nav class="home-roles"');
  assert.ok(row > gateEnd && home.slice(gateEnd + '</section>'.length, row).trim() === '', 'the row follows the gate');
  for (const p of PERSONAS) assert.ok(home.includes(`href="${personaHref(p.slug)}" data-funnel="roles"`), p.slug);
  assert.doesNotMatch(read('ru/index.html'), /class="home-roles"/);
  for (const f of ['en/index.html', 'ru/index.html', 'en/solutions/index.html']) assert.match(read(f), /<footer class="site-footer">[\s\S]*href="\/en\/for\/"/, f);
  for (const s of SOLUTIONS) {
    const html = read(`en/solutions/${s.slug}/index.html`);
    // the chips are capped at four per row, then "+N roles"
    const who = personasFor(s.slug);
    for (const list of [who.filter((w) => w.primary), who.filter((w) => !w.primary)]) {
      for (const { persona: p } of list.slice(0, 4)) assert.ok(html.includes(`href="${personaHref(p.slug)}#${s.slug}"`), `${s.slug} → ${p.slug}`);
      if (list.length > 4) assert.ok(html.includes(`>+${list.length - 4} roles</a>`), `${s.slug}: +${list.length - 4} roles`);
    }
  }
});
