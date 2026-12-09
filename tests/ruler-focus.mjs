/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import assert from 'node:assert/strict';
import { test, after } from 'node:test';
import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, executablePath: process.env.VUALTOO_CHROMIUM || undefined });
after(() => browser.close());
async function fixture(edition, mode) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.setContent('<!doctype html><html lang="fr"><body><header><a id="brand" href="#content">Projet</a><details id="languages"><summary id="language-toggle">Langue</summary><a id="language-fr" href="#fr">Français</a><a id="language-en" href="#en">English</a></details></header><main id="content"><h1>Lecture</h1><a id="content-link" href="#field">Lire la suite</a><button id="host-button">Action</button><button disabled>Indisponible</button><details id="outer" open><summary id="outer-toggle">Groupe</summary><details id="inner"><summary id="inner-toggle">Détails</summary><a id="inner-link" href="#field">Lien imbriqué</a></details></details><input id="field" aria-label="Champ"></main></body></html>');
  await page.addStyleTag({ path: 'dist/' + edition + '/toolbar.css' });
  await page.addScriptTag({ path: 'dist/' + edition + '/vualtoo.js' });
  await page.evaluate(async mode => { window.fixture = await Vualtoo.createVualtoo({ mode, language: 'fr', persistence: false }); fixture.open(); }, mode);
  return page;
}
const active = page => page.evaluate(() => document.activeElement.id);
for (const edition of ['development', 'production']) {
  for (const mode of ['full', 'light']) test(edition + '/' + mode + ': coloured ruler is one unobstructed stroke', async () => {
    const page = await fixture(edition, mode);
    try {
      const ruler = page.locator(mode === 'full' ? '#vualtoo-reading-ruler' : '#vualtoo-ruler');
      await page.evaluate(() => fixture.applyConfiguration({ ruler: true }));
      const appearance = await ruler.evaluate(e => { const s = getComputedStyle(e); return { shadow: s.boxShadow, bottom: s.borderBottomWidth, height: e.getBoundingClientRect().height }; });
      assert.equal(appearance.shadow, 'none', 'No auxiliary painted bands or shadows obscure the text.');
      assert.equal(appearance.bottom, '0px', 'No white lower border is added.');
      assert.equal(appearance.height, mode === 'full' ? 4 : 5, 'The coloured default stroke keeps its existing thickness.');
      for (let thickness = 0; thickness < 4; thickness++) for (let color = 0; color < 4; color++) {
        await page.evaluate(({ thickness, color }) => fixture.applyConfiguration({ rulerThickness: thickness, rulerColor: color }), { thickness, color });
        const style = await ruler.evaluate(e => { const s = getComputedStyle(e); return { shadow: s.boxShadow, bottom: s.borderBottomWidth, height: e.getBoundingClientRect().height, color: s.backgroundColor, border: s.borderTopColor }; });
        assert.equal(style.bottom, '0px');
        assert.equal(style.height, (mode === 'full' ? [2, 4, 6, 8] : [2, 5, 8, 12])[thickness]);
        assert.equal(mode === 'full' ? style.color : style.border, ['rgb(0, 0, 0)', mode === 'full' ? 'rgb(0, 95, 204)' : 'rgb(0, 87, 255)', 'rgb(179, 107, 0)', 'rgb(255, 255, 255)'][color], 'The configured stroke colour is rendered.');
        if (color === 3) assert.equal(style.shadow, 'rgb(34, 34, 34) 0px 0px 0px 1px', 'A white stroke retains only its documented thin dark outline.');
        else assert.equal(style.shadow, 'none');
      }
    } finally { await page.close(); }
  });
  test(edition + '/full: Focus keyboard marks its activation button red', async () => {
    const page = await fixture(edition, 'full');
    try {
      await page.locator('.vualtoo-tab[data-panel="navigation"]').click();
      await page.locator('#vualtoo-focusbtn').click();
      assert.equal(await active(page), 'vualtoo-focusbtn');
      const outline = await page.locator('#vualtoo-focusbtn').evaluate(e => { const s = getComputedStyle(e); return [s.outlineColor, s.outlineStyle, s.outlineWidth]; });
      assert.deepEqual(outline, ['rgb(255, 0, 0)', 'solid', '4px']);
    } finally { await page.close(); }
  });
  test(edition + '/full: a closed disclosure with tabindex remains a native focus stop', async () => {
    const page = await fixture(edition, 'full');
    try {
      await page.evaluate(() => document.getElementById('field').insertAdjacentHTML('beforebegin', '<details id="custom-details" tabindex="0"><summary id="custom-summary">Résumé</summary><a href="#field">Lien masqué</a></details>'));
      await page.locator('.vualtoo-tab[data-panel="navigation"]').click(); await page.locator('#vualtoo-focusbtn').click();
      await page.locator('#inner-toggle').focus();
      for (const id of ['custom-details', 'custom-summary', 'field']) { await page.keyboard.press('Tab'); assert.equal(await active(page), id); }
      for (const id of ['custom-summary', 'custom-details', 'inner-toggle']) { await page.keyboard.press('Shift+Tab'); assert.equal(await active(page), id); }
    } finally { await page.close(); }
  });
  test(edition + '/full: an interactive summary child does not trap Tab', async () => {
    const page = await fixture(edition, 'full');
    try {
      await page.evaluate(() => document.getElementById('field').insertAdjacentHTML('beforebegin', '<details><summary id="linked-summary">Résumé <a id="summary-link" href="#field">Lire</a></summary><a href="#field">Masqué</a></details>'));
      await page.locator('.vualtoo-tab[data-panel="navigation"]').click(); await page.locator('#vualtoo-focusbtn').click();
      await page.locator('#inner-toggle').focus();
      for (const id of ['linked-summary', 'summary-link', 'field']) { await page.keyboard.press('Tab'); assert.equal(await active(page), id); }
      for (const id of ['summary-link', 'linked-summary', 'inner-toggle']) { await page.keyboard.press('Shift+Tab'); assert.equal(await active(page), id); }
    } finally { await page.close(); }
  });
  test(edition + '/full: Tab and Shift+Tab traverse closed and open disclosures', async () => {
    const page = await fixture(edition, 'full');
    try {
      await page.locator('.vualtoo-tab[data-panel="navigation"]').click(); await page.locator('#vualtoo-focusbtn').click();
      for (const id of ['brand', 'language-toggle', 'content-link', 'host-button', 'outer-toggle', 'inner-toggle', 'field']) {
        await page.keyboard.press('Tab'); assert.equal(await active(page), id, 'Tab reaches ' + id + ' without entering a closed disclosure.');
      }
      for (const id of ['inner-toggle', 'outer-toggle', 'host-button', 'content-link', 'language-toggle', 'brand']) {
        await page.keyboard.press('Shift+Tab'); assert.equal(await active(page), id, 'Reverse navigation reaches ' + id + '.');
      }
      await page.locator('#language-toggle').focus(); await page.keyboard.press('Enter');
      for (const id of ['language-fr', 'language-en', 'content-link']) { await page.keyboard.press('Tab'); assert.equal(await active(page), id, 'Expanded disclosure exposes ' + id + '.'); }
      await page.locator('#language-toggle').focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Tab'); assert.equal(await active(page), 'content-link');
      await page.locator('#inner-toggle').focus(); await page.keyboard.press('Enter'); await page.keyboard.press('Tab'); assert.equal(await active(page), 'inner-link'); await page.keyboard.press('Tab'); assert.equal(await active(page), 'field');
    } finally { await page.close(); }
  });
}
