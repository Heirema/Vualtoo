/* SPDX-License-Identifier: MPL-2.0 — Heirema */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { scoreAutoMode, resolveAutoMode, forgetAutoMode, autoModePageKey } from '../src/auto-mode.js';

test('native Watoo score weights and the 70 threshold are preserved', () => {
  assert.equal(scoreAutoMode({}), 0);
  assert.equal(scoreAutoMode({ nodes: 10000, td: 1000, tables: 10, ctz: 1, tb: 1, overflow: 10, wide: 10, inline: 2000, depth: 19, scanMs: 31 }), 186);
  assert.equal(scoreAutoMode({ ctz: 1, tb: 1, tables: 7 }), 66);
  assert.equal(scoreAutoMode({ ctz: 1, tb: 1, tables: 7, overflow: 1 }), 70);
  assert.equal(scoreAutoMode({ scanMs: 30, depth: 18 }), 0);
});

const fake = () => {
  const values = new Map();
  const win = { location: { host: 'example.org', pathname: '/article' }, performance: { now: () => 0 }, localStorage: {
    getItem: key => values.get(key) || null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key)
  } };
  return { values, doc: { defaultView: win, body: { getElementsByTagName: () => [] } } };
};
test('native page resolution is cached for 30 days, then assessed again', () => {
  const { doc, values } = fake(), now = Date.parse('2026-12-11T10:00:00Z');
  const initial = resolveAutoMode(doc, { now });
  assert.equal(initial.branch, 'full'); assert.equal(initial.score, 0);
  const key = autoModePageKey(doc);
  const stored = JSON.parse(values.get(key)); stored.lastResolved = 'light'; stored.lastScore = 72;
  values.set(key, JSON.stringify(stored));
  assert.equal(resolveAutoMode(doc, { now: now + 29 * 86400000 }).branch, 'light');
  assert.equal(resolveAutoMode(doc, { now: now + 29 * 86400000 }).fromStorage, true);
  assert.equal(resolveAutoMode(doc, { now: now + 30 * 86400000 }).branch, 'full');
  forgetAutoMode(doc); assert.equal(values.size, 0);
});
test('forced cached branch and unavailable storage follow native fallback behavior', () => {
  const { doc, values } = fake();
  values.set(autoModePageKey(doc), JSON.stringify({ modeForce: 'light', lastScore: 80 }));
  assert.equal(resolveAutoMode(doc).branch, 'light');
  assert.equal(resolveAutoMode(doc).modeForce, 'light');
  assert.equal(resolveAutoMode(doc, { persistence: false }).branch, 'full');
  doc.defaultView.localStorage = null;
  assert.equal(resolveAutoMode(doc).branch, 'full');
});
