/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
export const READING_DEFAULTS = Object.freeze({ rulerThickness: 1, rulerColor: 1, maskHeight: 1, maskColor: 0 });
export const READING_FIELDS = Object.freeze(Object.keys(READING_DEFAULTS));

const READING_TEXT = {
  fr: { ruler: 'Réglages de la règle', mask: 'Réglages du masque', thickness: 'Épaisseur', height: 'Hauteur', color: 'Couleur', fill: 'Fond de la fenêtre', close: 'Fermer les réglages', colors: ['Noir', 'Bleu', 'Ambre', 'Blanc, repère sombre'], fills: ['Transparent', 'Ambre léger', 'Bleu léger', 'Sépia léger'] },
  en: { ruler: 'Ruler settings', mask: 'Mask settings', thickness: 'Thickness', height: 'Height', color: 'Colour', fill: 'Window fill', close: 'Close settings', colors: ['Black', 'Blue', 'Amber', 'White, dark outline'], fills: ['Transparent', 'Light amber', 'Light blue', 'Light sepia'] },
  de: { ruler: 'Leselineal einstellen', mask: 'Lesemaske einstellen', thickness: 'Stärke', height: 'Höhe', color: 'Farbe', fill: 'Fensterfüllung', close: 'Einstellungen schließen', colors: ['Schwarz', 'Blau', 'Bernstein', 'Weiß mit dunkler Kontur'], fills: ['Transparent', 'Helles Bernstein', 'Hellblau', 'Helles Sepia'] },
  es: { ruler: 'Ajustes de la regla', mask: 'Ajustes de la máscara', thickness: 'Grosor', height: 'Altura', color: 'Color', fill: 'Fondo de la ventana', close: 'Cerrar ajustes', colors: ['Negro', 'Azul', 'Ámbar', 'Blanco con borde oscuro'], fills: ['Transparente', 'Ámbar claro', 'Azul claro', 'Sepia claro'] },
  ar: { ruler: 'إعدادات مسطرة القراءة', mask: 'إعدادات قناع القراءة', thickness: 'السُمك', height: 'الارتفاع', color: 'اللون', fill: 'خلفية النافذة', close: 'إغلاق الإعدادات', colors: ['أسود', 'أزرق', 'كهرماني', 'أبيض بإطار داكن'], fills: ['شفاف', 'كهرماني فاتح', 'أزرق فاتح', 'بني فاتح'] }
};
const READING_FULL_THICKNESS = [2, 4, 6, 8];
const READING_LIGHT_THICKNESS = [2, 5, 8, 12];
const READING_MASK_HEIGHTS = [70, 110, 160, 220];
const READING_MASK_FILLS = ['transparent', 'rgba(255, 191, 0, .12)', 'rgba(0, 95, 204, .12)', 'rgba(151, 109, 60, .12)'];
const READING_GEAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m10 2-.6 2.5-2 .9L5 4.7 2.7 8.5l1.9 1.8-.2 2.2-2 1.7 2.2 3.9 2.5-.7 1.8 1.2.3 2.6 4.5.2.6-2.5 2-.9 2.4.7 2.3-3.8-1.9-1.8.2-2.2 2-1.7-2.2-3.9-2.5.7-1.8-1.2-.3-2.6Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3.1" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

// This controller belongs to the Vualtoo instance, outside the native scope.
// Its capture handlers must be registered before either native engine starts.
export function createReadingSettings(doc, hooks) {
  const win = doc.defaultView;
  let bar = null, popup = null, dimmer = null, editing = null, destroyed = false, frozen = null;
  const wheels = new Map(), paddedButtons = new Map(), savedStyles = new Map(), inertElements = new Map(), wrapped = [];
  const state = () => hooks.getState();
  const language = () => {
    const value = String(hooks.getLanguage() || 'fr').toLowerCase().split(/[-_]/)[0];
    return READING_TEXT[value] ? value : 'fr';
  };
  const text = () => READING_TEXT[language()];
  const preferences = () => {
    const config = hooks.getConfiguration();
    return Object.fromEntries(READING_FIELDS.map(key => [key, Number.isInteger(config?.[key]) && config[key] >= 0 && config[key] <= 3 ? config[key] : READING_DEFAULTS[key]]));
  };
  const aid = type => doc.getElementById(type === 'mask' ? 'vualtoo-reading-mask' : state().mode === 'full' ? 'vualtoo-reading-ruler' : 'vualtoo-ruler');
  const available = type => {
    const current = state();
    return !destroyed && current.enabled && current.opened && (type === 'ruler' || type === 'mask' && current.mode === 'full') && (current[type] ?? doc.body.classList.contains(type === 'mask' ? 'vualtoo-mask-active' : 'vualtoo-ruler-active'));
  };
  function style(element, property, value) {
    if (!element) return;
    let saved = savedStyles.get(element);
    if (!saved) { saved = new Map(); savedStyles.set(element, saved); }
    if (!saved.has(property)) saved.set(property, [element.style.getPropertyValue(property), element.style.getPropertyPriority(property)]);
    if (value === null) {
      const [original, priority] = saved.get(property);
      if (original) element.style.setProperty(property, original, priority); else element.style.removeProperty(property);
    } else element.style.setProperty(property, value, 'important');
  }
  function applyAppearance() {
    const prefs = preferences(), full = state().mode === 'full', ruler = aid('ruler');
    const colors = ['#000', full ? '#005fcc' : '#0057ff', '#b36b00', '#fff'];
    if (ruler) {
      if (full) {
        style(ruler, 'height', prefs.rulerThickness === 1 ? null : READING_FULL_THICKNESS[prefs.rulerThickness] + 'px');
        style(ruler, 'background', prefs.rulerColor === 1 ? null : colors[prefs.rulerColor]);
        style(ruler, 'box-shadow', prefs.rulerColor === 3 ? '0 0 0 1px #222' : 'none');
      } else {
        style(ruler, 'border-top-width', prefs.rulerThickness === 1 ? null : READING_LIGHT_THICKNESS[prefs.rulerThickness] + 'px');
        style(ruler, 'border-bottom-width', '0px');
        style(ruler, 'border-top-color', prefs.rulerColor === 1 ? null : colors[prefs.rulerColor]);
        style(ruler, 'box-shadow', prefs.rulerColor === 3 ? '0 0 0 1px #222' : 'none');
      }
    }
    if (full) {
      const mask = aid('mask');
      const top = state().opened ? (doc.getElementById('vualtoo-bar')?.offsetHeight || 0) + 8 : 8;
      // The native window has two 4px borders and keeps 8px below it.
      const height = Math.min(READING_MASK_HEIGHTS[prefs.maskHeight], Math.max(0, win.innerHeight - top - 16));
      const nativeHeight = prefs.maskHeight === 1 && height === 110;
      style(mask, 'height', nativeHeight ? null : height + 'px');
      style(mask, 'box-sizing', nativeHeight ? null : 'content-box');
      style(mask, 'background-color', prefs.maskColor === 0 ? null : READING_MASK_FILLS[prefs.maskColor]);
    }
  }
  function installPositionHooks() {
    if (state().mode !== 'full' || !win.Watoo) return;
    for (const key of ['positionMask', 'positionRuler', 'toolPositionRuler']) {
      const object = win.Watoo, original = object[key];
      if (typeof original !== 'function' || wrapped.some(item => item.wrapper === original)) continue;
      const wrapper = function (y, ...args) {
        applyAppearance();
        if (frozen) y = key === 'positionMask' ? frozen.mask : frozen.ruler;
        return original.call(this, y, ...args);
      };
      object[key] = wrapper; wrapped.push({ object, key, original, wrapper });
    }
  }
  function padButton(button, enabled) {
    if (enabled) {
      if (!paddedButtons.has(button)) paddedButtons.set(button, [button.style.getPropertyValue('padding-inline-end'), button.style.getPropertyPriority('padding-inline-end')]);
      button.style.setProperty('padding-inline-end', '28px', 'important');
    } else if (paddedButtons.has(button)) {
      const [value, priority] = paddedButtons.get(button);
      if (value) button.style.setProperty('padding-inline-end', value, priority); else button.style.removeProperty('padding-inline-end');
      paddedButtons.delete(button);
    }
  }
  function updateWheels() {
    if (!bar) return;
    const ids = { ruler: state().mode === 'full' ? 'vualtoo-ruler' : 'vualtoo-ruler-btn', mask: 'vualtoo-maskbtn' };
    for (const type of ['ruler', 'mask']) {
      const button = doc.getElementById(ids[type]);
      if (!button || type === 'mask' && state().mode !== 'full') continue;
      let wheel = wheels.get(type);
      if (!wheel) {
        wheel = doc.createElement('button'); wheel.type = 'button'; wheel.id = `vualtoo-${type}-settings`;
        wheel.className = 'vualtoo-reading-wheel'; wheel.dataset.vualtooReadingSettings = type; wheel.dataset.vualtooUi = '';
        wheel.setAttribute('aria-haspopup', 'dialog'); wheel.setAttribute('aria-controls', 'vualtoo-reading-settings');
        wheel.innerHTML = READING_GEAR; wheel.addEventListener('click', () => open(type));
        bar.append(wheel); wheels.set(type, wheel);
      }
      const active = !!available(type);
      padButton(button, active);
      const rect = button.getBoundingClientRect(), barRect = bar.getBoundingClientRect();
      wheel.hidden = !active || !rect.width || !rect.height || win.getComputedStyle(button).visibility === 'hidden';
      wheel.disabled = !active;
      wheel.setAttribute('aria-expanded', String(editing === type));
      wheel.setAttribute('aria-label', text()[type]); wheel.title = text()[type]; wheel.lang = language();
      wheel.style.top = rect.top - barRect.top + Math.max(0, (rect.height - 20) / 2) + 'px';
      wheel.style.left = (language() === 'ar' ? rect.left - barRect.left + 3 : rect.right - barRect.left - 23) + 'px';
    }
  }
  function fieldText(key, value) {
    if (key === 'rulerThickness') return (state().mode === 'full' ? READING_FULL_THICKNESS : READING_LIGHT_THICKNESS)[value] + ' px';
    if (key === 'maskHeight') return READING_MASK_HEIGHTS[value] + ' px';
    return text()[key === 'rulerColor' ? 'colors' : 'fills'][value];
  }
  function renderPopup() {
    if (!popup) return;
    const t = text(), prefs = preferences();
    popup.dir = language() === 'ar' ? 'rtl' : 'ltr'; popup.lang = language();
    popup.querySelector('.vualtoo-reading-title').textContent = t[editing];
    for (const input of popup.querySelectorAll('input')) {
      const key = input.dataset.readingField;
      const label = key === 'rulerThickness' ? t.thickness : key === 'maskHeight' ? t.height : key === 'maskColor' ? t.fill : t.color;
      popup.querySelector(`label[for="${input.id}"]`).textContent = label;
      input.value = String(prefs[key]); input.setAttribute('aria-valuetext', fieldText(key, prefs[key]));
      popup.querySelector(`output[for="${input.id}"]`).textContent = fieldText(key, prefs[key]);
    }
    popup.querySelector('button').setAttribute('aria-label', t.close); popup.querySelector('button').title = t.close;
  }
  function open(type) {
    if (!['ruler', 'mask'].includes(type) || !available(type)) return false;
    if (popup) close(false);
    if (state().mode === 'full' && typeof win.Watoo?.setPanel === 'function') win.Watoo.setPanel('lecture');
    refresh();
    if (!bar) return false;
    editing = type;
    const ruler = aid('ruler'), mask = aid('mask');
    frozen = { ruler: ruler?.getBoundingClientRect().top, mask: mask ? mask.getBoundingClientRect().top + mask.getBoundingClientRect().height / 2 : undefined };
    dimmer = doc.createElement('div'); dimmer.className = 'vualtoo-reading-dimmer'; dimmer.dataset.vualtooUi = ''; dimmer.setAttribute('aria-hidden', 'true');
    popup = doc.createElement('div'); popup.id = 'vualtoo-reading-settings'; popup.dataset.vualtooUi = '';
    popup.setAttribute('role', 'dialog'); popup.setAttribute('aria-modal', 'true'); popup.setAttribute('aria-labelledby', 'vualtoo-reading-settings-title');
    const title = doc.createElement('strong'); title.id = 'vualtoo-reading-settings-title'; title.className = 'vualtoo-reading-title'; popup.append(title);
    for (const key of type === 'ruler' ? ['rulerThickness', 'rulerColor'] : ['maskHeight', 'maskColor']) {
      const control = doc.createElement('div'); control.className = 'vualtoo-reading-control';
      const input = doc.createElement('input'); input.type = 'range'; input.min = '0'; input.max = '3'; input.step = '1'; input.id = `vualtoo-reading-${key}`; input.dataset.readingField = key;
      const label = doc.createElement('label'); label.htmlFor = input.id;
      const output = doc.createElement('output'); output.htmlFor = input.id; output.setAttribute('aria-live', 'polite');
      const stops = doc.createElement('div'); stops.className = 'vualtoo-reading-stops'; stops.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 4; i++) stops.append(doc.createElement('span'));
      input.addEventListener('input', () => {
        const activePopup = popup, position = frozen;
        hooks.onChange({ [key]: Number(input.value) });
        refresh();
        if (popup === activePopup && frozen === position && position && available(type) && state().mode === 'full' && type === 'mask' && typeof win.Watoo?.positionMask === 'function') {
          win.Watoo.positionMask(position.mask);
        }
      });
      control.append(label, output, input, stops); popup.append(control);
    }
    const closeButton = doc.createElement('button'); closeButton.type = 'button'; closeButton.id = 'vualtoo-reading-settings-close'; closeButton.textContent = '×'; closeButton.addEventListener('click', () => close()); popup.append(closeButton);
    bar.append(dimmer, popup); bar.classList.add('vualtoo-reading-editing');
    renderPopup(); popup.querySelector('input').focus({ preventScroll: true });
    for (const child of bar.children) if (child !== popup && child !== dimmer) { inertElements.set(child, child.inert); child.inert = true; }
    updateWheels();
    return true;
  }
  function close(restoreFocus = true) {
    const wheel = wheels.get(editing);
    editing = null; frozen = null;
    for (const [element, value] of inertElements) element.inert = value;
    inertElements.clear();
    popup?.remove(); dimmer?.remove(); popup = null; dimmer = null;
    bar?.classList.remove('vualtoo-reading-editing');
    updateWheels();
    if (restoreFocus && wheel?.isConnected && !wheel.hidden) wheel.focus({ preventScroll: true });
  }
  function refresh() {
    if (destroyed) return;
    const nextBar = doc.getElementById('vualtoo-bar');
    if (bar && bar !== nextBar) beforeEngineChange();
    bar = nextBar;
    if (!bar) return;
    if (editing && !available(editing)) close(false);
    applyAppearance(); installPositionHooks(); updateWheels(); renderPopup();
  }
  function beforeEngineChange() {
    close(false);
    for (const item of wrapped.reverse()) if (item.object[item.key] === item.wrapper) item.object[item.key] = item.original;
    wrapped.length = 0;
    for (const [button] of paddedButtons) padButton(button, false);
    for (const [element, properties] of savedStyles) for (const [property, [value, priority]] of properties) {
      if (value) element.style.setProperty(property, value, priority); else element.style.removeProperty(property);
    }
    savedStyles.clear();
    for (const wheel of wheels.values()) wheel.remove(); wheels.clear(); bar = null;
  }
  const rescue = e => e.ctrlKey && e.altKey && e.shiftKey && !e.getModifierState?.('AltGraph') && (/^(b|w)$/i.test(e.key) || /^Key[BW]$/.test(e.code));
  function keydown(e) {
    if (!popup || rescue(e)) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const controls = [...popup.querySelectorAll('input,button')], index = controls.indexOf(doc.activeElement);
      controls[(index + (e.shiftKey ? controls.length - 1 : 1)) % controls.length].focus({ preventScroll: true });
    }
  }
  function keyup(e) { if (popup && !rescue(e)) e.stopImmediatePropagation(); }
  function blockBar(e) { if (popup && bar?.contains(e.target) && !popup.contains(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); } }
  function freezeMovement(e) { if (popup || e.target.closest?.('[data-vualtoo-reading-settings]')) e.stopImmediatePropagation(); }
  function focusin(e) { if (popup && !popup.contains(e.target)) popup.querySelector('input').focus({ preventScroll: true }); }
  const listeners = [['keydown', keydown], ['keyup', keyup], ['click', blockBar], ['dblclick', blockBar], ['pointerdown', blockBar], ['mousedown', blockBar], ['mousemove', freezeMovement], ['pointermove', freezeMovement], ['touchmove', freezeMovement], ['focusin', focusin]];
  for (const [name, handler] of listeners) doc.addEventListener(name, handler, true);
  win.addEventListener('resize', refresh);
  return {
    refresh, open, close, isOpen: () => !!popup, beforeEngineChange,
    destroy() {
      if (destroyed) return;
      beforeEngineChange(); destroyed = true;
      for (const [name, handler] of listeners) doc.removeEventListener(name, handler, true);
      win.removeEventListener('resize', refresh);
    }
  };
}
