/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import { RuntimeScope } from './runtime-scope.js';
import { STORAGE_KEY, parseConfiguration, canonicalConfiguration, runtimeConfiguration, validationError } from './options.js';
import { resolveLanguage, createLocalization, helpMarkdown } from './i18n.js';
import { createLaunchers } from './launcher.js';
import { installAriaDiagnostic } from './aria-diagnostic.js';
import { installSelfTest } from './self-test.js';
import { createReadingSettings, READING_DEFAULTS, READING_FIELDS } from './reading-settings.js';
import { installKeyboard } from './keyboard.js';
import { acquireVualtooPresence } from './coexistence.js';
import { createMobileSupport } from './mobile.js';
import { createMagnifierPointer } from './magnifier-pointer.js';
import { resolveAutoMode, forgetAutoMode } from './auto-mode.js';

const instances = new WeakMap();
export async function createVualtoo(input = {}) {
  function validateOptions(options) {
    if (options.mode !== undefined && !['auto', 'light', 'full'].includes(options.mode)) throw validationError('mode');
    if (options.language !== undefined && typeof options.language !== 'string') throw validationError('language');
    if (options.persistence !== undefined && typeof options.persistence !== 'boolean') throw validationError('persistence');
    if (options.onConfigurationChange !== undefined && typeof options.onConfigurationChange !== 'function') throw validationError('callback');
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw validationError('object');
  const doc = input.document || document, win = doc.defaultView;
  if (instances.has(doc)) throw Object.assign(new Error('Vualtoo already exists in this document.'), { code: 'VUALTOO_ALREADY_INSTALLED' });
  if (!win.__VUALTOO_ENGINES) throw new Error('Vualtoo engines are unavailable.');
  const edition = typeof BUILD_EDITION === 'undefined' ? 'development' : BUILD_EDITION;
  validateOptions(input);
  for (const key of Object.keys(input)) {
    if (!['mode', 'language', 'persistence', 'configuration', 'onConfigurationChange', 'document'].includes(key)) throw validationError('unknownOption', key);
  }
  let stored;
  try { stored = JSON.parse(win.localStorage.getItem(STORAGE_KEY)); } catch { /* Optional local storage. */ }
  if (stored?.schema !== 'VUALTOO_PREFERENCES_V1' || stored.persistence !== true) stored = null;
  let savedConfiguration;
  try { if (stored) savedConfiguration = parseConfiguration(stored.configuration); } catch { stored = null; }
  const explicitConfiguration = input.configuration === undefined || input.configuration === '' ? null : parseConfiguration(input.configuration);
  const mayRestore = input.persistence !== false && !!stored;
  let requestedMode = input.mode ?? explicitConfiguration?.mode ?? (mayRestore ? stored.mode : null) ?? 'full';
  let language = resolveLanguage(input.language ?? (mayRestore ? stored.language : null) ?? doc.documentElement.lang ?? win.navigator.language);
  let persistence = input.persistence ?? mayRestore;
  validateOptions({ mode: requestedMode, language, persistence });
  if (!doc.body) throw new Error('Vualtoo requires a document body.');
  const presence = await acquireVualtooPresence(doc, { provider: 'site' });
  const rollback = [];
  let stopAttempt = () => {};
  try {
  let scope, sheet, help, localization, ariaDiagnostic, opened = false, destroyed = false, changing = false, transitionView = null;
  stopAttempt = () => { destroyed = true; changing = true; };
  let persistenceActive = false, notifying = false, onConfigurationChange = input.onConfigurationChange;
  let auditing = false, ariaAnnounced = false;
  let modeDetection = requestedMode === 'auto' ? resolveAutoMode(doc, { persistence }) : { branch: requestedMode, score: -1, forced: true };
  let mode = modeDetection.branch;
  let readingSettings, keyboard, mobile, magnifierPointer;
  let readingPreferences = { ...READING_DEFAULTS };
  let selfAnnounced = false;
  const fullOnly = ['bold', 'font', 'mask', 'column', 'focus', 'scrollbar', 'loupe', 'tab'];
  let fullPreferences = {}, deferredColumn = false;
  const host = doc.createElement('div'); host.dataset.vualtooHost = '';
  // Native opener helpers otherwise fall back to document.activeElement and
  // may hide a host field during programmatic opening without a placeholder.
  const neutralOpener = doc.createElement('button');
  for (const child of [...doc.body.childNodes]) {
    if (child.nodeType === 1 && (child.matches('script,style,link,[data-vualtoo-ui]') || child.id.startsWith('vualtoo-'))) continue;
    host.append(child);
  }
  doc.body.prepend(host);
  rollback.push(() => host.replaceWith(...host.childNodes));
  const installLaunchers = () => createLaunchers(doc, button => {
    if (!selfAnnounced) {
      selfAnnounced = true;
      win.console.info('Vualtoo - Self-diagnosis - Execute : VUALTOO_TEST.runActive()');
    }
    open(button);
  }, () => language, LAUNCHER_SVG);
  let launchers = installLaunchers();
  rollback.push(() => launchers.destroy());

  function nativeConfiguration() {
    return scope.run(() => mode === 'full' ? win.Watoo.getConfig() : JSON.parse(win.WatooGetConfigJSON()));
  }
  function currentConfiguration() {
    const actual = canonicalConfiguration(nativeConfiguration() || {}, mode);
    if (mode === 'full') {
      for (const key of fullOnly) fullPreferences[key] = key === 'column' && deferredColumn ? true : actual[key];
    }
    return { ...actual, ...fullPreferences, ...readingPreferences };
  }
  function getConfiguration() { return JSON.stringify(currentConfiguration()); }
  function getOptions() { return { mode: requestedMode, language, persistence, configuration: getConfiguration() }; }
  function isOpen() {
    const bar = doc.getElementById('vualtoo-bar');
    return !!bar && win.getComputedStyle(bar).display !== 'none';
  }
  function state() {
    opened = isOpen();
    return { ...canonicalConfiguration(nativeConfiguration() || {}, mode), ...readingPreferences, language, edition, opened, persistenceActive, options: getOptions() };
  }
  function view() {
    const scroller = mode === 'full' && isOpen() ? host : doc.scrollingElement;
    return { x: scroller.scrollLeft, y: scroller.scrollTop };
  }
  function restoreView(position) {
    const scroll = { left: position.x, top: position.y, behavior: 'instant' };
    if (mode === 'full' && isOpen()) host.scrollTo(scroll);
    else win.scrollTo(scroll);
  }
  function reflectPersistence(active) {
    if (persistenceActive === active) return;
    persistenceActive = active;
    scope.run(() => win.WatooSetPersistActif?.(active));
  }
  function syncNativeField() {
    scope.run(() => {
      const value = mode === 'full' ? win.Watoo.getConfigJSON() : win.WatooGetConfigJSON();
      const field = doc.getElementById('vualtoo-config-json');
      if (field && field.value !== value) field.value = value;
    });
  }
  function notify() {
    if (changing || destroyed || notifying) return;
    notifying = true;
    try {
      if (isOpen() && !ariaAnnounced) {
        ariaAnnounced = true;
        win.console.info('Vualtoo - Diagnostic ARIA - Execute : VUALTOO_ARIA_Diag()');
      }
      if (mode === 'full' && isOpen() && deferredColumn) {
        const requested = currentConfiguration();
        deferredColumn = false;
        scope.run(() => win.Watoo.applyConfig(runtimeConfiguration(requested)));
      }
      localization?.refresh();
      launchers.refresh();
      readingSettings?.refresh();
      keyboard?.refresh();
      mobile?.refresh();
      syncNativeField();
      if (auditing) return;
      const options = getOptions();
      let saved = false;
      if (persistence) {
        try {
          win.localStorage.setItem(STORAGE_KEY, JSON.stringify({ schema: 'VUALTOO_PREFERENCES_V1', ...options }));
          saved = true;
        } catch { /* Keep tools operational if browser storage is denied. */ }
      }
      reflectPersistence(saved);
      syncNativeField();
      doc.dispatchEvent(new win.CustomEvent('vualtoo-change', { detail: state() }));
      doc.dispatchEvent(new win.CustomEvent('vualtoo-options', { detail: options }));
      if (onConfigurationChange) onConfigurationChange(options.configuration, { ...options });
    } finally { notifying = false; }
  }
  function setNativeConfiguration(configuration) {
    const native = prepareConfiguration(configuration);
    scope.run(() => mode === 'full' ? win.Watoo.applyConfig(native) : win.WatooApplyConfigJSON(JSON.stringify(native)));
  }
  function prepareConfiguration(configuration) {
    for (const key of READING_FIELDS) if (configuration[key] !== undefined) readingPreferences[key] = configuration[key];
    for (const key of fullOnly) if (configuration[key] !== undefined) fullPreferences[key] = configuration[key];
    deferredColumn = mode === 'full' && !isOpen() && !!configuration.column;
    return runtimeConfiguration({ ...configuration, ...(deferredColumn ? { column: false } : {}) });
  }
  function build(configuration = {}) {
    scope = new RuntimeScope(win);
    const engine = win.__VUALTOO_ENGINES[mode];
    sheet = doc.createElement('style'); sheet.dataset.vualtooUi = 'reference'; sheet.textContent = engine.css; doc.head.append(sheet);
    help = doc.createElement('script'); help.type = 'text/plain'; help.id = 'vualtoo-help-md';
    help.textContent = helpMarkdown(language, mode); doc.body.append(help);
    scope.run(() => {
      win.WATOO_MODE = mode; win.WATOO_BRANCH = mode; win.WATOO_PERSIST_ACTIVE = false;
      win.WATOO_V4_OPENER = launchers.buttons[0] || neutralOpener;
      win.WATOO_CONFIG_JSON = JSON.stringify(prepareConfiguration(configuration));
      win.WATOO_OnConfigChange = notify; engine.factory();
      if (mode === 'full') {
        const core = win.Watoo;
        core.getAppForm = core.secuHost = () => host;
        const isNode = core.isWatooNode;
        core.isWatooNode = function (node) { return !!(node?.nodeType === 1 && node.closest('[data-vualtoo-ui]')) || isNode.call(this, node); };
        core.markRoots = function () { this.roots = [host]; host.classList.add('vualtoo-target-root'); };
        const text = core.collectZoomText;
        core.collectZoomText = function () { return text.call(this).filter(node => !node.closest('[data-vualtoo-ui]')); };
        // WebDev preserved distance from the bottom of its form. UWT must keep
        // its absolute reading position when its scrolling host becomes fixed.
        core.collectScrollDistances = () => [{ e: host, ...(transitionView || view()) }];
        core.restoreScrollDistances = positions => { if (positions?.[0]) restoreView(positions[0]); };
        core.init();
        doc.getElementById('vualtoo-bar').style.display = 'none';
        doc.body.classList.remove('vualtoo-open');
        core.applyConfigJSON(win.WATOO_CONFIG_JSON); core.configApplied = true;
      } else {
        win.WatooInitialise(); win.WatooApplyConfigJSON(win.WATOO_CONFIG_JSON);
        // Do not invoke Light's delayed close wrapper during initialization:
        // its timeout could remove the offset after an immediate reopening.
        doc.getElementById('vualtoo-bar').style.display = 'none';
        doc.body.classList.remove('vualtoo-body-offset', 'vualtoo-open');
      }
      for (const name of Object.getOwnPropertyNames(win).filter(name => /^Watoo/.test(name) && typeof win[name] === 'function')) {
        const original = win[name];
        win[name] = function (...args) { return scope.run(() => original.apply(this, args)); };
      }
      if (mode === 'full') for (const [name, original] of Object.entries(win.Watoo)) {
        if (typeof original === 'function') win.Watoo[name] = function (...args) { return scope.run(() => original.apply(this, args)); };
      }
    });
    if (mode === 'full') magnifierPointer = scope.run(() => createMagnifierPointer(doc));
    const bar = doc.getElementById('vualtoo-bar'); bar.dataset.vualtooMode = mode;
    localization = createLocalization(doc, () => language, { brand: 'Vualtoo', version: 'v' + (win.Vualtoo?.version || '0.4.3') });
    ariaDiagnostic = scope.run(() => installAriaDiagnostic(doc, state, () => localization.refresh()));
    const runAria = (...args) => {
      readingSettings?.close();
      return scope.run(() => ariaDiagnostic.run(...args));
    };
    win.VUALTOO_ARIA_Diag = win.WatooARIADiag = win.WatooARIA_Diag = runAria;
    if (mode === 'light') scope.run(() => {
      const syncOffset = () => {
        const visible = isOpen();
        if (doc.body.classList.contains('vualtoo-body-offset') !== visible) doc.body.classList.toggle('vualtoo-body-offset', visible);
      };
      const observer = new win.MutationObserver(syncOffset);
      observer.observe(bar, { attributes: true, attributeFilter: ['style'] });
      observer.observe(doc.body, { attributes: true, attributeFilter: ['class'] });
    });
    scope.run(() => {
      bar.addEventListener('click', event => {
        if (event.target.closest('#vualtoo-normal')) { fullPreferences = {}; deferredColumn = false; }
        queueMicrotask(notify);
      });
      doc.addEventListener('keydown', event => {
        if (event.ctrlKey && event.altKey && event.shiftKey && (event.code === 'KeyW' || event.key?.toLowerCase() === 'w')) {
          fullPreferences = {}; deferredColumn = false; queueMicrotask(notify);
        }
        if (event.ctrlKey && event.altKey && event.shiftKey && (event.code === 'KeyB' || event.key?.toLowerCase() === 'b')) queueMicrotask(notify);
      }, true);
    });
    persistenceActive = false;
  }
  function clearEngine() {
    scope?.run(() => magnifierPointer?.destroy()); magnifierPointer = null;
    mobile?.beforeEngineChange();
    readingSettings?.beforeEngineChange();
    keyboard?.beforeEngineChange();
    ariaDiagnostic?.destroy();
    localization?.destroy();
    try {
      scope?.run(() => {
        if (mode === 'full') { win.Watoo?.reset?.(); win.Watoo?.close?.(); }
        else { win.WatooReset?.(); win.WatooFerme?.(); }
      });
    } finally { scope?.dispose(); }
    for (const element of [...doc.body.children]) {
      if (element === host || element.hasAttribute('data-vualtoo-ui')) continue;
      if (element.id.startsWith('vualtoo-') || element.className?.toString().includes('vualtoo-')) element.remove();
    }
    for (const element of [doc.body, doc.documentElement, host]) {
      for (const name of [...element.classList]) if (name.startsWith('vualtoo-')) element.classList.remove(name);
    }
    doc.documentElement.style.removeProperty('--vualtoo-offset'); sheet?.remove(); help?.remove();
  }
  function open(opener) {
    if (destroyed) return;
    if (isOpen()) { notify(); return; }
    const position = view();
    const launcher = opener || launchers.buttons[0] || neutralOpener;
    win.WATOO_V4_OPENER = launcher;
    scope.run(() => mode === 'full' ? win.Watoo.show(launcher) : win.WatooAffiche(launcher));
    restoreView(position); notify();
  }
  function close() {
    if (destroyed) return;
    readingSettings?.close();
    const position = view();
    scope.run(() => mode === 'full' ? win.Watoo.close() : win.WatooFerme());
    restoreView(position); notify();
  }
  async function setMode(next) {
    validateOptions({ mode: next });
    if (destroyed) return;
    if (next === 'auto' && typeof doc.body.moveBefore !== 'function') {
      throw Object.assign(new Error('Safe Auto reassessment requires Element.moveBefore.'), { code: 'VUALTOO_AUTO_REEVALUATION_UNSUPPORTED' });
    }
    if (next !== 'auto' && next === mode) {
      requestedMode = next; modeDetection = { branch: next, score: -1, forced: true }; notify(); return;
    }
    const wasOpen = isOpen(), position = view(), config = currentConfiguration();
    changing = true; transitionView = position;
    try {
      clearEngine(); requestedMode = next;
      // Remove this engine's effects before evaluating the page again.
      modeDetection = next === 'auto' ? assessPage() : { branch: next, score: -1, forced: true };
      mode = modeDetection.branch; build(config);
      if (wasOpen) {
        const opener = launchers.buttons[0] || neutralOpener;
        win.WATOO_V4_OPENER = opener;
        scope.run(() => mode === 'full' ? win.Watoo.show(opener) : win.WatooAffiche(opener));
      }
      restoreView(position);
    } finally { changing = false; transitionView = null; }
    notify();
  }
  function assessPage() {
    // The Watoo bootstrap assesses the page before inserting its toolbar.
    // Recreate that layout temporarily, including body > … CSS selectors.
    launchers.destroy();
    const controls = [...doc.querySelectorAll('[data-vualtoo-ui]')]
      .filter(node => !node.parentElement?.closest('[data-vualtoo-ui]'))
      .map(node => {
        const anchor = doc.createComment('vualtoo-assessment');
        node.replaceWith(anchor); return { node, anchor };
      });
    const children = [...host.childNodes], next = host.nextSibling;
    const move = (parent, node, before) => {
      // The guard above prevents a destructive fallback on older browsers.
      parent.moveBefore(node, before);
    };
    try {
      for (const child of children) move(doc.body, child, host);
      host.remove();
      return resolveAutoMode(doc, { persistence });
    } finally {
      doc.body.insertBefore(host, next?.parentNode === doc.body ? next : null);
      for (const child of children) move(host, child, null);
      for (const { node, anchor } of controls) anchor.replaceWith(node);
      launchers = installLaunchers();
    }
  }
  async function applyConfiguration(value) {
    const parsed = parseConfiguration(value);
    const configuration = { ...currentConfiguration(), ...parsed };
    if (parsed.mode && parsed.mode !== mode) await setMode(parsed.mode);
    const position = view(); changing = true;
    try { setNativeConfiguration(configuration); localization.refresh(); restoreView(position); }
    finally { changing = false; }
    notify();
  }
  async function setOptions(options) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) throw validationError('object');
    const allowed = ['mode', 'language', 'persistence', 'configuration', 'onConfigurationChange'];
    for (const key of Object.keys(options)) if (!allowed.includes(key)) throw validationError('unknownOption', key);
    validateOptions(options);
    const configuration = options.configuration === undefined ? null : parseConfiguration(options.configuration);
    const nextMode = options.mode ?? (requestedMode === 'auto' ? 'auto' : configuration?.mode ?? requestedMode);
    if (options.language !== undefined) language = resolveLanguage(options.language);
    if (options.onConfigurationChange !== undefined) onConfigurationChange = options.onConfigurationChange;
    if (options.persistence !== undefined) {
      persistence = options.persistence;
      if (!persistence && !auditing) try { win.localStorage.removeItem(STORAGE_KEY); } catch { /* Optional browser storage. */ }
    }
    if (nextMode !== requestedMode) await setMode(nextMode);
    if (configuration) await applyConfiguration({ ...configuration, mode });
    help.textContent = helpMarkdown(language, mode); localization.refresh(); notify();
    return getOptions();
  }
  const api = {
    open, close, setMode, setOptions, getOptions, applyConfiguration, getConfiguration,
    getResolvedMode: () => mode,
    getDetectionDetails: () => ({ ...modeDetection }),
    forgetPageMode: () => forgetAutoMode(doc),
    get state() { return state(); },
    destroy() {
      if (destroyed) return;
      const position = view(); changing = true;
      selfTest.destroy();
      try { clearEngine(); } finally { mobile.destroy(); }
      destroyed = true;
      readingSettings.destroy(); keyboard.destroy();
      doc.removeEventListener('keydown', diagnosticKey, true);
      launchers.destroy(); host.replaceWith(...host.childNodes);
      win.scrollTo({ left: position.x, top: position.y, behavior: 'instant' }); instances.delete(doc);
      presence.release();
    }
  };
  mobile = createMobileSupport(doc);
  rollback.push(() => mobile.destroy());
  readingSettings = createReadingSettings(doc, {
    getState: () => api.state,
    getConfiguration: () => JSON.parse(getConfiguration()),
    getLanguage: () => language,
    onChange(values) {
      const parsed = parseConfiguration(values);
      for (const key of READING_FIELDS) if (parsed[key] !== undefined) readingPreferences[key] = parsed[key];
      notify();
    }
  });
  rollback.push(() => readingSettings.destroy());
  keyboard = installKeyboard(doc, api, {
    getLanguage: () => language, readingSettings,
    resetAids() {
      fullPreferences = {}; deferredColumn = false;
      scope.run(() => win.WatooV4ResetSecu());
      queueMicrotask(notify);
    }
  });
  rollback.push(() => keyboard.destroy());
  // Run modal keys before native handlers can deactivate a reading aid or
  // redirect Tab into the page underneath the visible diagnostic report.
  const diagnosticKey = event => ariaDiagnostic?.handleKey(event);
  doc.addEventListener('keydown', diagnosticKey, true);
  rollback.push(() => doc.removeEventListener('keydown', diagnosticKey, true));
  rollback.push(() => clearEngine());
  changing = true;
  build(explicitConfiguration ?? (mayRestore ? savedConfiguration : {}));
  changing = false;
  async function beginAudit() {
    if (auditing) throw new Error('An active audit is already running.');
    readingSettings.close();
    const snapshot = { configuration: getConfiguration(), fullPreferences: { ...fullPreferences }, deferredColumn, opened: isOpen(), position: view(), requestedMode, modeDetection };
    auditing = true;
    return snapshot;
  }
  async function endAudit(snapshot) {
    if (destroyed) return;
    try {
      await applyConfiguration(snapshot.configuration);
      if (destroyed) return;
      requestedMode = snapshot.requestedMode; modeDetection = snapshot.modeDetection;
      fullPreferences = { ...snapshot.fullPreferences };
      deferredColumn = snapshot.deferredColumn;
      if (snapshot.opened && !isOpen()) open();
      else if (!snapshot.opened && isOpen()) close();
      restoreView(snapshot.position);
      // Native tab/reset handlers publish a zero-delay notification. Drain that
      // work while persistence and host callbacks are still suspended.
      await new Promise(resolve => win.setTimeout(resolve, 0));
      await new Promise(resolve => win.requestAnimationFrame(() => win.requestAnimationFrame(resolve)));
      if (!destroyed) restoreView(snapshot.position);
    } finally {
      auditing = false;
      if (!destroyed) {
        localization.refresh(); launchers.refresh(); readingSettings.refresh(); keyboard.refresh();
        doc.dispatchEvent(new win.CustomEvent('vualtoo-change', { detail: state() }));
      }
    }
  }
  const selfTest = installSelfTest(doc, api, { begin: beginAudit, end: endAudit, extensionFields: READING_FIELDS });
  rollback.push(() => selfTest.destroy());
  instances.set(doc, api); notify();
  presence.ready();
  return api;
  } catch (error) {
    stopAttempt();
    // Clean only resources acquired by this attempt, in reverse order. Never
    // leave a failed initialization reserving the page for a future browser.
    for (const undo of rollback.reverse()) {
      try { undo(); } catch { /* Continue restoring the other owned resources. */ }
    }
    instances.delete(doc);
    presence.release();
    throw error;
  }
}
