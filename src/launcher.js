/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import { translate } from './i18n.js';

// The build embeds the original SVG source. No image URL is needed by a host.
export function createLaunchers(doc, onOpen, getLanguage, svgSource) {
  const records = new Map();
  const template = doc.createElement('template');
  template.innerHTML = svgSource;
  const originalSvg = template.content.querySelector('svg');
  if (!originalSvg) throw new Error('The embedded Vualtoo launcher SVG is unavailable.');
  let destroyed = false;
  let observer;

  function remove(record) {
    record.button.removeEventListener('click', record.open);
    if (record.created) record.button.remove();
    else {
      record.svg.remove();
      for (const [attribute, value] of Object.entries(record.attributes)) {
        if (value === null) record.button.removeAttribute(attribute);
        else record.button.setAttribute(attribute, value);
      }
      if (!record.hadClass) record.button.classList.remove('vualtoo-open-button');
    }
  }

  function refresh() {
    if (destroyed) return;
    for (const [placeholder, record] of records) {
      if (!doc.documentElement.contains(placeholder) || !placeholder.matches('.vualtoo-open') || !placeholder.contains(record.button)) {
        remove(record);
        records.delete(placeholder);
      }
    }
    for (const placeholder of doc.querySelectorAll('.vualtoo-open')) {
      if (records.has(placeholder) || !placeholder.matches('div,span,section,button') || placeholder.children.length || placeholder.textContent.trim()) continue;
      const created = placeholder.tagName !== 'BUTTON';
      const button = created ? doc.createElement('button') : placeholder;
      const attributes = Object.fromEntries(['type', 'aria-label', 'title', 'data-vualtoo-ui', 'style'].map(name => [name, button.getAttribute(name)]));
      const hadClass = button.classList.contains('vualtoo-open-button');
      button.type = 'button';
      button.classList.add('vualtoo-open-button');
      button.dataset.vualtooUi = 'launcher';
      button.style.setProperty('background', '#fff', 'important');
      button.style.setProperty('filter', 'none', 'important');
      const svg = originalSvg.cloneNode(true);
      svg.classList.add('vualtoo-ignore-img');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      svg.setAttribute('width', '32');
      svg.setAttribute('height', '32');
      svg.style.setProperty('background', 'transparent', 'important');
      svg.style.setProperty('filter', 'none', 'important');
      for (const shape of svg.querySelectorAll('[fill="currentColor"]')) shape.style.setProperty('fill', '#000', 'important');
      const open = () => onOpen(button);
      button.append(svg);
      button.addEventListener('click', open);
      if (created) placeholder.append(button);
      records.set(placeholder, { button, svg, open, created, attributes, hadClass });
    }
    const label = translate(getLanguage(), 'launcher.open');
    for (const { button } of records.values()) {
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    observer?.takeRecords();
  }

  if (doc.defaultView.MutationObserver) {
    observer = new doc.defaultView.MutationObserver(refresh);
    observer.observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'lang'] });
  }
  refresh();
  return {
    refresh,
    get buttons() { return [...records.values()].map(record => record.button); },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      observer?.disconnect();
      for (const record of records.values()) remove(record);
      records.clear();
    }
  };
}
