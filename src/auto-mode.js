/* SPDX-License-Identifier: MPL-2.0 — Heirema
 * Auto detection restored from the supplied Watoo V4 bootstrap.
 * Original weights, scan limits, threshold and 30-day resolution are preserved.
 */
export function scoreAutoMode(m = {}) {
  return Math.min(35, Math.floor((m.nodes || 0) / 80))
    + Math.min(25, Math.floor((m.td || 0) / 25))
    + Math.min(18, (m.tables || 0) * 3)
    + (m.ctz ? 28 : 0) + (m.tb ? 20 : 0)
    + Math.min(20, (m.overflow || 0) * 4)
    + Math.min(12, (m.wide || 0) * 2)
    + Math.min(10, Math.floor((m.inline || 0) / 150))
    + (m.depth > 18 ? 8 : 0) + (m.scanMs > 30 ? 10 : 0);
}
export function detectAutoMode(doc) {
  const win = doc.defaultView;
  const clock = () => win.performance?.now ? win.performance.now() : Date.now();
  const t0 = clock(), all = doc.body ? doc.body.getElementsByTagName('*') : [];
  const max = Math.min(all.length, 1800);
  let tables = 0, tr = 0, td = 0, ctz = 0, tb = 0, overflow = 0, inline = 0, wide = 0, depth = 0;
  for (let i = 0; i < max; i++) {
    const e = all[i], tag = e.tagName?.toUpperCase();
    if (!tag) continue;
    if (tag === 'TABLE') tables++;
    if (tag === 'TR') tr++;
    if (tag === 'TD' || tag === 'TH') td++;
    if (e.id && /^ctz/i.test(e.id)) ctz++;
    if (e.id && /_TB$/i.test(e.id)) tb++;
    if (e.getAttribute('style')) inline++;
    try {
      if (i < 900) {
        const cs = win.getComputedStyle(e);
        if (/(auto|scroll|overlay)/.test(cs.overflowY + cs.overflowX) && (e.scrollHeight > e.clientHeight + 8 || e.scrollWidth > e.clientWidth + 8)) overflow++;
        if (e.scrollWidth > e.clientWidth + 80) wide++;
        let d = 0, n = e;
        while (n && n !== doc.body && d < 40) { d++; n = n.parentElement; }
        if (d > depth) depth = d;
      }
    } catch { /* Native Watoo tolerates individual layout-read failures. */ }
  }
  const dt = clock() - t0;
  const metrics = { nodes: all.length, scanned: max, tables, tr, td, ctz, tb, overflow, wide, inline, depth, scanMs: dt };
  const score = scoreAutoMode(metrics);
  return { ...metrics, scanMs: Math.round(dt), score, branch: score >= 70 ? 'light' : 'full' };
}
export function autoModePageKey(doc) {
  const location = doc.defaultView.location;
  return 'VUALTOO_MODE_PAGE::' + location.host + '::' + location.pathname;
}
export function resolveAutoMode(doc, { persistence = true, now = Date.now() } = {}) {
  const win = doc.defaultView, key = autoModePageKey(doc);
  let stored = {};
  if (persistence) try { stored = JSON.parse(win.localStorage?.getItem(key) || '{}') || {}; } catch { /* Optional storage. */ }
  if (stored.modeForce && /^(light|full)$/.test(stored.modeForce)) return { score: stored.lastScore || -1, branch: stored.modeForce, fromStorage: true, modeForce: stored.modeForce };
  if (/^(light|full)$/.test(stored.lastResolved) && stored.updatedAt) {
    const age = now - Date.parse(stored.updatedAt);
    if (!Number.isNaN(age) && age < 30 * 24 * 3600 * 1000) return { score: stored.lastScore || -1, branch: stored.lastResolved, fromStorage: true };
  }
  const details = detectAutoMode(doc);
  if (persistence) try {
    win.localStorage?.setItem(key, JSON.stringify({ modeForce: 'auto', lastResolved: details.branch, lastScore: details.score, details, updatedAt: new Date(now).toISOString() }));
  } catch { /* Detection remains available when storage is disabled. */ }
  return details;
}
export function forgetAutoMode(doc) {
  const win = doc.defaultView;
  try { win.localStorage?.removeItem(autoModePageKey(doc)); } catch { /* Optional storage. */ }
}
