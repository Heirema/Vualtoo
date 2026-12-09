/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
// Mouse grip and optical alignment for the native Full magnifier.
export function createMagnifierPointer(doc) {
  const win = doc.defaultView, engine = win.Watoo;
  const originals = { paintLoupe: engine.paintLoupe, moveLoupeTo: engine.moveLoupeTo, disableLoupe: engine.disableLoupe };
  let mouse = false, pointerType = 'mouse', touchUntil = 0;
  function setMouse(active) {
    mouse = active;
    doc.body.classList.toggle('vualtoo-loupe-mouse', active && engine.loupeOn);
  }
  function pointer(event) { pointerType = event.pointerType; if (pointerType !== 'mouse') setMouse(false); }
  function touch() {
    pointerType = 'touch';
    // Older browsers may synthesize mousemove after touch without identifying it.
    touchUntil = win.Date.now() + 800;
    setMouse(false);
  }
  function move(event) {
    const fromMouse = !event.sourceCapabilities?.firesTouchEvents &&
      (win.PointerEvent ? pointerType === 'mouse' : win.Date.now() >= touchUntil);
    setMouse(fromMouse && engine.loupeOn);
  }
  engine.paintLoupe = function (...args) {
    const result = originals.paintLoupe.apply(this, args);
    if (!mouse || !engine.loupeOn) return result;
    const frame = doc.getElementById('vualtoo-magnifier');
    const content = doc.getElementById('vualtoo-magnifier-content'), root = engine.loupeRootNode();
    if (!frame || !content || !root) return result;
    const rect = frame.getBoundingClientRect();
    const x = Math.max(0, Math.min(win.innerWidth - rect.width, engine.pendingX - rect.width - 14));
    const y = Math.max(0, Math.min(win.innerHeight - rect.height, engine.pendingY - rect.height - 14));
    frame.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)';
    // Magnify the area covered by the lens, rather than the handle's location.
    // Use the inner viewport so the border does not shift the optical center.
    const rr = root.getBoundingClientRect(), scale = engine.loupeScale || 1.8;
    const halfWidth = frame.clientWidth / 2, halfHeight = frame.clientHeight / 2;
    const centerX = Math.round(x) + frame.clientLeft + halfWidth;
    const centerY = Math.round(y) + frame.clientTop + halfHeight;
    const sourceX = centerX - rr.left + root.scrollLeft;
    const sourceY = centerY - rr.top + root.scrollTop;
    content.style.transform = 'translate3d(' + (halfWidth - sourceX * scale) + 'px,' +
      (halfHeight - sourceY * scale) + 'px,0) scale(' + scale + ')';
    return result;
  };
  engine.moveLoupeTo = function (...args) {
    // Touch and keyboard share the native move-to path.
    setMouse(false);
    return originals.moveLoupeTo.apply(this, args);
  };
  engine.disableLoupe = function (...args) {
    setMouse(false);
    return originals.disableLoupe.apply(this, args);
  };
  doc.addEventListener('pointermove', pointer, true);
  doc.addEventListener('pointerdown', pointer, true);
  for (const type of ['touchstart', 'touchend', 'touchcancel']) doc.addEventListener(type, touch, { passive: true, capture: true });
  doc.addEventListener('mousemove', move, true);
  return {
    destroy() {
      setMouse(false);
      doc.removeEventListener('pointermove', pointer, true);
      doc.removeEventListener('pointerdown', pointer, true);
      for (const type of ['touchstart', 'touchend', 'touchcancel']) doc.removeEventListener(type, touch, true);
      doc.removeEventListener('mousemove', move, true);
      for (const [name, original] of Object.entries(originals)) engine[name] = original;
    }
  };
}
