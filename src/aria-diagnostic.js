/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import { translate } from './i18n.js';

// Keep the reference analyser, its criteria, and its row format. These hooks
// supply the field inventory and native HTML names that Webdev supplied before.
export function installAriaDiagnostic(doc, getState, refreshLocalization = () => {}) {
  const win = doc.defaultView;
  const nativeRun = win.VUALTOO_ARIA_Diag;
  if (typeof nativeRun !== 'function') throw new Error('Native ARIA diagnostic is unavailable.');
  const ownSelector = '#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-help-md,#vualtoo-aria-overlay,[data-vualtoo-ui],#vualtoo-config-json,#vualtoo-table-focus-overlay,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-zebra-line-overlay,#vualtoo-magnifier,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,.vualtoo-bottom-spacer,#vualtoo-scroll-spacer,.vualtoo-scroll-spacer,#vualtoo-test-copy-panel,#vualtoo-test-progress';
  const replaced = new Map();
  let fieldInfo = new WeakMap(), destroyed = false, hasReport = false;
  const language = () => getState().language || getState().options?.language || 'en';
  const t = key => translate(language(), key, { brand: 'Vualtoo' });

  function replace(name, value) {
    if (!replaced.has(name)) replaced.set(name, Object.getOwnPropertyDescriptor(win, name));
    win[name] = value;
  }
  function selector(element) {
    const parts = [];
    for (let node = element; node && node !== doc.body; node = node.parentElement) {
      const tag = node.tagName.toLowerCase();
      const escaped = node.id && win.CSS?.escape(node.id);
      if (escaped && doc.querySelectorAll(`#${escaped}`).length === 1) {
        parts.unshift(`${tag}#${escaped}`);
        break;
      }
      const siblings = node.parentElement ? [...node.parentElement.children].filter(child => child.tagName === node.tagName) : [];
      parts.unshift(`${tag}${escaped ? `#${escaped}` : ''}:nth-of-type(${siblings.indexOf(node) + 1})`);
    }
    return parts.join(' > ') || 'body';
  }
  function inventory() {
    fieldInfo = new WeakMap();
    const elements = [doc.body, ...doc.querySelectorAll('body *')].filter(element => !element.closest(ownSelector) && !element.matches('script,style,link,meta,template,noscript'));
    const fields = elements.map((element, index) => {
      const info = { id: element.id || element.getAttribute('name') || `HTML_${index + 1}`, nom: selector(element), type: 'HTML', source: 'html' };
      fieldInfo.set(element, info);
      return info;
    });
    win.WatooARIASetChampJSON(fields);
    win.VUALTOO_ARIA_FIELDS_STATUS = 'HTML_INVENTORY';
    win.VUALTOO_ARIA_AJAX_FUNCTION = '';
  }
  function contentName(element) {
    return [...element.childNodes].map(node => {
      if (node.nodeType === 3) return node.nodeValue || '';
      if (node.nodeType !== 1 || node.hidden || node.getAttribute('aria-hidden') === 'true' || node.matches('script,style')) return '';
      return node.getAttribute('aria-label') || (node.tagName === 'IMG' ? node.getAttribute('alt') || '' : contentName(node));
    }).join(' ').replace(/\s+/g, ' ').trim();
  }
  function htmlName(element) {
    if (!element) return '';
    const references = element.getAttribute('aria-labelledby')?.trim().split(/\s+/) || [];
    const referencedName = references.map(id => doc.getElementById(id)?.textContent || '').join(' ').trim();
    if (referencedName) return referencedName;
    const ariaLabel = element.getAttribute('aria-label')?.trim();
    if (ariaLabel) return ariaLabel;
    const labels = [...element.labels || []].map(label => contentName(label)).join(' ').trim();
    if (labels) return labels;
    const tag = element.tagName.toLowerCase();
    if (tag === 'img' || tag === 'input' && element.type === 'image') return element.getAttribute('alt')?.trim() || element.title.trim();
    if (tag === 'input') {
      if (['button', 'submit', 'reset'].includes(element.type)) return element.value.trim() || element.title.trim() || ({ submit: 'Submit', reset: 'Reset' }[element.type] || '');
      return element.title.trim();
    }
    if (tag === 'textarea' || tag === 'select') return element.title.trim();
    return contentName(element) || element.title.trim();
  }
  function markdownCell(value) {
    return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
  }
  function updateReport() {
    const overlay = doc.getElementById('vualtoo-aria-overlay');
    if (!overlay || !hasReport) return;
    overlay.dataset.vualtooUi = 'aria-diagnostic';
    const content = doc.getElementById('vualtoo-aria-content');
    // The reference's AJAX line is specific to its original Webdev transport.
    for (const paragraph of [...content.querySelectorAll(':scope > p')]) {
      const label = paragraph.querySelector('b');
      if (!label) continue;
      if ([translate('fr', 'aria.ajax'), translate('en', 'aria.ajax'), translate('de', 'aria.ajax'), translate('es', 'aria.ajax'), translate('ar', 'aria.ajax')].some(value => label.textContent.replace(/\s*:\s*$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '') === value.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))) paragraph.remove();
      else if ([translate('fr', 'aria.fields'), translate('en', 'aria.fields'), translate('de', 'aria.fields'), translate('es', 'aria.fields'), translate('ar', 'aria.fields')].some(value => label.textContent.replace(/\s*:\s*$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '') === value.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))) {
        label.textContent = 'HTML :';
        paragraph.lastChild.textContent = ` ${win.VUALTOO_ARIA_FIELDS_COUNT}`;
      }
    }
    const rows = [...content.querySelectorAll('tbody tr')].map(row => [...row.cells].map(cell => markdownCell(cell.textContent)));
    const headers = ['aria.number', 'aria.fieldName', 'aria.need', 'aria.attribute'].map(key => markdownCell(t(key)));
    const out = [
      `# ${t('aria.title')}`,
      '',
      `${t('aria.date')} : ${win.VUALTOO_ARIA_LAST_DATE || ''}`,
      `${t('aria.page')} : ${win.location.href}`,
      `HTML : ${win.VUALTOO_ARIA_FIELDS_COUNT || 0}`,
      `${t('aria.total')} : ${(win.VUALTOO_ARIA_LAST || []).length}`,
      '',
      `| ${headers.join(' | ')} |`,
      '| --- | --- | --- | --- |',
      ...rows.map(row => `| ${row.join(' | ')} |`)
    ];
    if (!rows.length) out.push('', t('aria.noRecommendations'));
    win.VUALTOO_ARIA_LAST_TEXT = out.join('\n');
    const status = doc.getElementById('vualtoo-aria-status');
    if (status) status.setAttribute('role', 'status');
  }
  function run() {
    if (destroyed) throw new Error('ARIA diagnostic has been destroyed.');
    if (!getState().opened) throw new Error('Open Vualtoo before running VUALTOO_ARIA_Diag().');
    inventory();
    const result = nativeRun();
    hasReport = true;
    refreshLocalization();
    updateReport();
    win.console?.log(win.VUALTOO_ARIA_LAST_TEXT);
    return result;
  }
  function refreshReport() {
    if (destroyed || !hasReport) return;
    if (!getState().opened && doc.body.classList.contains('vualtoo-aria-open')) win.WatooARIAFerme();
    updateReport();
  }
  function trapFocus(event) {
    if (destroyed || !doc.body.classList.contains('vualtoo-aria-open')) return false;
    if (event.key === 'Escape') {
      event.preventDefault(); event.stopImmediatePropagation();
      win.WatooARIAFerme(); return true;
    }
    if (event.key !== 'Tab') return false;
    const buttons = [...doc.querySelectorAll('#vualtoo-aria-box button:not([disabled])')];
    event.preventDefault(); event.stopImmediatePropagation();
    const index = buttons.indexOf(doc.activeElement), direction = event.shiftKey ? -1 : 1;
    const next = index < 0 ? (event.shiftKey ? buttons.length - 1 : 0) : (index + direction + buttons.length) % buttons.length;
    buttons[next]?.focus(); return true;
  }

  replace('VUALTOO_ARIA_HTML_FIELD_INFO', element => fieldInfo.get(element) || null);
  replace('VUALTOO_ARIA_HTML_NAME', htmlName);
  replace('VUALTOO_ARIA_Diag', run);
  replace('WatooARIADiag', run);
  replace('WatooARIA_Diag', run);
  doc.addEventListener('vualtoo-change', refreshReport);
  doc.addEventListener('keydown', trapFocus, true);
  return {
    run, handleKey: trapFocus,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      doc.removeEventListener('vualtoo-change', refreshReport);
      doc.removeEventListener('keydown', trapFocus, true);
      doc.body.classList.remove('vualtoo-aria-open');
      doc.getElementById('vualtoo-aria-overlay')?.remove();
      fieldInfo = new WeakMap();
      for (const [name, descriptor] of replaced) {
        if (descriptor) Object.defineProperty(win, name, descriptor);
        else delete win[name];
      }
    }
  };
}
