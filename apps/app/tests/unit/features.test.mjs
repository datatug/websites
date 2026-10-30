import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { features, featureStages } from '../../src/content/features.ts';
import { featureScreenshots } from '../../src/content/feature-screenshots.ts';
import { LINKS } from '../../src/links.ts';
import { FEATURES, statusOf } from '../../../../packages/site-kit/src/features.ts';

test('every feature offers a concrete question, steps, outcome, and a relevant starting point', () => {
  for (const feature of features) {
    const example = feature.example;
    assert.ok(example.question.endsWith('?'), feature.slug);
    assert.ok(example.steps.length >= 3, feature.slug);
    assert.ok(example.steps.every((step) => step.trim()), feature.slug);
    assert.ok(example.result.trim(), feature.slug);
    assert.ok(example.action.label.trim(), feature.slug);
    const destination = new URL(LINKS[example.action.destination], 'https://datatug.app');
    assert.equal(destination.origin, 'https://datatug.app');
    if (feature.slug === 'context-bag') {
      assert.equal(example.action.destination, 'features');
      assert.equal(destination.pathname, '/en/features/');
    } else if (feature.slug === 'cross-source-joins') {
      assert.equal(example.action.destination, 'demoProjectStart');
      assert.equal(destination.pathname, '/demo/start');
    } else if (['detective-cases', 'reusable-checks', 'http-queries', 'log-viewer'].includes(feature.slug)) {
      assert.equal(example.action.destination, 'openApp', `${feature.slug}: no public seeded project for this capability`);
    } else {
      assert.ok(destination.pathname.startsWith('/project/github.com/datatug/datatug-demo-project/'), feature.slug);
      assert.ok(!destination.pathname.includes('/sandbox'), feature.slug);
    }
  }
});

test('future workflows present investigation plans and distinguish available building blocks from the full capability', () => {
  for (const slug of ['work-across-sources', 'investigate-production-issues', 'preserve-data-knowledge']) {
    const feature = features.find((item) => item.slug === slug);
    assert.equal(feature.example.label, 'Example investigation plan', slug);
    assert.match(feature.example.result, /Evidence to assemble:/, slug);
  }
  assert.match(features.find((item) => item.slug === 'work-across-sources').example.result, /does not demonstrate a browser cross-source join/);
  assert.match(features.find((item) => item.slug === 'investigate-production-issues').example.result, /trace remains in development/);
  assert.match(features.find((item) => item.slug === 'preserve-data-knowledge').example.result, /not a demonstration of the shared knowledge loop/);
});

test('real screenshot metadata points to shipped JPEG assets with meaningful descriptions and visible scope limits', () => {
  assert.equal(Object.keys(featureScreenshots).length, 4);
  assert.equal(featureScreenshots['investigate-production-issues'], undefined, 'guided trace retains its labelled illustration');
  for (const [slug, screenshot] of Object.entries(featureScreenshots)) {
    const asset = readFileSync(new URL(`../../public${screenshot.src}`, import.meta.url));
    assert.equal(asset.readUInt16BE(0), 0xffd8, `${slug}: JPEG signature`);
    assert.ok(asset.byteLength > 1000, `${slug}: complete capture`);
    assert.ok(screenshot.width > 0 && screenshot.height > 0, slug);
    assert.ok(screenshot.alt.trim(), slug);
    assert.match(screenshot.caption, /^Live demo capture/, slug);
  }
  assert.match(featureScreenshots['work-across-sources'].caption, /not a cross-source query result/);
  assert.match(featureScreenshots['preserve-data-knowledge'].caption, /not an automated shared knowledge loop/);
});

test('Detective and Checks copy covers shipped capabilities without promising an unseeded demo', () => {
  const detective = features.find((item) => item.slug === 'detective-cases');
  const checks = features.find((item) => item.slug === 'reusable-checks');
  assert.match(detective.summary, /reviewed AI proposals, Scenario progress, and Incidentius links/);
  assert.match(detective.summary, /web or terminal UI/);
  assert.match(detective.steps[0].body, /local or cloud project/);
  assert.match(detective.steps[0].body, /configured AI to propose context/);
  assert.match(detective.steps[0].body, /review every proposal before applying it/);
  assert.match(detective.steps[1].body, /records manual query and Check steps/);
  assert.match(detective.steps[1].body, /close a Case with a reason, reopen it/);
  assert.match(detective.steps[2].body, /target-bound handoff for a supported local knowledge target/);
  assert.match(detective.steps[2].body, /does not publish directly into MeaningGraph or ModelSpec/);
  assert.match(detective.example.result, /closing a Case does not resolve a linked Incidentius incident/);
  assert.match(detective.example.label, /Illustrative workflow/);
  assert.match(detective.example.steps.join(' '), /outcomes depend on the project data/);
  assert.match(checks.summary, /local or cloud projects/);
  assert.match(checks.summary, /web or terminal UI/);
  assert.match(checks.steps[0].body, /row-level or whole-result rules/);
  assert.match(checks.steps[1].body, /versioned definition/);
  assert.match(checks.example.result, /Runs are manual/);
  const copy = [detective, checks].flatMap((item) => [item.summary, ...item.steps.map((step) => step.body), ...item.example.steps, item.example.result]).join(' ');
  assert.doesNotMatch(copy, /hosted demo|invoice_id 9|Validate invoice lines|Validate CRM customer|cloud Case can be resumed from either UI|teammates can resume|evidence shared by the browser and terminal/);
  assert.match(detective.note, /not a screenshot/);
  assert.match(checks.note, /not a screenshot/);
  assert.deepEqual(
    [detective.statusFeature, detective.statusTitle, checks.statusFeature, checks.statusTitle],
    ['detective-cases', 'Detective Cases', 'reusable-checks', 'Reusable Checks'],
  );
  for (const feature of [detective, checks]) {
    assert.equal(statusOf(feature.statusFeature, false), 'in-development', `${feature.slug} fallback availability`);
    assert.equal(statusOf(feature.statusFeature, true), 'in-development', `${feature.slug} live availability`);
  }
  assert.equal(checks.related, 'preserve-data-knowledge');
});

test('features follow the order 11045 story: numbered in order, each linking to the next, grouped once by stage', () => {
  const slugs = features.map((feature) => feature.slug);
  assert.deepEqual(slugs, [
    'find-your-data', 'query-workspace', 'cards',
    'follow-related-records', 'work-across-sources', 'cross-source-joins', 'http-queries',
    'public-data', 'dashboards',
    'log-viewer', 'investigate-production-issues', 'incidents', 'detective-cases', 'context-bag',
    'meanings', 'reusable-checks', 'preserve-data-knowledge',
  ]);
  features.forEach((feature, i) => {
    assert.equal(feature.number, String(i + 1).padStart(2, '0'), feature.slug);
    assert.equal(feature.related, slugs[(i + 1) % slugs.length], `${feature.slug}: related is the next feature in the story`);
    assert.match(feature.story.act, /^Act [1-9] · /, feature.slug);
    assert.ok(feature.story.line.trim(), feature.slug);
  });
  const act = (feature) => Number(feature.story.act.match(/^Act (\d)/)[1]);
  for (let i = 1; i < features.length; i++) assert.ok(act(features[i]) >= act(features[i - 1]), `${features[i].slug}: the story never goes back an act`);
  assert.deepEqual(featureStages.flatMap((stage) => stage.slugs), slugs, 'every feature appears once, in order, in the stages');
});

test('every feature reads its availability from the shared registry, with statuses checked against the product code', () => {
  for (const feature of features) assert.ok(feature.statusFeature && FEATURES[feature.statusFeature], `${feature.slug}: registry status`);
  const status = (slug) => statusOf(features.find((item) => item.slug === slug).statusFeature, false);
  for (const slug of ['follow-related-records', 'query-workspace', 'cards', 'dashboards', 'meanings']) assert.equal(status(slug), 'available', slug);
  for (const slug of ['http-queries', 'public-data', 'incidents']) assert.equal(status(slug), 'in-development', slug);
  for (const slug of ['find-your-data', 'log-viewer']) assert.equal(status(slug), 'preview', slug);
  // the /features entries use their own ids, so datatug.ai's wider claims keep theirs
  assert.equal(features.find((item) => item.slug === 'public-data').statusFeature, 'public-data');
  assert.equal(features.find((item) => item.slug === 'incidents').statusFeature, 'project-incidents');
  for (const id of ['ovdb-directory', 'incidentius-integration']) assert.equal(statusOf(id, false), 'planned', id);
  assert.equal(features.find((item) => item.slug === 'follow-related-records').statusFeature, 'related-records', 'a web feature carries a web status, not the CLI one');
  assert.equal(features.find((item) => item.slug === 'preserve-data-knowledge').statusFeature, 'meaning-learning-loop');
  assert.equal(statusOf('meaning-learning-loop', false), 'exploring');
});

test('features that are not available say so in their example result instead of promising a live demo', () => {
  for (const feature of features) {
    if (['in-development', 'planned', 'exploring'].includes(statusOf(feature.statusFeature, false))) assert.notEqual(feature.example.label, 'Worked example', `${feature.slug}: not available, so not a worked example`);
  }
  assert.equal(features.find((item) => item.slug === 'incidents').example.label, 'Sample content');
  for (const slug of ['http-queries', 'log-viewer']) {
    const feature = features.find((item) => item.slug === slug);
    assert.equal(feature.example.label, 'Illustrative workflow', slug);
    assert.match(feature.example.result, /intended workflow, not a live demo/, slug);
  }
  assert.match(features.find((item) => item.slug === 'public-data').example.result, /^Evidence to assemble:.*in development/);
  assert.match(features.find((item) => item.slug === 'cards').example.result, /connection is unavailable/);
  const http = features.find((item) => item.slug === 'http-queries');
  assert.match(http.steps.map((step) => step.body).join(' '), /auth headers are never saved/);
  assert.match(http.summary, /^In development:/);
  assert.doesNotMatch(http.steps.map((step) => step.body).join(' '), /one click re-runs/);
});
