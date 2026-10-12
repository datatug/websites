import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { features } from '../../src/content/features.ts';
import { featureScreenshots } from '../../src/content/feature-screenshots.ts';
import { LINKS } from '../../src/links.ts';

test('every feature offers a concrete question, steps, outcome, and an available public demo starting point', () => {
  for (const feature of features) {
    const example = feature.example;
    assert.ok(example.question.endsWith('?'), feature.slug);
    assert.ok(example.steps.length >= 3, feature.slug);
    assert.ok(example.steps.every((step) => step.trim()), feature.slug);
    assert.ok(example.result.trim(), feature.slug);
    assert.ok(example.action.label.trim(), feature.slug);
    const destination = new URL(LINKS[example.action.destination]);
    assert.equal(destination.origin, 'https://datatug.app');
    assert.ok(destination.pathname.startsWith('/project/github.com/datatug/datatug-demo-project/'), feature.slug);
    assert.ok(!destination.pathname.includes('/sandbox'), feature.slug);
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
