/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import { translate } from './i18n.js';
import { READING_DEFAULTS, READING_FIELDS } from './reading-settings.js';

export function validationError(code, field = '') {
  const error = new TypeError(code + (field ? ': ' + field : ''));
  error.code = 'errors.' + code; error.field = field;
  return error;
}

export function formatError(language, error) {
  const key = error?.code?.startsWith('errors.') ? error.code : error?.name === 'SyntaxError' ? 'errors.invalidJSON' : 'errors.unexpected';
  return translate(language, key, { field: error?.field || '' });
}

export const CONFIGURATION_SCHEMA = 'VUALTOO_CONFIGURATION_V1';
export const STORAGE_KEY = 'vualtoo:configuration:v2';
export const configurationDefaults = {
  enabled: true, barStyle: 0, zoom: 0, contrast: 'normal', imageMode: 0,
  bold: false, font: false, line: false, uppercase: false, mask: false,
  column: false, focus: false, scrollbar: false, ruler: false, zebra: false,
  loupe: false, tab: 'texte', ...READING_DEFAULTS
};

export function parseConfiguration(value) {
  let parsed;
  try { parsed = typeof value === 'string' ? JSON.parse(value) : value; }
  catch { throw validationError('invalidJSON'); }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw validationError('object');
  const allowed = new Set(['schema', 'schemaVersion', 'mode', ...Object.keys(configurationDefaults)]);
  for (const key of Object.keys(parsed)) if (!allowed.has(key)) throw validationError('unknownConfigurationKey', key);
  if (parsed.schema !== undefined && parsed.schema !== CONFIGURATION_SCHEMA) throw validationError('schema');
  if (parsed.schemaVersion !== undefined && parsed.schemaVersion !== 1) throw validationError('configurationVersion');
  if (parsed.mode !== undefined && !['light', 'full'].includes(parsed.mode)) throw validationError('mode');
  for (const [key, base] of Object.entries(configurationDefaults)) {
    if (parsed[key] === undefined) continue;
    const v = parsed[key];
    if (typeof base === 'boolean' && typeof v !== 'boolean') throw validationError('boolean', key);
    if (key === 'zoom' && (!Number.isInteger(v) || v < -2 || v > 5)) throw validationError('zoom');
    if (['barStyle', 'imageMode'].includes(key) && ![0, 1, 2].includes(v)) throw validationError('value', key);
    if (READING_FIELDS.includes(key) && ![0, 1, 2, 3].includes(v)) throw validationError('value', key);
    if (key === 'contrast' && !['normal', 'light', 'medium', 'dark'].includes(v)) throw validationError('value', key);
    if (key === 'tab' && !['texte', 'affichage', 'lecture', 'navigation', 'outils'].includes(v)) throw validationError('tab');
  }
  return { ...parsed };
}

export function canonicalConfiguration(native, mode) {
  const result = { schema: CONFIGURATION_SCHEMA, schemaVersion: 1, mode };
  for (const [key, fallback] of Object.entries(configurationDefaults)) result[key] = native[key] ?? fallback;
  if (!result.contrast) result.contrast = 'normal';
  return result;
}

export function runtimeConfiguration(value) {
  const native = { ...value };
  for (const key of READING_FIELDS) delete native[key];
  return { ...native, contrast: value.contrast === 'normal' ? '' : value.contrast,
    contrastLevel: { normal: 0, light: 1, medium: 3, dark: 2 }[value.contrast] ?? 0 };
}
