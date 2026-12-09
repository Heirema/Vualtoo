/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
'use strict';

// MINIMAL INTEGRATION: jQuery waits for the document before initializing Vualtoo.
// The callback's $ is a local alias, including when jQuery.noConflict() is used.
jQuery(async function ($) {
  const status = $('#example-status');
  let api;
  function showMode() {
    if (api) $('#mode-status').text(api.getOptions().mode === 'light' ? 'Light' : 'Full');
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
    status.text('Vualtoo is ready. Try the page before and after enabling an aid.').attr('data-ready', 'true');
    $('.requires-vualtoo').prop('disabled', false);
  } catch (error) {
    status.text('Vualtoo could not start. Check the local script and CSS paths.');
    console.error(error);
    return;
  }

  // OPTIONAL HOST INTERACTIONS: these do not belong to the Vualtoo runtime.
  $('#open-vualtoo').on('click', function () { api.open(); });
  $('[data-mode]').on('click', async function () {
    const controls = $('.requires-vualtoo').prop('disabled', true);
    try {
      await api.setMode($(this).attr('data-mode'));
      await api.open();
      showMode();
    } catch (error) {
      status.text('The mode could not be changed. See the browser console.');
      console.error(error);
    } finally { controls.prop('disabled', false); }
  });
  $('#toggle-panel').on('click', function () {
    const panel = $('#toggle-content');
    const hidden = !panel.prop('hidden');
    panel.prop('hidden', hidden);
    $(this).attr('aria-expanded', String(!hidden)).text(hidden ? 'Show the panel' : 'Hide the panel');
  });
  let nextRow = 0;
  function showRows() { $('#row-status').text($('#dynamic-list li').length + ' row(s) present.'); }
  $('#add-row').on('click', function () {
    const number = ++nextRow;
    const row = $('<li>');
    $('<span>').text('Dynamic row ' + number + '. ').appendTo(row);
    $('<button>').attr({ type: 'button', 'aria-label': 'Remove row ' + number })
      .addClass('remove-row secondary').text('Remove').appendTo(row);
    $('#dynamic-list').append(row);
    showRows();
  });
  // Delegation also handles buttons created after this handler was registered.
  $('#dynamic-list').on('click', '.remove-row', function () {
    $(this).closest('li').remove();
    showRows();
  });
  $('#demo-form').on('submit', function (event) {
    event.preventDefault();
    // .text() displays input as text, without interpreting it as HTML.
    $('#form-result').text('Your text: ' + $('#demo-input').val());
  });
  $('#load-data').on('click', function () {
    const button = $(this).prop('disabled', true);
    const result = $('#data-result').text('Loading…');
    $.getJSON('../data.json')
      .then(function (data) {
        // A teaching edit may produce valid JSON with an invalid structure.
        if (!data || typeof data.message !== 'string' || !Array.isArray(data.items) || data.items.some(item => typeof item !== 'string')) {
          throw new Error('Expected a message string and an array of item strings.');
        }
        result.empty();
        $('<p>').text(data.message).appendTo(result);
        const items = $('<ul>').appendTo(result);
        data.items.forEach(item => { $('<li>').text(item).appendTo(items); });
      })
      .catch(function () {
        result.text('Could not load local JSON. Start the local HTTP server and try again.');
      })
      .always(function () { button.prop('disabled', false); });
  });
});
