/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
// Responsive behavior validated by the mobile installation experiment.
export function createMobileSupport(doc) {
  const win = doc.defaultView;
  // Capture native scheduling before reference engines install scoped wrappers.
  const requestFrame = win.requestAnimationFrame.bind(win);
  const cancelFrame = win.cancelAnimationFrame.bind(win);
  const NativeMutationObserver = win.MutationObserver;
  const NativeResizeObserver = win.ResizeObserver;
  const listeners = [];
  let destroyed = false;
  function listen(target, type, callback, options) {
    if (!target) return;
    target.addEventListener(type, callback, options);
    listeners.push([target, type, callback, options]);
  }
  const root = doc.documentElement;
  const narrow = win.matchMedia('(max-width: 1199px)');
  const padded = new Map();
  let bar = null, frame = 0;
  let loupeTouch = null;
  let helpBox = null, helpPanel = null, helpRail = null, helpThumb = null;
  const rootAttributes = ['data-vualtoo-responsive', 'data-vualtoo-mobile-mode', 'data-vualtoo-mobile-open', 'data-vualtoo-mobile-compact'];
  const rootProperties = ['--vualtoo-mobile-viewport-height', '--vualtoo-mobile-height'];
  const savedAttributes = rootAttributes.map(name => [name, root.getAttribute(name)]);
  const savedProperties = rootProperties.map(name => [name, root.style.getPropertyValue(name), root.style.getPropertyPriority(name)]);
  const readingPositions = new Map();
  const readingChanges = new NativeMutationObserver(schedule);
  const readingDimensions = new NativeResizeObserver(schedule);
  let readingScroller = null;
  root.setAttribute('data-vualtoo-responsive', '');

  function schedule() {
    if (!destroyed && !frame) frame = requestFrame(update);
  }
  function style(element, property, value) {
    if (element.style.getPropertyValue(property) !== value) element.style.setProperty(property, value);
  }
  function restoreReadingPosition(element, record) {
    // Restore only the value owned by this adapter.
    if (element.style.getPropertyValue('translate') === record.applied) {
      if (record.original) element.style.setProperty('translate', record.original, record.priority);
      else element.style.removeProperty('translate');
    }
    if (element.style.getPropertyValue('max-height') === record.appliedMaxHeight) {
      if (record.maxHeight) element.style.setProperty('max-height', record.maxHeight, record.maxHeightPriority);
      else element.style.removeProperty('max-height');
    }
    readingPositions.delete(element);
  }
  function updateReadingPositions(visible, mode) {
    const body = doc.body;
    const full = mode === 'full';
    const enabled = visible && !body.classList.contains('vualtoo-disabled');
    const ruler = enabled && body.classList.contains('vualtoo-ruler-active')
      ? doc.getElementById(full ? 'vualtoo-reading-ruler' : 'vualtoo-ruler') : null;
    const mask = enabled && full && body.classList.contains('vualtoo-mask-active')
      ? doc.getElementById('vualtoo-reading-mask') : null;
    const elements = [ruler, mask].filter(Boolean);
    const scroller = elements.length ? (full
      ? (body.classList.contains('vualtoo-column') && doc.getElementById('vualtoo-column-reader')) || doc.querySelector('[data-vualtoo-host]')
      : doc.scrollingElement) : null;
    let changed = scroller !== readingScroller;
    readingScroller = scroller;
    for (const [element, record] of readingPositions) if (!elements.includes(element)) {
      restoreReadingPosition(element, record); changed = true;
    }
    for (const element of elements) if (!readingPositions.has(element)) {
      readingPositions.set(element, { original: element.style.getPropertyValue('translate'), priority: element.style.getPropertyPriority('translate'), applied: null, center: null, popup: null,
        maxHeight: element.style.getPropertyValue('max-height'), maxHeightPriority: element.style.getPropertyPriority('max-height'), appliedMaxHeight: null });
      changed = true;
    }
    if (changed) {
      readingChanges.disconnect(); readingDimensions.disconnect();
      for (const element of elements) {
        readingChanges.observe(element, { attributes: true, attributeFilter: ['style'] });
        readingDimensions.observe(element);
      }
      if (scroller) readingDimensions.observe(scroller);
    }
    if (!scroller) return;
    // Full and column mode scroll their own reader; Light scrolls the doc.
    // The toolbar, help and settings panels never contribute to this progress.
    const range = scroller.scrollHeight - scroller.clientHeight;
    const progress = range > 0 ? Math.max(0, Math.min(1, scroller.scrollTop / range)) : 0;
    const viewport = win.visualViewport;
    const top = Math.max(bar.getBoundingClientRect().bottom, viewport?.offsetTop || 0) + 8;
    const bottom = Math.max(top, (viewport?.offsetTop || 0) + (viewport?.height || win.innerHeight) - 8);
    const popup = doc.getElementById('vualtoo-reading-settings');
    for (const element of elements) {
      const record = readingPositions.get(element);
      if (element === mask) {
        const computed = win.getComputedStyle(element);
        const outside = computed.boxSizing === 'border-box' ? 0
          : parseFloat(computed.borderTopWidth) + parseFloat(computed.borderBottomWidth) + parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);
        const limit = Math.max(0, bottom - top - outside) + 'px';
        // The native height is based on win.innerHeight. A zoomed visual viewport
        // can be smaller; cap its win without changing the saved preference.
        if (element.style.getPropertyValue('max-height') !== limit) element.style.setProperty('max-height', limit, 'important');
        record.appliedMaxHeight = element.style.getPropertyValue('max-height');
      }
      const height = element.getBoundingClientRect().height;
      let center = top + (bottom - top) * (.2 + .75 * progress);
      if (popup) {
        if (record.popup !== popup) record.frozenCenter = record.center ?? center;
        center = record.frozenCenter;
      }
      record.popup = popup;
      const target = Math.max(top, Math.min(bottom - height, center - height / 2));
      const nativeTop = parseFloat(win.getComputedStyle(element).top);
      if (!Number.isFinite(nativeTop)) continue;
      // Keep native positioning and settings hooks intact. Counter their pointer
      // position visually, before painting, using an independent CSS translation.
      const translation = '0px ' + Math.round((target - nativeTop) * 100) / 100 + 'px';
      if (element.style.getPropertyValue('translate') !== translation) element.style.setProperty('translate', translation, 'important');
      record.applied = element.style.getPropertyValue('translate');
      record.center = target + height / 2;
    }
  }
  const helpDimensions = new NativeResizeObserver(schedule);
  const helpChanges = new NativeMutationObserver(records => {
    if (records.some(record => !record.target.closest?.('.vualtoo-mobile-help-scrollbar'))) schedule();
  });
  function clearHelp() {
    helpDimensions.disconnect(); helpChanges.disconnect();
    helpPanel?.removeEventListener('scroll', schedule);
    helpRail?.remove();
    helpBox = helpPanel = helpRail = helpThumb = null;
  }
  function helpPosition(event, grabOffset) {
    if (!helpPanel || !helpRail) return;
    const rect = helpRail.getBoundingClientRect();
    const travel = rect.height - helpThumb.offsetHeight;
    const fraction = Math.max(0, Math.min(1, (event.clientY - rect.top - grabOffset) / Math.max(1, travel)));
    helpPanel.scrollTop = fraction * (helpPanel.scrollHeight - helpPanel.clientHeight);
    schedule();
  }
  function updateHelp() {
    const box = doc.getElementById('vualtoo-help-box');
    const panel = box && [...box.querySelectorAll('[role="tabpanel"]')].find(element => !element.hidden && element.getBoundingClientRect().height > 0);
    if (!narrow.matches || !doc.body.classList.contains('vualtoo-help-open') || !box || !panel) { clearHelp(); return; }
    if (box !== helpBox) {
      clearHelp(); helpBox = box;
      helpRail = doc.createElement('div'); helpRail.className = 'vualtoo-mobile-help-scrollbar';
      helpRail.dataset.vualtooUi = 'mobile-help-scrollbar';
      helpRail.setAttribute('role', 'scrollbar'); helpRail.setAttribute('aria-orientation', 'vertical'); helpRail.tabIndex = 0;
      helpThumb = doc.createElement('div'); helpThumb.className = 'vualtoo-mobile-help-thumb'; helpThumb.setAttribute('aria-hidden', 'true');
      helpRail.append(helpThumb); box.append(helpRail);
      let pointer = null, grabOffset = 0;
      helpRail.addEventListener('pointerdown', event => {
        if (event.button !== 0 || !event.isPrimary) return;
        event.preventDefault(); event.stopPropagation();
        helpRail.focus({ preventScroll: true }); pointer = event.pointerId;
        grabOffset = event.target === helpThumb ? event.clientY - helpThumb.getBoundingClientRect().top : helpThumb.offsetHeight / 2;
        helpRail.setPointerCapture(pointer); helpPosition(event, grabOffset);
      });
      helpRail.addEventListener('pointermove', event => { if (pointer === event.pointerId) { event.preventDefault(); helpPosition(event, grabOffset); } });
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) helpRail.addEventListener(type, () => { pointer = null; });
      helpChanges.observe(box, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    }
    if (panel !== helpPanel) {
      helpPanel?.removeEventListener('scroll', schedule); helpPanel = panel; helpPanel.addEventListener('scroll', schedule, { passive: true });
      helpDimensions.disconnect(); helpDimensions.observe(box); helpDimensions.observe(panel);
    }
    const range = Math.max(0, panel.scrollHeight - panel.clientHeight);
    helpRail.hidden = range <= 1;
    const language = (box.lang || root.lang || 'en').toLowerCase().split('-')[0];
    const labels = { fr: 'Défilement de l’aide', en: 'Help scrolling', de: 'Bildlauf der Hilfe', es: 'Desplazamiento de la ayuda', ar: 'تمرير المساعدة' };
    helpRail.setAttribute('aria-label', labels[language] || labels.en);
    helpRail.setAttribute('aria-controls', panel.id);
    helpRail.setAttribute('aria-valuemin', '0'); helpRail.setAttribute('aria-valuemax', String(range));
    helpRail.setAttribute('aria-valuenow', String(Math.round(panel.scrollTop)));
    helpRail.setAttribute('aria-valuetext', Math.round(range ? panel.scrollTop / range * 100 : 0) + ' %');
    const rect = panel.getBoundingClientRect(), parent = box.getBoundingClientRect();
    const left = win.getComputedStyle(panel).direction === 'rtl' ? rect.left - parent.left + 2 : rect.right - parent.left - 26;
    style(helpRail, 'left', left - box.clientLeft + 'px');
    style(helpRail, 'top', rect.top - parent.top - box.clientTop + 'px');
    style(helpRail, 'height', panel.clientHeight + 'px');
    const thumbHeight = Math.min(panel.clientHeight, Math.max(44, panel.clientHeight * panel.clientHeight / Math.max(1, panel.scrollHeight)));
    style(helpThumb, 'height', thumbHeight + 'px');
    style(helpThumb, 'top', (panel.clientHeight - thumbHeight) * (range ? panel.scrollTop / range : 0) + 'px');
  }
  function padding(button, enable, wheel) {
    const property = 'padding-inline-end';
    if (enable) {
      if (!padded.has(button)) padded.set(button, [button.style.getPropertyValue(property), button.style.getPropertyPriority(property), wheel]);
      if (button.style.getPropertyValue(property) !== '52px') button.style.setProperty(property, '52px', 'important');
    } else if (padded.has(button)) {
      const [value, priority] = padded.get(button);
      // The native controller may already have restored its own padding.
      if (button.style.getPropertyValue(property) === '52px') {
        if (value) button.style.setProperty(property, value, priority); else button.style.removeProperty(property);
      }
      padded.delete(button);
    }
  }
  const dimensions = new NativeResizeObserver(schedule);
  const controls = new NativeMutationObserver(schedule);
  function update() {
    frame = 0;
    const next = doc.getElementById('vualtoo-bar');
    if (next !== bar) {
      bar?.removeEventListener('scroll', schedule);
      dimensions.disconnect(); controls.disconnect(); bar = next;
      if (bar) {
        bar.addEventListener('scroll', schedule, { passive: true });
        dimensions.observe(bar);
        controls.observe(bar, { subtree: true, attributes: true, childList: true, attributeFilter: ['style', 'class', 'hidden', 'data-vualtoo-mode'] });
      }
    }
    const mode = bar?.getAttribute('data-vualtoo-mode');
    if (mode && root.getAttribute('data-vualtoo-mobile-mode') !== mode) root.setAttribute('data-vualtoo-mobile-mode', mode);
    const viewportHeight = Math.round(win.visualViewport?.height || win.innerHeight) + 'px';
    if (root.style.getPropertyValue('--vualtoo-mobile-viewport-height') !== viewportHeight) root.style.setProperty('--vualtoo-mobile-viewport-height', viewportHeight);
    if (bar?.querySelector('#vualtoo-reading-settings')) bar.scrollTop = 0;
    for (const [button, record] of padded) {
      if (!narrow.matches || !button.isConnected || !record[2].isConnected || record[2].hidden) padding(button, false);
    }
    if (narrow.matches && bar) for (const wheel of bar.querySelectorAll('.vualtoo-reading-wheel:not([hidden])')) {
      const type = wheel.dataset.vualtooReadingSettings;
      const button = doc.getElementById(type === 'mask' ? 'vualtoo-maskbtn' : mode === 'full' ? 'vualtoo-ruler' : 'vualtoo-ruler-btn');
      if (!button) continue;
      padding(button, true, wheel);
      const rect = button.getBoundingClientRect(), parent = bar.getBoundingClientRect();
      const top = rect.top - parent.top + bar.scrollTop + (rect.height - 44) / 2 + 'px';
      const left = (win.getComputedStyle(button).direction === 'rtl' ? rect.left - parent.left : rect.right - parent.left - 44) + 'px';
      if (wheel.style.getPropertyValue('--vualtoo-mobile-wheel-top') !== top) wheel.style.setProperty('--vualtoo-mobile-wheel-top', top);
      if (wheel.style.getPropertyValue('--vualtoo-mobile-wheel-left') !== left) wheel.style.setProperty('--vualtoo-mobile-wheel-left', left);
    }
    const visible = narrow.matches && bar && win.getComputedStyle(bar).display !== 'none';
    if (visible) {
      root.toggleAttribute('data-vualtoo-mobile-compact', bar.scrollHeight > bar.clientHeight + 1);
      const height = bar.offsetHeight + 'px';
      if (root.style.getPropertyValue('--vualtoo-mobile-height') !== height) root.style.setProperty('--vualtoo-mobile-height', height);
      if (!root.hasAttribute('data-vualtoo-mobile-open')) root.setAttribute('data-vualtoo-mobile-open', '');
    } else {
      root.removeAttribute('data-vualtoo-mobile-compact');
      root.removeAttribute('data-vualtoo-mobile-open');
      root.style.removeProperty('--vualtoo-mobile-height');
    }
    updateReadingPositions(visible, mode);
    updateHelp();
  }
  function canMoveLoupe(target) {
    return narrow.matches && bar?.dataset.vualtooMode === 'full' && win.Watoo?.loupeOn
      && !doc.body.classList.contains('vualtoo-help-open')
      && !doc.getElementById('vualtoo-reading-settings')
      && !target.closest?.('#vualtoo-bar,[data-vualtoo-ui],#vualtoo-aria-overlay,a,button,input,textarea,select,summary,[contenteditable]');
  }
  // Installed before modal and native handlers so the focused help rail
  // receives its arrow keys without changing other keyboard commands.
  listen(doc, 'keydown', event => {
    if (event.target !== helpRail || !helpPanel) return;
    const actions = { ArrowDown: helpPanel.scrollTop + 40, ArrowUp: helpPanel.scrollTop - 40,
      PageDown: helpPanel.scrollTop + helpPanel.clientHeight * .9, PageUp: helpPanel.scrollTop - helpPanel.clientHeight * .9,
      Home: 0, End: helpPanel.scrollHeight };
    if (!(event.key in actions)) return;
    event.preventDefault(); event.stopImmediatePropagation(); helpPanel.scrollTop = actions[event.key]; schedule();
  }, true);
  // A tap generates a click only after a completed touch gesture, unlike a pan.
  // Reuse the native cell list and highlight; links and inputs retain their click.
  listen(doc, 'click', event => {
    if (!narrow.matches || bar?.dataset.vualtooMode !== 'light' || !win.WatooState?.tableFocus
      || doc.body.classList.contains('vualtoo-help-open') || doc.getElementById('vualtoo-reading-settings')) return;
    const cell = event.target.closest?.('td,th,[role="cell"],[role="gridcell"],[role="rowheader"],[role="columnheader"]');
    if (!cell || cell.closest('#vualtoo-bar,[data-vualtoo-ui]')) return;
    const index = win.WatooTableCellList?.findIndex(item => item.e === cell);
    if (index >= 0 && typeof win.WatooTableGo === 'function') win.WatooTableGo(index);
  }, true);
  listen(doc, 'touchstart', event => {
    loupeTouch = event.touches.length === 1 && canMoveLoupe(event.target) ? event.touches[0].identifier : null;
  }, { passive: true, capture: true });
  listen(doc, 'touchmove', event => {
    if (loupeTouch === null || event.touches.length !== 1 || !canMoveLoupe(event.target)) { loupeTouch = null; return; }
    const touch = [...event.touches].find(value => value.identifier === loupeTouch);
    if (!touch) return;
    if (event.cancelable) event.preventDefault();
    win.Watoo.moveLoupeTo(touch.clientX, touch.clientY);
  }, { passive: false, capture: true });
  for (const type of ['touchend', 'touchcancel']) listen(doc, type, () => { loupeTouch = null; }, { passive: true, capture: true });
  const bodyChanges = new NativeMutationObserver(schedule);
  bodyChanges.observe(doc.body, { childList: true, attributes: true, attributeFilter: ['class'] });
  listen(doc, 'vualtoo-change', schedule);
  listen(doc, 'scroll', schedule, { passive: true, capture: true });
  listen(doc, 'load', schedule, { capture: true });
  listen(narrow, 'change', schedule);
  listen(win, 'resize', schedule);
  listen(win.visualViewport, 'resize', schedule);
  listen(win.visualViewport, 'scroll', schedule);
  schedule();
  function beforeEngineChange() {
    cancelFrame(frame); frame = 0; loupeTouch = null;
    bar?.removeEventListener('scroll', schedule);
    dimensions.disconnect(); controls.disconnect(); bar = null;
    readingChanges.disconnect(); readingDimensions.disconnect(); readingScroller = null;
    for (const [element, record] of readingPositions) restoreReadingPosition(element, record);
    for (const [button] of padded) padding(button, false);
    clearHelp();
    for (const name of rootAttributes.slice(1)) root.removeAttribute(name);
    root.style.removeProperty('--vualtoo-mobile-height');
  }
  return {
    refresh: schedule, beforeEngineChange,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      beforeEngineChange(); bodyChanges.disconnect();
      for (const [target, type, callback, options] of listeners) target.removeEventListener(type, callback, options);
      for (const [name, value] of savedAttributes) {
        if (value === null) root.removeAttribute(name); else root.setAttribute(name, value);
      }
      for (const [name, value, priority] of savedProperties) {
        if (value) root.style.setProperty(name, value, priority); else root.style.removeProperty(name);
      }
    }
  };
}
