/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
// Capture reference-engine resources so edition changes do not duplicate handlers.
export class RuntimeScope {
  constructor(win) {
    this.win = win; this.listeners = []; this.observers = [];
    this.timers = new Set(); this.disposed = false; this.depth = 0;
    this.globals = new Map(Object.getOwnPropertyNames(win)
      .filter(name => /^(Watoo|watoo|WATOO_|VUALTOO_ARIA_)/.test(name))
      .map(name => [name, Object.getOwnPropertyDescriptor(win, name)]));
  }
  run(fn, ...args) {
    if (this.disposed) return;
    if (this.depth) return fn(...args);
    const scope = this, win = this.win, proto = win.EventTarget.prototype;
    const add = proto.addEventListener, remove = proto.removeEventListener, saved = new Map();
    this.depth++;
    proto.addEventListener = function (type, callback, options) {
      if (!callback) return add.call(this, type, callback, options);
      const capture = typeof options === 'boolean' ? options : !!options?.capture;
      let item = scope.listeners.find(x => x.target === this && x.type === type && x.callback === callback && x.capture === capture);
      if (!item) {
        const target = this;
        item = { target, type, callback, capture,
          wrapped(event) { return scope.run(() => typeof callback === 'function' ? callback.call(target, event) : callback.handleEvent(event)); } };
        scope.listeners.push(item);
      }
      return add.call(this, type, item.wrapped, options);
    };
    proto.removeEventListener = function (type, callback, options) {
      const capture = typeof options === 'boolean' ? options : !!options?.capture;
      const item = scope.listeners.find(x => x.target === this && x.type === type && x.callback === callback && x.capture === capture);
      return remove.call(this, type, item ? item.wrapped : callback, options);
    };
    for (const name of ['MutationObserver', 'ResizeObserver']) {
      const Native = win[name]; if (!Native) continue;
      saved.set(name, Native);
      win[name] = class extends Native {
        constructor(callback) { super((...values) => scope.run(callback, ...values)); scope.observers.push(this); }
      };
    }
    for (const [name, cancel, repeating] of [['setTimeout', 'clearTimeout', false], ['setInterval', 'clearInterval', true], ['requestAnimationFrame', 'cancelAnimationFrame', false]]) {
      const native = win[name]; saved.set(name, native);
      win[name] = function (callback, delay, ...values) {
        const timer = { id: null, cancel };
        const wrapped = (...callbackArgs) => { if (!repeating) scope.timers.delete(timer); return scope.run(callback, ...callbackArgs); };
        timer.id = name === 'requestAnimationFrame' ? native.call(win, wrapped) : native.call(win, wrapped, delay, ...values);
        scope.timers.add(timer); return timer.id;
      };
    }
    try { return fn(...args); }
    finally {
      proto.addEventListener = add; proto.removeEventListener = remove;
      for (const [name, value] of saved) win[name] = value;
      this.depth--;
    }
  }
  dispose() {
    this.disposed = true;
    for (const item of this.listeners) item.target.removeEventListener(item.type, item.wrapped, item.capture);
    for (const observer of this.observers) observer.disconnect();
    for (const { id, cancel } of this.timers) this.win[cancel](id);
    for (const name of Object.getOwnPropertyNames(this.win).filter(name => /^(Watoo|watoo|WATOO_|VUALTOO_ARIA_)/.test(name))) {
      if (!this.globals.has(name)) delete this.win[name];
    }
    for (const [name, descriptor] of this.globals) Object.defineProperty(this.win, name, descriptor);
  }
}
