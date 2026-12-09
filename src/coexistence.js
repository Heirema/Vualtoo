/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
// Protocol data lives in the shared DOM, never in another world's window.
export const COEXISTENCE_PROTOCOL = 1;
const PRESENCE_FIELDS = ['provider', 'protocol', 'version', 'status', 'instance'];
const REQUEST_ATTRIBUTE = 'data-vualtoo-request';
const presenceAttribute = name => 'data-vualtoo-' + name;

function presenceError(code, message) { return Object.assign(new Error(message), { code }); }
function conflict() { return presenceError('VUALTOO_COEXISTENCE_CONFLICT', 'Vualtoo coexistence: incompatible or changed owner.'); }
function duplicate() { return presenceError('VUALTOO_ALREADY_INSTALLED', 'Vualtoo already exists in this document.'); }
function presenceToken(win) {
  return win.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
}
export function inspectVualtooPresence(doc) {
  const root = doc.documentElement;
  const values = PRESENCE_FIELDS.map(name => root.getAttribute(presenceAttribute(name)));
  return values.every(value => value === null) ? null : Object.fromEntries(PRESENCE_FIELDS.map((name, index) => [name, values[index]]));
}
function validPresence(value) {
  return value && ['site', 'browser'].includes(value.provider) && value.protocol === '1'
    && ['initializing', 'ready'].includes(value.status) && !!value.instance;
}
function readPresenceRequest(root) {
  const raw = root.getAttribute(REQUEST_ATTRIBUTE);
  if (raw === null) return null;
  try {
    const request = JSON.parse(raw);
    if (request?.protocol === 1 && request.provider === 'site' && typeof request.id === 'string' && request.id) return request;
  } catch { /* A foreign or malformed reservation must never be overwritten. */ }
  throw conflict();
}

export async function acquireVualtooPresence(doc, options = {}) {
  const { provider = 'site', version = doc.defaultView.Vualtoo?.version || 'unknown', onRelease, timeoutMs = 3000 } = options;
  if (!['site', 'browser'].includes(provider) || typeof version !== 'string' || !version
    || !Number.isFinite(timeoutMs) || timeoutMs <= 0 || timeoutMs > 30000
    || (provider === 'browser' && typeof onRelease !== 'function')) {
    throw new TypeError('Invalid Vualtoo coexistence options.');
  }
  const root = doc.documentElement, win = doc.defaultView;
  const instance = presenceToken(win);
  let current = inspectVualtooPresence(doc);
  const pending = readPresenceRequest(root);
  if (pending) {
    if (provider === 'browser') return null;
    throw duplicate();
  }
  if (current && !validPresence(current)) throw conflict();
  if (provider === 'browser' && current) return null;
  if (provider === 'site' && current?.provider === 'site') throw duplicate();
  if (current) {
    const previousInstance = current.instance;
    const request = JSON.stringify({ protocol: COEXISTENCE_PROTOCOL, provider: 'site', id: instance });
    // This synchronous reservation also prevents a competing browser or site
    // from claiming the short gap between acknowledgement and our continuation.
    root.setAttribute(REQUEST_ATTRIBUTE, request);
    try {
      await new Promise((resolve, reject) => {
        const observer = new win.MutationObserver(check);
        const timer = win.setTimeout(() => finish(presenceError('VUALTOO_COEXISTENCE_TIMEOUT', 'Vualtoo coexistence: browser release was not acknowledged.')), timeoutMs);
        function finish(error) { observer.disconnect(); win.clearTimeout(timer); error ? reject(error) : resolve(); }
        function check() {
          if (root.getAttribute(REQUEST_ATTRIBUTE) !== request) { finish(conflict()); return; }
          const owner = inspectVualtooPresence(doc);
          if (!owner) finish();
          else if (!validPresence(owner) || owner.instance !== previousInstance) finish(conflict());
        }
        observer.observe(root, { attributes: true, attributeFilter: [...PRESENCE_FIELDS.map(presenceAttribute), REQUEST_ATTRIBUTE] });
        check();
      });
      // Recheck synchronously before taking ownership; no unacknowledged effects.
      if (inspectVualtooPresence(doc)) throw conflict();
      install();
    } finally {
      if (root.getAttribute(REQUEST_ATTRIBUTE) === request) root.removeAttribute(REQUEST_ATTRIBUTE);
    }
  } else install();

  let released = false, yielding = false, observer;
  const owns = () => !released && root.getAttribute('data-vualtoo-instance') === instance;
  const lease = {
    ready() {
      if (!owns()) throw conflict();
      root.setAttribute('data-vualtoo-status', 'ready');
    },
    release() {
      observer?.disconnect();
      if (owns()) for (const field of PRESENCE_FIELDS) root.removeAttribute(presenceAttribute(field));
      released = true;
    }
  };
  if (provider === 'browser') {
    observer = new win.MutationObserver(() => {
      if (!owns() || yielding) return;
      let request;
      try { request = readPresenceRequest(root); } catch { return; }
      if (!request) return;
      yielding = true;
      // onRelease must cancel pending browser work and remove all its effects.
      // Keep ownership on failure; a site must never initialize over them.
      Promise.resolve().then(() => onRelease()).then(() => lease.release(), error => {
        win.console.error('Vualtoo coexistence: browser cleanup failed.', error);
      });
    });
    observer.observe(root, { attributes: true, attributeFilter: [REQUEST_ATTRIBUTE] });
  }
  return lease;

  function install() {
    const values = { provider, protocol: String(COEXISTENCE_PROTOCOL), version, status: 'initializing', instance };
    for (const field of PRESENCE_FIELDS) root.setAttribute(presenceAttribute(field), values[field]);
  }
}
