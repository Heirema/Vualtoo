/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
'use strict';

// MINIMAL INTEGRATION: initialize Vualtoo after the document is ready.
// The CSS, runtime script and .vualtoo-open container are in index.html.
document.addEventListener('DOMContentLoaded', async function () {
  const status = document.getElementById('example-status');
  let api;
  function showMode() {
    if (api) document.getElementById('mode-status').textContent = api.getOptions().mode === 'light' ? 'Light' : 'Full';
  }
  try {
    api = await Vualtoo.createVualtoo({
      language: 'en',
      mode: new URLSearchParams(location.search).get('mode') === 'light' ? 'light' : 'full',
      persistence: false,
      onConfigurationChange: showMode
    });
    window.vualtoo = api; // Exposed only so you can explore the API in DevTools.
    showMode();
    status.textContent = 'Vualtoo is ready. Try the page before and after enabling an aid.';
    status.dataset.ready = 'true';
    document.querySelectorAll('.requires-vualtoo').forEach(button => { button.disabled = false; });
  } catch (error) {
    status.textContent = 'Vualtoo could not start. Check the local script and CSS paths.';
    console.error(error);
    return;
  }

  // OPTIONAL HOST INTERACTIONS: these do not belong to the Vualtoo runtime.
  document.getElementById('open-vualtoo').addEventListener('click', () => api.open());
  document.querySelectorAll('[data-mode]').forEach(button => {
    button.addEventListener('click', async function () {
      const controls = document.querySelectorAll('.requires-vualtoo');
      controls.forEach(control => { control.disabled = true; });
      try {
        await api.setMode(button.dataset.mode);
        await api.open();
        showMode();
      } catch (error) {
        status.textContent = 'The mode could not be changed. See the browser console.';
        console.error(error);
      } finally { controls.forEach(control => { control.disabled = false; }); }
    });
  });
  document.getElementById('toggle-panel').addEventListener('click', function () {
    const panel = document.getElementById('toggle-content');
    panel.hidden = !panel.hidden;
    this.setAttribute('aria-expanded', String(!panel.hidden));
    this.textContent = panel.hidden ? 'Show the panel' : 'Hide the panel';
  });
  let nextRow = 0;
  const list = document.getElementById('dynamic-list');
  function showRows() { document.getElementById('row-status').textContent = list.children.length + ' row(s) present.'; }
  document.getElementById('add-row').addEventListener('click', function () {
    const number = ++nextRow;
    const row = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = 'Dynamic row ' + number + '. ';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-row secondary';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove row ' + number);
    row.append(text, remove);
    list.append(row);
    showRows();
  });
  // Delegation also handles buttons created after this listener was registered.
  list.addEventListener('click', function (event) {
    const button = event.target.closest('.remove-row');
    if (button && list.contains(button)) { button.closest('li').remove(); showRows(); }
  });
  document.getElementById('demo-form').addEventListener('submit', function (event) {
    event.preventDefault();
    // textContent displays input as text, without interpreting it as HTML.
    document.getElementById('form-result').textContent = 'Your text: ' + document.getElementById('demo-input').value;
  });
  document.getElementById('load-data').addEventListener('click', async function () {
    const button = this;
    const result = document.getElementById('data-result');
    button.disabled = true;
    result.textContent = 'Loading…';
    try {
      const response = await fetch('../data.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!data || typeof data.message !== 'string' || !Array.isArray(data.items) || data.items.some(item => typeof item !== 'string')) {
        throw new Error('Expected a message string and an array of item strings.');
      }
      const heading = document.createElement('p');
      heading.textContent = data.message;
      const items = document.createElement('ul');
      data.items.forEach(item => { const li = document.createElement('li'); li.textContent = item; items.append(li); });
      result.replaceChildren(heading, items);
    } catch (error) {
      result.textContent = 'Could not load local JSON. Start the local HTTP server and try again.';
    } finally { button.disabled = false; }
  });
});
