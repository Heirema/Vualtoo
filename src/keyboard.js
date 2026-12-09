/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import { resolveLanguage, translate } from './i18n.js';

const commandKeys = [
  ['O', 'vualtoo-switch', 'toggle'], ['Y', 'vualtoo-bar-style', 'style.title'],
  ['+', 'vualtoo-a-plus', 'tool.zoomIn'], ['-', 'vualtoo-a-moins', 'tool.zoomOut'],
  ['G', 'vualtoo-bold', 'tool.bold'], ['P', 'vualtoo-font', 'tool.font'],
  ['I', 'vualtoo-line', 'tool.line'], ['U', 'vualtoo-uppercase', 'tool.uppercase'],
  ['M', 'vualtoo-maskbtn', 'tool.mask'], ['C', 'vualtoo-column', 'tool.column'],
  ['R', 'ruler', 'tool.ruler'], ['L', 'zebra', 'tool.zebra'],
  ['K', 'vualtoo-focusbtn', 'tool.focus'], ['D', 'vualtoo-scrollbar', 'tool.scroll'],
  ['V', 'vualtoo-loupe', 'tool.magnifier'], ['T', 'vualtoo-table-focus', 'tool.tableFocus'],
  ['H', 'help', 'tool.help'], ['N', 'vualtoo-normal', 'tool.normal'], ['X', 'vualtoo-close', 'tool.close'],
  ['Q', 'texte', 'tab.text'], ['A', 'affichage', 'tab.display'], ['E', 'lecture', 'tab.reading'],
  ['S', 'navigation', 'tab.navigation'], ['J', 'outils', 'tab.tools'],
  ['1', 'contrast1', 'tool.contrastLight'], ['2', 'vualtoo-medium', 'tool.contrastMedium'], ['3', 'vualtoo-dark', 'tool.contrastDark'],
  ['7', 'image0', 'images.normal'], ['8', 'image1', 'images.frame'], ['9', 'image2', 'images.filter']
];
const words = {
  shortcuts: ['Raccourcis', 'Shortcuts', 'Tastenkürzel', 'Atajos', 'الاختصارات'],
  help: ['Aide', 'Help', 'Hilfe', 'Ayuda', 'المساعدة'],
  key: ['Touches', 'Keys', 'Tasten', 'Teclas', 'المفاتيح'],
  command: ['Commande', 'Command', 'Befehl', 'Comando', 'الأمر'],
  intro: ['Les commandes agissent lorsque la barre est ouverte et la fonction disponible. Les champs de saisie et AltGr sont préservés.', 'Commands work when the toolbar is open and the function is available. Text fields and AltGr are left unchanged.', 'Befehle wirken bei geöffneter Leiste und verfügbarer Funktion. Eingabefelder und AltGr bleiben unverändert.', 'Los comandos funcionan con la barra abierta y la función disponible. Se respetan los campos de texto y AltGr.', 'تعمل الأوامر عندما يكون الشريط مفتوحا وتكون الوظيفة متاحة. لا تتأثر حقول الإدخال ومفتاح AltGr.'],
  settingsRuler: ['Réglages de la règle (règle active)', 'Ruler settings (ruler active)', 'Linealeinstellungen (Lineal aktiv)', 'Ajustes de la regla (regla activa)', 'إعدادات المسطرة (عند تفعيلها)'],
  settingsMask: ['Réglages du masque (masque actif)', 'Mask settings (mask active)', 'Maskeneinstellungen (Maske aktiv)', 'Ajustes de la máscara (máscara activa)', 'إعدادات القناع (عند تفعيله)'],
  contrast: ['Faire défiler les contrastes', 'Cycle contrast', 'Kontraste durchschalten', 'Alternar contrastes', 'التنقل بين أوضاع التباين'],
  images: ['Contraste actif requis.', 'Requires active contrast.', 'Aktiver Kontrast erforderlich.', 'Requiere un contraste activo.', 'يتطلب تباينا نشطا.'],
  reopen: ['Rouvrir la barre (secours natif)', 'Reopen toolbar (native rescue)', 'Leiste erneut öffnen (Notfalltaste)', 'Reabrir la barra (rescate nativo)', 'إعادة فتح الشريط (استعادة أصلية)'],
  reset: ['Réinitialiser les aides (secours)', 'Reset aids (rescue)', 'Hilfen zurücksetzen (Notfalltaste)', 'Restablecer ayudas (rescate)', 'إعادة ضبط وسائل المساعدة (استعادة)'],
  escape: ['Fermer la popup, l’aide ou quitter la dernière aide compatible', 'Close settings, help or the last compatible aid', 'Einstellungen, Hilfe oder letzte kompatible Hilfe schließen', 'Cerrar los ajustes, la ayuda o la última ayuda compatible', 'إغلاق الإعدادات أو المساعدة أو آخر وسيلة مساعدة متوافقة'],
  movement: ['Déplacement natif des aides de lecture et du parcours des tables ; les flèches règlent la jauge dans une popup.', 'Native reading-aid and table movement; arrows adjust the slider inside settings.', 'Native Bewegung der Lesehilfen und Tabellen; in den Einstellungen ändern Pfeiltasten den Regler.', 'Movimiento nativo de las ayudas y las tablas; en los ajustes, las flechas cambian el control.', 'الحركة الأصلية لوسائل القراءة والجداول؛ تضبط الأسهم شريط التمرير داخل الإعدادات.'],
  arrows: ['Flèches', 'Arrow keys', 'Pfeiltasten', 'Flechas', 'مفاتيح الأسهم']
};
const tabNames = new Set(['texte', 'affichage', 'lecture', 'navigation', 'outils']);
const general = new Set(['vualtoo-switch', 'vualtoo-normal', 'vualtoo-close', 'help']);
const combination = key => `Ctrl + Alt + Shift + ${key}`;
const ariaCombination = key => `Control+Alt+Shift+${key === '+' ? 'Plus' : key === '-' ? 'Minus' : key}`;

// This manager lives outside RuntimeScope so its capture listener always runs
// before the native engines, including after a Full/Light switch.
export function installKeyboard(doc, api, hooks = {}) {
  const win = doc.defaultView;
  let destroyed = false, started = false, help = null, wasHelpOpen = false, previousFocus = null;
  const hints = new Map();
  const language = () => resolveLanguage(hooks.getLanguage?.() || doc.documentElement.lang);
  const word = key => words[key][['fr', 'en', 'de', 'es', 'ar'].indexOf(language())];
  const t = key => translate(language(), key);
  const q = id => doc.getElementById(id);
  const bar = () => q('vualtoo-bar');
  const mode = () => bar()?.dataset.vualtooMode || (q('panel-texte') ? 'full' : 'light');
  const enabled = () => mode() === 'full' ? !doc.body.classList.contains('vualtoo-disabled') : !!q('vualtoo-switch')?.classList.contains('active');
  const open = () => !!bar() && win.getComputedStyle(bar()).display !== 'none';
  const settingsOpen = () => !!hooks.readingSettings?.isOpen();
  const helpOpen = () => doc.body.classList.contains('vualtoo-help-open');

  function target(id, anyImage = false) {
    if (id === 'ruler') return q(mode() === 'full' ? 'vualtoo-ruler' : 'vualtoo-ruler-btn');
    if (id === 'zebra') return q(mode() === 'full' ? 'vualtoo-zebra' : 'vualtoo-zebra-btn');
    if (id === 'help') return q(mode() === 'full' ? 'vualtoo-aide' : 'vualtoo-help-btn');
    if (tabNames.has(id)) return bar()?.querySelector(`.vualtoo-tab[data-panel="${id}"]`);
    if (id === 'contrast1') return q(mode() === 'full' ? 'vualtoo-light' : 'vualtoo-contrast');
    if (id.startsWith('image')) {
      const imageMode = id.slice(-1);
      if (anyImage) return bar()?.querySelector(`.vualtoo-img-option[id$="-${imageMode}"]`);
      return bar()?.querySelector(`.vualtoo-image-options[aria-hidden="false"] .vualtoo-img-option[id$="-${imageMode}"]`);
    }
    return q(id);
  }
  function available(element, ignorePanel = true) {
    if (!element || !bar()?.contains(element)) return false;
    for (let node = element; node; node = node.parentElement) {
      if (node.hidden || node.inert || node.disabled || node.getAttribute('aria-hidden') === 'true' || node.getAttribute('aria-disabled') === 'true') return false;
      const style = win.getComputedStyle(node);
      if (style.visibility === 'hidden' || style.visibility === 'collapse' || (style.display === 'none' && !(ignorePanel && node.classList.contains('vualtoo-panel')))) return false;
      if (node === bar()) break;
    }
    return true;
  }
  function exists(id) {
    const element = target(id, true);
    // Image choices remain documented before a contrast is activated. The
    // action itself still requires a genuinely available native image button.
    return !!element && !element.hidden;
  }
  function label(id, key) {
    if (id === 'vualtoo-switch') return `${t('tool.on')} / ${t('tool.off')}`;
    if (id === 'vualtoo-bar-style') return translate(language(), 'help.styleLabel');
    if (id === 'contrast1' && mode() === 'light') return word('contrast');
    return t(key);
  }
  function reveal(element) {
    const panel = element.closest('.vualtoo-panel');
    if (panel && !panel.classList.contains('active')) {
      bar().querySelector(`.vualtoo-tab[data-panel="${panel.id.slice(6)}"]`)?.click();
    }
  }
  function stripHint(title, hint) {
    const suffix = hint ? ` (${hint})` : '';
    return suffix && title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
  }
  function hint(element, display, aria) {
    if (!element) return;
    if (!hints.has(element)) hints.set(element, { aria: element.getAttribute('aria-keyshortcuts'), hint: element.getAttribute('data-vualtoo-shortcut-hint') });
    const base = stripHint(element.getAttribute('title') || '', element.getAttribute('data-vualtoo-shortcut-hint'));
    set(element, 'data-vualtoo-shortcut-hint', display);
    set(element, 'aria-keyshortcuts', aria);
    set(element, 'title', `${base}${base ? ' ' : ''}(${display})`);
  }
  function restoreHints() {
    for (const [element, original] of hints) {
      const title = stripHint(element.getAttribute('title') || '', element.getAttribute('data-vualtoo-shortcut-hint'));
      if (title) element.setAttribute('title', title); else element.removeAttribute('title');
      for (const [name, value] of [['aria-keyshortcuts', original.aria], ['data-vualtoo-shortcut-hint', original.hint]]) {
        if (value === null) element.removeAttribute(name); else element.setAttribute(name, value);
      }
      for (const [name, value] of original.switchAttributes || []) {
        if (value === null) element.removeAttribute(name); else element.setAttribute(name, value);
      }
    }
    hints.clear();
  }
  function set(element, name, value) {
    if (element.getAttribute(name) !== value) element.setAttribute(name, value);
  }
  function text(element, value) { if (element.textContent !== value) element.textContent = value; }
  function node(tag, id) { const element = doc.createElement(tag); if (id) element.id = id; return element; }
  function selectHelp(index, focus = false) {
    if (!help) return;
    help.selected = index;
    help.tabs.forEach((tab, position) => {
      set(tab, 'aria-selected', String(position === index)); tab.tabIndex = position === index ? 0 : -1;
      help.panels[position].hidden = position !== index;
    });
    if (focus) help.tabs[index].focus();
  }
  function ensureHelp() {
    const box = q('vualtoo-help-box'), content = q('vualtoo-help-content');
    if (!box || !content) return;
    if (help?.box === box) return;
    const tabs = node('div', 'vualtoo-help-tabs'); tabs.dataset.vualtooUi = 'keyboard-help';
    set(tabs, 'role', 'tablist');
    const infoTab = node('button', 'vualtoo-help-info-tab'), shortcutsTab = node('button', 'vualtoo-help-shortcuts-tab');
    const shortcuts = node('div', 'vualtoo-help-shortcuts'); shortcuts.dataset.vualtooUi = 'keyboard-help';
    const originalAttributes = ['role', 'aria-labelledby', 'tabindex', 'hidden'].map(name => [name, content.getAttribute(name)]);
    for (const [tab, panel] of [[infoTab, content], [shortcutsTab, shortcuts]]) {
      tab.type = 'button'; set(tab, 'role', 'tab'); set(tab, 'aria-controls', panel.id);
      set(panel, 'role', 'tabpanel'); set(panel, 'aria-labelledby', tab.id); panel.tabIndex = 0;
      tabs.append(tab);
    }
    box.insertBefore(tabs, content); content.after(shortcuts); box.classList.add('vualtoo-keyboard-help');
    help = { box, content, tabs: [infoTab, shortcutsTab], panels: [content, shortcuts], container: tabs, selected: 0, signature: '', originalAttributes };
    infoTab.addEventListener('click', () => selectHelp(0)); shortcutsTab.addEventListener('click', () => selectHelp(1));
    selectHelp(0);
  }
  function rows() {
    const result = commandKeys.filter(([, id]) => exists(id)).map(([key, id, labelKey]) => ({ keys: combination(key), label: label(id, labelKey), note: id.startsWith('image') ? word('images') : '' }));
    if (exists('ruler')) result.push({ keys: 'Ctrl + Alt + R', label: word('settingsRuler') });
    if (exists('vualtoo-maskbtn')) result.push({ keys: 'Ctrl + Alt + M', label: word('settingsMask') });
    result.push({ keys: combination('B'), label: word('reopen') }, { keys: combination('W'), label: word('reset') }, { keys: 'Escape', label: word('escape') }, { keys: word('arrows'), label: word('movement') });
    return result;
  }
  function refreshHelp() {
    ensureHelp(); if (!help) return;
    const languageCode = language(), shortcuts = help.panels[1];
    text(help.tabs[0], word('help')); text(help.tabs[1], word('shortcuts'));
    set(help.container, 'aria-label', word('help'));
    set(shortcuts, 'lang', languageCode); set(shortcuts, 'dir', languageCode === 'ar' ? 'rtl' : 'ltr');
    const list = rows(), signature = JSON.stringify([languageCode, mode(), list]);
    if (help.signature !== signature) {
      help.signature = signature;
      const intro = node('p'); intro.textContent = word('intro');
      const table = node('table'), head = node('thead'), header = node('tr'), body = node('tbody');
      for (const label of [word('key'), word('command')]) { const cell = node('th'); cell.scope = 'col'; cell.textContent = label; header.append(cell); }
      head.append(header); table.append(head, body);
      for (const row of list) {
        const tr = node('tr'), keys = node('td'), command = node('td'), key = node('kbd');
        key.dir = 'ltr'; key.textContent = row.keys; keys.append(key); command.textContent = row.label;
        if (row.note) { const note = node('small'); note.textContent = row.note; command.append(note); }
        tr.append(keys, command); body.append(tr);
      }
      shortcuts.replaceChildren(intro, table);
    }
    const visible = helpOpen();
    if (visible && !wasHelpOpen) {
      previousFocus = doc.activeElement;
      selectHelp(0, true);
    } else if (!visible && wasHelpOpen && help.box.contains(doc.activeElement)) {
      if (previousFocus?.isConnected) previousFocus.focus();
    }
    wasHelpOpen = visible;
  }
  const observer = new win.MutationObserver(records => {
    if (records.some(record => record.target === doc.body || record.target.closest?.('#vualtoo-bar,#vualtoo-help-overlay'))) refresh();
  });
  function refresh() {
    if (destroyed || !bar()) return;
    if (!started) { observer.observe(doc.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'disabled', 'data-vualtoo-mode'] }); started = true; }
    for (const [key, id] of commandKeys) {
      if (!exists(id)) continue;
      if (id.startsWith('image')) {
        for (const element of bar().querySelectorAll(`.vualtoo-img-option[id$="-${id.slice(-1)}"]`)) hint(element, combination(key), ariaCombination(key));
      } else hint(target(id), combination(key), ariaCombination(key));
    }
    hint(q('vualtoo-ruler-settings'), 'Ctrl + Alt + R', 'Control+Alt+R');
    hint(q('vualtoo-mask-settings'), 'Ctrl + Alt + M', 'Control+Alt+M');
    const switchElement = q('vualtoo-switch');
    if (switchElement) {
      const record = hints.get(switchElement);
      if (!record.switchAttributes) record.switchAttributes = ['role', 'tabindex', 'aria-checked'].map(name => [name, switchElement.getAttribute(name)]);
      set(switchElement, 'role', 'switch'); set(switchElement, 'tabindex', '0'); set(switchElement, 'aria-checked', String(enabled()));
    }
    refreshHelp(); observer.takeRecords();
  }
  function editable(event) {
    const element = event.composedPath?.().find(item => item?.nodeType === 1) || event.target;
    return !!(element?.isContentEditable || element?.closest?.('input,textarea,select,[role="textbox"],[role="combobox"]'));
  }
  function normalizedKey(event) {
    const key = event.key || '';
    if (/^[a-z]$/i.test(key)) return key.toUpperCase();
    if (/^[0-9+-]$/.test(key)) return key;
    const code = event.code || '';
    if (/^Key[A-Z]$/.test(code)) return code.slice(3);
    if (/^(Digit|Numpad)[0-9]$/.test(code)) return code.slice(-1);
    if (['Equal', 'NumpadAdd'].includes(code)) return '+';
    if (['Minus', 'NumpadSubtract'].includes(code)) return '-';
    return '';
  }
  function onKeydown(event) {
    if (destroyed || event.defaultPrevented || event.repeat || event.isComposing || event.metaKey || event.getModifierState?.('AltGraph')) return;
    const emergencyW = event.ctrlKey && event.altKey && event.shiftKey && (/^w$/i.test(event.key || '') || event.code === 'KeyW');
    if (emergencyW && settingsOpen()) {
      const fromSettings = q('vualtoo-reading-settings')?.contains(event.target);
      if (fromSettings || !editable(event)) {
        hooks.readingSettings.close();
        // Native keyboard rescue ignores input targets, and Full contains two
        // historic listener families. Invoke the existing rescue command once
        // after closing settings; the original event never reaches either.
        event.preventDefault(); event.stopImmediatePropagation();
        if (hooks.resetAids) hooks.resetAids(); else win.WatooV4ResetSecu?.();
        return;
      }
    }
    if (editable(event)) return;
    if (helpOpen() && help && help.box.contains(event.target) && !event.ctrlKey && !event.altKey) {
      const index = help.tabs.indexOf(event.target);
      const next = event.key === 'Home' && index >= 0 ? 0 : event.key === 'End' && index >= 0 ? 1 : /^(ArrowLeft|ArrowRight)$/.test(event.key) && index >= 0 ? (index + 1) % 2 : undefined;
      if (next !== undefined) { event.preventDefault(); event.stopImmediatePropagation(); selectHelp(next, true); return; }
      if (event.key === 'Tab') {
        const focusable = [...help.box.querySelectorAll('button,[tabindex]')].filter(element => element.tabIndex >= 0 && !element.disabled && element.getClientRects().length);
        const first = focusable[0], last = focusable.at(-1);
        if (event.shiftKey && event.target === first || !event.shiftKey && event.target === last) {
          event.preventDefault(); (event.shiftKey ? last : first)?.focus();
        }
        event.stopImmediatePropagation(); return;
      }
      if (/^Arrow(Up|Down|Left|Right)$/.test(event.key)) { event.stopImmediatePropagation(); return; }
    }
    if (event.target === q('vualtoo-switch') && open() && !settingsOpen() && !helpOpen() && !event.ctrlKey && !event.altKey && ['Enter', ' '].includes(event.key)) {
      event.preventDefault(); event.stopImmediatePropagation(); event.target.click(); refresh(); return;
    }
    if (!event.ctrlKey || !event.altKey) return;
    // The native engines accept either key or code for B/W. Reserve both,
    // including the physical W key producing Z on an AZERTY keyboard.
    const nativeKey = event.shiftKey && (/^[bw]$/i.test(event.key || '') || ['KeyB', 'KeyW'].includes(event.code));
    if (nativeKey) return;
    if (!open() || settingsOpen() || helpOpen() || doc.body.classList.contains('vualtoo-aria-open')) return;
    const key = normalizedKey(event);
    if (!event.shiftKey) {
      const kind = key === 'R' ? 'ruler' : key === 'M' && mode() === 'full' ? 'mask' : null;
      const active = kind === 'ruler' ? target('ruler')?.classList.contains('active') : kind === 'mask' && q('vualtoo-maskbtn')?.classList.contains('active');
      if (!kind || !active || !enabled() || !hooks.readingSettings?.open) return;
      event.preventDefault(); event.stopImmediatePropagation(); hooks.readingSettings.open(kind); return;
    }
    const command = commandKeys.find(([candidate]) => candidate === key);
    if (!command) return;
    const id = command[1], element = target(id);
    if ((!enabled() && !general.has(id)) || !available(element)) return;
    reveal(element); if (!available(element, false)) return;
    event.preventDefault(); event.stopImmediatePropagation(); element.click(); refresh();
  }
  doc.addEventListener('keydown', onKeydown, true);
  function beforeEngineChange() {
    observer.disconnect(); started = false; restoreHints();
    if (help) {
      help.container.remove(); help.panels[1].remove(); help.box.classList.remove('vualtoo-keyboard-help');
      for (const [name, value] of help.originalAttributes) {
        if (value === null) help.content.removeAttribute(name); else help.content.setAttribute(name, value);
      }
    }
    help = null; wasHelpOpen = false; previousFocus = null;
  }
  return { refresh, beforeEngineChange, destroy() { if (destroyed) return; destroyed = true; beforeEngineChange(); doc.removeEventListener('keydown', onKeydown, true); } };
}
