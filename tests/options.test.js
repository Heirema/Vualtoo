/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseConfiguration, canonicalConfiguration, runtimeConfiguration } from '../src/options.js';

test('configuration can be exported and re-injected without legacy aliases', () => {
  const c = canonicalConfiguration({ zoom: 2, contrast: 'medium', imageMode: 2, barStyle: 1, enabled: false, bActif: false, schema: 'WATOO_RUNTIME_V1' }, 'full');
  assert.deepEqual(parseConfiguration(JSON.stringify(c)), c);
  assert.equal(runtimeConfiguration(c).contrastLevel, 3);
  assert.equal(JSON.stringify(c).includes('WATOO'), false);
});
test('invalid configuration and unknown keys are rejected', () => {
  for (const value of ['[]', 'null', '{bad}', { rulerWidth: 4 }, { imageMode: 5 }, { enabled: 'yes' }, { schema: 'other' }, { tab: 'unknown' }]) {
    assert.throws(() => parseConfiguration(value));
  }
});

test('reading presets round-trip and stay outside the native engine configuration', () => {
  const presets = { rulerThickness: 3, rulerColor: 0, maskHeight: 2, maskColor: 1 };
  const parsed = parseConfiguration(presets);
  const exported = canonicalConfiguration(parsed, 'full');
  for (const [key, value] of Object.entries(presets)) {
    assert.equal(exported[key], value);
    assert.equal(Object.hasOwn(runtimeConfiguration(exported), key), false);
    for (const invalid of [-1, 4, 1.5, '1', true, null]) assert.throws(() => parseConfiguration({ [key]: invalid }));
  }
});

test('lot 1 configurations receive the native reading preset defaults', () => {
  const configuration = canonicalConfiguration(parseConfiguration({ ruler: true }), 'light');
  assert.equal(configuration.rulerThickness, 1);
  assert.equal(configuration.rulerColor, 1);
  assert.equal(configuration.maskHeight, 1);
  assert.equal(configuration.maskColor, 0);
});
test('normal contrast and boolean tool state survive canonical conversion', () => {
  const c = canonicalConfiguration({ contrast: '', ruler: true, mask: true }, 'full');
  assert.equal(c.contrast, 'normal'); assert.equal(runtimeConfiguration(c).contrastLevel, 0);
  assert.equal(c.ruler, true); assert.equal(c.mask, true);
});
