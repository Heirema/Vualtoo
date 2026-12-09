/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const api = await import('../src/i18n.js').catch(error => {
  if (error.code === 'ERR_MODULE_NOT_FOUND') return null;
  throw error;
});

test('localization module provides the agreed public contract', () => {
  assert.ok(api, 'The localization module must exist.');
  for (const name of ['resolveLanguage', 'translate', 'helpMarkdown', 'createLocalization']) {
    assert.equal(typeof api[name], 'function', name);
  }
});

test('language resolution accepts regional tags and falls back to English', { skip: !api }, () => {
  for (const [value, expected] of [['fr-FR', 'fr'], ['EN_us', 'en'], [' de ', 'de'], ['es-ES', 'es'], ['ar-MA', 'ar'], ['zz', 'en'], ['', 'en'], [null, 'en']]) {
    assert.equal(api.resolveLanguage(value), expected);
  }
});

test('every published key is translated in the five supported languages', { skip: !api }, () => {
  assert.deepEqual(api.supportedLanguages, ['fr', 'en', 'de', 'es', 'ar']);
  assert.ok(api.translationKeys.length > 70);
  for (const language of api.supportedLanguages) {
    for (const key of api.translationKeys) {
      const value = api.translate(language, key, { name: 'Example', brand: 'Example', style: 'Example', label: 'Example', id: 'Example', count: 2, element: '<span>', role: 'test', field: 'zoom' });
      assert.equal(typeof value, 'string', `${language}: ${key}`);
      assert.notEqual(value.trim(), '', `${language}: ${key}`);
      assert.notEqual(value, key, `${language}: ${key}`);
      assert.doesNotMatch(value, /\{\w+\}/, `${language}: ${key}`);
    }
  }
});

test('configuration and options errors are available in every locale with literal field names', { skip: !api }, () => {
  const keys = ['invalidJSON', 'object', 'unknownConfigurationKey', 'schema', 'configurationVersion', 'mode', 'boolean', 'zoom', 'value', 'tab', 'language', 'persistence', 'edition', 'callback', 'unknownOption', 'unexpected'];
  for (const language of api.supportedLanguages) {
    for (const key of keys) {
      const value = api.translate(language, `errors.${key}`, { field: 'my_field' });
      assert.notEqual(value, `errors.${key}`, `${language}: ${key}`);
      assert.doesNotMatch(value, /\{field\}/, `${language}: ${key}`);
    }
    for (const key of ['unknownConfigurationKey', 'boolean', 'value', 'unknownOption']) {
      assert.ok(api.translate(language, `errors.${key}`, { field: '$& <my_field>' }).includes('$& <my_field>'));
    }
  }
  assert.equal(api.translate('fr', 'errors.invalidJSON'), 'Le texte JSON est invalide.');
  assert.equal(api.translate('en', 'errors.unknownConfigurationKey', { field: 'sample' }), 'Unknown configuration key: sample.');
});

test('settings and launcher labels use translated values and literal interpolation', { skip: !api }, () => {
  assert.equal(api.translate('fr', 'settings.title'), 'Paramètres de Vualtoo');
  assert.equal(api.translate('fr', 'settings.light'), 'Barre simple (Light)');
  assert.equal(api.translate('fr', 'settings.full'), 'Barre complète (Full)');
  assert.equal(api.translate('en', 'settings.close'), 'Close settings');
  assert.equal(api.translate('de', 'settings.yes'), 'Ja');
  assert.equal(api.translate('es', 'settings.no'), 'No');
  assert.equal(api.translate('ar', 'settings.close'), 'إغلاق الإعدادات');
  assert.equal(api.translate('en', 'edition.title', { name: '$& <Example>' }), '$& <Example> test bench');
  assert.equal(api.translate('zz', 'settings.close'), 'Close settings');
  assert.equal(api.translate('en', 'missing.key'), 'missing.key');
});

test('ARIA diagnostic prose translates while field identifiers and HTML stay literal', { skip: !api }, () => {
  assert.equal(api.translate('en', 'aria.missingLabel', { id: 'my-field' }), 'aria-labelledby points to a missing identifier: my-field');
  assert.equal(api.translate('en', 'aria.duplicate', { id: 'ID_DUP', count: 2, element: '<span id="ID_DUP">' }), 'Duplicate HTML identifier: "ID_DUP" (2 occurrences in the document). Actual element: <span id="ID_DUP">.');
  assert.equal(api.translate('es', 'settings.error', { detail: 'INVALID_OPTIONS' }), 'Error: INVALID_OPTIONS');
  assert.equal(api.translate('fr', 'diag.emptyLabel'), 'Le libellé aria-label est vide.');
  assert.equal(api.translate('en', 'diag.emptyLabel'), 'The aria-label is empty.');
});

test('Light and Full help include translated functions, keyboard rules and diagnostic commands', { skip: !api }, () => {
  for (const language of api.supportedLanguages) {
    for (const mode of ['light', 'full']) {
      const help = api.helpMarkdown(language, mode, 'Example');
      assert.ok(help.startsWith('# '));
      assert.ok(help.includes('Example'));
      assert.ok(help.includes('VUALTOO_ARIA_Diag()'));
      assert.equal(help.includes('?watoo_aria_diag=1'), false);
      assert.ok(help.includes('Ctrl + Alt + Shift + B'));
      assert.ok(help.includes('Ctrl + Alt + Shift + W'));
      assert.ok(help.includes(api.translate(language, 'images.frame')));
      assert.ok(help.includes(api.translate(language, mode === 'light' ? 'tool.tableFocus' : 'tool.magnifier')));
      assert.doesNotMatch(help, /\{\w+\}/);
      assert.doesNotMatch(help, /Watoo/);
    }
  }
  assert.match(api.helpMarkdown('en', 'light'), /Table focus/);
  assert.match(api.helpMarkdown('en', 'full'), /Keyboard focus/);
  assert.doesNotMatch(api.helpMarkdown('en', 'light'), /Keyboard focus/);
});

test('real DOM refresh translates native dynamic controls and preserves host content and handlers', { skip: !api }, async () => {
  const { chromium } = process.env.VUALTOO_PLAYWRIGHT_MODULE
    ? await import(pathToFileURL(process.env.VUALTOO_PLAYWRIGHT_MODULE)) : await import('playwright');
  const browser = await chromium.launch({ headless: true, executablePath: process.env.VUALTOO_CHROMIUM || undefined, args: ['--disable-gpu', '--force-color-profile=srgb'] });
  try {
    const page = await browser.newPage();
    await page.setContent(`<html lang="fr"><head></head><body>
      <p id="host-label">Interligne</p>
      <div id="vualtoo-bar" data-vualtoo-mode="full"><div id="vualtoo-logo">Watoo</div><div id="vualtoo-switch"></div>
      <button id="vualtoo-bar-style" data-vualtoo-bar-style="1"></button>
      <button id="vualtoo-line" aria-pressed="true">Interligne</button><button id="vualtoo-close">X</button>
      <button class="vualtoo-tab" data-panel="texte">Texte</button><div id="panel-texte"><button class="vualtoo-tool active">A+</button></div>
      <button class="vualtoo-img-option" id="vualtoo-img-dark-1" aria-pressed="false"></button></div>
      <script type="text/plain" id="vualtoo-help-md"></script>
      <div id="vualtoo-help-overlay"><div id="vualtoo-help-box"><div id="vualtoo-help-content"><p>Ancienne aide</p></div><button id="vualtoo-help-close">Fermer</button></div></div>
      <div id="vualtoo-aria-overlay"><div id="vualtoo-aria-box"><h2>Diagnostic ARIA Watoo</h2><div id="vualtoo-aria-content"><b>Nom du champ</b><table><tbody><tr><td>1</td><td>Page</td><td>aria-labelledby pointe vers un identifiant absent : ID_é</td><td><code>aria-label="Libelle utile"</code></td></tr></tbody></table></div><span id="vualtoo-aria-status">Diagnostic copie</span></div></div>
      </body></html>`);
    const source = await readFile(new URL('../src/i18n.js', import.meta.url), 'utf8');
    await page.addScriptTag({ content: source.replace(/^export /gm, '') + '\nwindow.localizationAPI={createLocalization};' });
    await page.evaluate(() => {
      window.language = 'en'; window.clicks = 0;
      document.getElementById('vualtoo-line').onclick = () => window.clicks++;
      window.localization = window.localizationAPI.createLocalization(document, () => window.language);
    });
    assert.equal(await page.locator('#vualtoo-line').textContent(), 'Line spacing');
    assert.equal(await page.locator('#vualtoo-line').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#host-label').textContent(), 'Interligne');
    assert.equal(await page.locator('#vualtoo-logo').textContent(), 'Vualtoo');
    assert.equal(await page.locator('#vualtoo-bar-style').getAttribute('title'), 'Vualtoo toolbar style: readable');
    assert.equal(await page.locator('.vualtoo-tab').getAttribute('aria-label'), 'Text tab: active functions');
    assert.equal(await page.locator('#vualtoo-img-dark-1').getAttribute('title'), 'Image frame');
    assert.equal(await page.locator('#vualtoo-aria-content tbody td:nth-child(2)').textContent(), 'Page');
    assert.equal(await page.locator('#vualtoo-aria-content tbody td:nth-child(3)').textContent(), 'aria-labelledby points to a missing identifier: ID_é');
    await page.locator('#vualtoo-line').click();
    assert.equal(await page.evaluate(() => window.clicks), 1);
    await page.evaluate(() => {
      document.getElementById('vualtoo-img-dark-1').title = 'Cadre image';
      document.getElementById('vualtoo-bar-style').setAttribute('data-vualtoo-bar-style', '2');
    });
    await page.waitForFunction(() => document.getElementById('vualtoo-img-dark-1').title === 'Image frame');
    assert.equal(await page.locator('#vualtoo-bar-style').getAttribute('title'), 'Vualtoo toolbar style: white');
    await page.evaluate(() => { window.language = 'ar'; window.localization.refresh(); });
    assert.equal(await page.locator('#vualtoo-bar').getAttribute('lang'), 'ar');
    assert.equal(await page.locator('#vualtoo-bar').getAttribute('dir'), 'rtl');
    assert.equal(await page.locator('html').getAttribute('lang'), 'fr');
    assert.equal(await page.locator('#vualtoo-line').textContent(), 'تباعد الأسطر');
    assert.equal(await page.locator('#vualtoo-aria-content tbody td:nth-child(2)').textContent(), 'Page');
    assert.equal(await page.locator('#vualtoo-aria-status').textContent(), 'تم نسخ التشخيص');
    assert.ok((await page.locator('#vualtoo-help-content').textContent()).includes('خيارات الصور'));
    assert.equal(await page.locator('#vualtoo-switch').evaluate(element => getComputedStyle(element, '::before').content), '"نعم"');
    await page.evaluate(() => { window.localization.destroy(); document.getElementById('vualtoo-line').textContent = 'after destroy'; });
    await page.waitForTimeout(30);
    assert.equal(await page.locator('#vualtoo-line').textContent(), 'after destroy');
    assert.equal(await page.locator('#vualtoo-i18n-style').count(), 0);
  } finally { await browser.close(); }
});

test('Full and Light switch labels follow their respective native enabled states', { skip: !api }, async () => {
  const { chromium } = process.env.VUALTOO_PLAYWRIGHT_MODULE
    ? await import(pathToFileURL(process.env.VUALTOO_PLAYWRIGHT_MODULE)) : await import('playwright');
  const browser = await chromium.launch({ headless: true, executablePath: process.env.VUALTOO_CHROMIUM || undefined, args: ['--disable-gpu', '--force-color-profile=srgb'] });
  const source = await readFile(new URL('../src/i18n.js', import.meta.url), 'utf8');
  const labels = { fr: ['Oui', 'Non'], en: ['On', 'Off'], de: ['Ein', 'Aus'], es: ['Sí', 'No'], ar: ['نعم', 'لا'] };
  try {
    for (const mode of ['full', 'light']) {
      const page = await browser.newPage();
      await page.setContent(`<html><head></head><body><div id="vualtoo-bar" data-vualtoo-mode="${mode}"><span id="vualtoo-logo">Watoo</span><div id="vualtoo-switch"${mode === 'light' ? ' class="active"' : ''}></div>${mode === 'full' ? '<div id="panel-texte"></div>' : ''}</div></body></html>`);
      await page.addScriptTag({ content: source.replace(/^export /gm, '') + '\nwindow.localizationAPI={createLocalization};' });
      await page.evaluate(() => { window.language = 'en'; window.localization = window.localizationAPI.createLocalization(document, () => window.language); });
      for (const [language, [on, off]] of Object.entries(labels)) {
        await page.evaluate(language => { window.language = language; window.localization.refresh(); }, language);
        assert.equal(await page.locator('#vualtoo-switch').evaluate(element => getComputedStyle(element, '::before').content), JSON.stringify(on), `${mode}/${language}: enabled label`);
        assert.equal(await page.locator('#vualtoo-switch').getAttribute('aria-label'), api.translate(language, 'tool.toggleOn', { brand: 'Vualtoo' }));
        await page.evaluate(mode => {
          if (mode === 'full') document.body.classList.add('vualtoo-disabled');
          else document.getElementById('vualtoo-switch').classList.remove('active');
        }, mode);
        await page.waitForFunction(expected => document.getElementById('vualtoo-switch').getAttribute('aria-label') === expected, api.translate(language, 'tool.toggleOff', { brand: 'Vualtoo' }));
        assert.equal(await page.locator('#vualtoo-switch').evaluate(element => getComputedStyle(element, '::before').content), JSON.stringify(off), `${mode}/${language}: disabled label`);
        assert.equal(await page.locator('#vualtoo-switch').getAttribute('title'), api.translate(language, 'tool.toggleOff', { brand: 'Vualtoo' }));
        await page.evaluate(mode => {
          if (mode === 'full') document.body.classList.remove('vualtoo-disabled');
          else document.getElementById('vualtoo-switch').classList.add('active');
        }, mode);
        await page.waitForFunction(expected => document.getElementById('vualtoo-switch').getAttribute('aria-label') === expected, api.translate(language, 'tool.toggleOn', { brand: 'Vualtoo' }));
      }
      await page.evaluate(() => window.localization.destroy());
      await page.close();
    }
  } finally { await browser.close(); }
});
