/**
 * The two build modes (PUBLIC_DEMO_LIVE) must each be self-consistent: one switch
 * drives the registry statuses, the copy and the links. These tests fail when
 * the registry and the dictionaries tell different stories in either mode.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { en } from '../../src/i18n/locales/en.ts';
import { ru } from '../../src/i18n/locales/ru.ts';
import { en as kitEn, ru as kitRu } from '@datatug/site-kit/strings';
import { DEMO_FEATURE_IDS, FEATURE_IDS, statusOf } from '@datatug/site-kit/features';

/** Wording that says "this is not available yet" in either language. */
const NOT_YET = /development|prototype|soon|planned|разработк|прототип|скоро|в планах/i;
/** Wording that says "this works" without qualification. */
const WORKS = /no account|no sign-up|no install|Opens the live demo|не нужны|без регистрации|без аккаунта|Аккаунт не нужен|Открывает живое демо/i;

const DICTS = [
  ['en', en, kitEn],
  ['ru', ru, kitRu],
];

/** Every sentence a visitor reads about the demo, per mode. */
const demoCopy = (d, kit, mode) => {
  const k = mode === 'live' ? 'live' : 'preview';
  return {
    'start.lede': d.start[k].lede,
    'start.ask': d.start[k].ask.text,
    'ask.cta': kit.ask[k].cta,
    'ask.note': kit.ask[k].note,
    'ask.bar': kit.ask[k].bar,
    'hero.lede': d.hero.lede[k],
    'meta.description': d.meta.description[k],
    'meta.siteDescription': d.meta.siteDescription[k],
    'trace.title': d.trace.target.title[k],
    'trace.badge': d.trace.target.badge[k],
    'result.embedNote': d.result.embedNote[k],
  };
};

test('live mode: the demo and what it delivers are Available, and no demo sentence says "in development", "prototype" or "soon"', () => {
  for (const id of DEMO_FEATURE_IDS) assert.equal(statusOf(id, true), 'available', id);
  for (const [loc, d, kit] of DICTS) {
    const copy = demoCopy(d, kit, 'live');
    for (const key of ['start.lede', 'start.ask', 'ask.cta', 'ask.note', 'ask.bar', 'hero.lede', 'meta.description', 'trace.title', 'trace.badge', 'result.embedNote']) {
      assert.doesNotMatch(copy[key], /development|prototype|soon|разработк|прототип|скоро/i, `${loc} live ${key}: ${copy[key]}`);
    }
    // the live Start text claims no sign-in and no follow-up: only what the launch confirmation covers
    assert.doesNotMatch(copy['start.lede'] + copy['start.ask'], /sign in|sign-in|follow-up|войдите|вход|уточняющ/i, `${loc}: sign-in / follow-up are not confirmed at launch`);
  }
});

test('fallback mode: the demo is "in development" in the registry and in every sentence about it', () => {
  for (const id of DEMO_FEATURE_IDS) assert.equal(statusOf(id, false), 'in-development', id);
  for (const [loc, d, kit] of DICTS) {
    const copy = demoCopy(d, kit, 'fallback');
    for (const key of ['start.lede', 'start.ask', 'ask.note', 'ask.bar']) assert.match(copy[key], NOT_YET, `${loc} fallback ${key} must say the demo is not live: ${copy[key]}`);
    // the fallback never offers what only the live demo does, without the qualifier
    assert.doesNotMatch(copy['ask.cta'], /^Ask DataTug$|^Спросить DataTug$/);
    assert.match(copy['trace.badge'], /Prototype|Прототип/);
    assert.match(copy['hero.lede'], /CLI/);
  }
});

test('the two modes never share a demo sentence (a fallback cannot reuse the live claim, nor the reverse)', () => {
  for (const [loc, d, kit] of DICTS) {
    const live = demoCopy(d, kit, 'live');
    const fb = demoCopy(d, kit, 'fallback');
    for (const key of Object.keys(live)) assert.notEqual(live[key], fb[key], `${loc} ${key}: identical in both modes`);
  }
});

test('a sentence that claims the demo works is only reachable where the registry says it is available, and vice versa', () => {
  for (const mode of ['live', 'fallback']) {
    const demoStatus = statusOf('anonymous-web-demo', mode === 'live');
    for (const [loc, d, kit] of DICTS) {
      const copy = demoCopy(d, kit, mode);
      // a sentence that is qualified ("Soon: ...", "in development") is not a claim that the demo works
      const claims = Object.entries(copy).filter(([, t]) => WORKS.test(t) && !NOT_YET.test(t));
      if (claims.length) assert.equal(demoStatus, 'available', `${loc} ${mode}: ${claims[0][0]} says the demo works ("${claims[0][1]}"), the registry says ${demoStatus}`);
      if (demoStatus === 'available') assert.ok(claims.length, `${loc} ${mode}: the demo is available, so some sentence must say so`);
    }
  }
});

test('what stays ahead in both modes is never described as working in the live copy', () => {
  for (const [loc, d] of DICTS.map(([l, x]) => [l, x])) {
    // "keep it", clone the demo project, MeaningGraph, memory: still planned, whatever the demo does
    for (const id of ['clone-demo', 'meaninggraph-integration', 'meaning-learning-loop']) for (const live of [true, false]) assert.notEqual(statusOf(id, live), 'available', id);
    assert.match(d.start.journey.keep.text, /planned|в планах/i, `${loc}: the keep step says it is planned`);
    assert.match(d.fit.notDemo.live, /planned|в планах/i);
  }
});

test('every feature is in exactly one status in each mode', () => {
  for (const live of [true, false]) for (const id of FEATURE_IDS) assert.ok(statusOf(id, live));
});
