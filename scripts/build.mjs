/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { minify } from 'terser';
import { createHash } from 'node:crypto';
const root = new URL('../', import.meta.url);
const read = name => readFile(new URL(name, root), 'utf8');
const { version } = JSON.parse(await read('package.json'));

// The native diagnostic remains the authority; these hooks supply HTML field
// information in place of WebDev's server inventory, without changing the page.
function htmlAriaHooks(source) {
  const hooks = [
    ['function WAChampInfo(e,direct){', 'if(typeof window.VUALTOO_ARIA_HTML_FIELD_INFO==="function"){var htmlInfo=window.VUALTOO_ARIA_HTML_FIELD_INFO(e);if(htmlInfo)return htmlInfo}'],
    ['function WAName(e){', 'if(typeof window.VUALTOO_ARIA_HTML_NAME==="function"){var htmlName=window.VUALTOO_ARIA_HTML_NAME(e);if(htmlName!==null)return htmlName}'],
    ['function WAOwn(e){', 'if(e&&e.closest&&e.closest("[data-vualtoo-ui]"))return true;']
  ];
  for (const [boundary, hook] of hooks) {
    if (source.split(boundary).length !== 2) throw new Error('Native ARIA boundary changed: ' + boundary);
    source = source.replace(boundary, boundary + hook);
  }
  return source;
}
function liveTableGlobals(source) {
  for (const name of ['WatooTableIndex', 'WatooTableCurrent', 'WatooTableCellList', 'WatooTableCurrentTable', 'WatooTableCurrentGroup']) {
    const original = `if(typeof ${name}!=="undefined")window.${name}=${name};`;
    if (!source.includes(original)) throw new Error('Native table global export changed: ' + name);
    source = source.replace(original, `Object.defineProperty(window,"${name}",{configurable:true,enumerable:true,get:function(){return ${name}},set:function(value){${name}=value}});`);
  }
  return source;
}
const paths = ['src/reference/full.js', 'src/reference/light.js', 'src/reading-settings.js', 'src/keyboard.js', 'src/mobile.js', 'src/magnifier-pointer.js', 'src/options.js', 'src/i18n.js', 'src/launcher.js', 'src/aria-diagnostic.js', 'src/self-test.js', 'src/runtime-scope.js', 'src/coexistence.js', 'src/auto-mode.js', 'src/vualtoo.js'];
const sources = await Promise.all(paths.map(read));
const svg = await read('src/assets/eye.svg');
const cssPaths = ['src/toolbar.css', 'src/reading-settings.css', 'src/keyboard.css', 'src/mobile.css', 'src/magnifier-pointer.css'];
const toolbarCss = (await Promise.all(cssPaths.map(read))).join('\n');
for (const edition of ['development', 'production']) {
  const included = sources.flatMap((source, index) => {
    source = source.replaceAll('WATOO_ARIA_', 'VUALTOO_ARIA_').replaceAll('watoo_aria_diag', 'vualtoo_aria_diag');
    if (paths[index].startsWith('src/reference/')) {
      source = htmlAriaHooks(source);
      source = source.replace('WAAuto()})();', '})();');
    }
    if (paths[index] === 'src/reference/light.js') source = liveTableGlobals(source);
    // These old markers surrounded ARIA, now included in both packages.
    return [source.replace(/^[ \t]*\/\/ DEVELOPMENT_DIAGNOSTICS_(BEGIN|END)[^\n]*(?:\n|$)/gm, '')];
  });
  const code = included.join('\n').replace(/^import\s[\s\S]*?;\r?\n/gm, '').replace(/^export /gm, '');
  const bundle = `(function(){\nconst BUILD_EDITION=${JSON.stringify(edition)};\nconst LAUNCHER_SVG=${JSON.stringify(svg)};\n${code}\nwindow.Vualtoo={createVualtoo,resolveLanguage,translate,formatError,version:${JSON.stringify(version)},edition:BUILD_EDITION,coexistence:{protocol:COEXISTENCE_PROTOCOL,inspect:inspectVualtooPresence,acquire:acquireVualtooPresence}};\n})();\n`;
  if (!bundle.includes('VUALTOO_TEST')) throw new Error('Self-test must be included in both packages.');
  if (!bundle.includes('VUALTOO_ARIA_Diag')) throw new Error('ARIA diagnostic must be included in both packages.');
  // Keep every identifier and avoid compression transforms: native handlers
  // refer to named functions, including from inline HTML and diagnostics.
  const formatted = await minify(bundle, {
    compress: false, mangle: false, keep_fnames: true, keep_classnames: true,
    format: {
      beautify: edition === 'development', comments: edition === 'development' ? 'all' : 'some',
      preamble: `/*! Vualtoo v${version} | ${edition} | Heirema | SPDX-License-Identifier: MPL-2.0 AND CC0-1.0\n * Corresponding source: https://vualtoo.com/downloads/vualtoo-${version}-source.zip (also source/README.md in the complete kit).\n */`
    }
  });
  const target = new URL(`dist/${edition}/`, root);
  await mkdir(target, { recursive: true });
  await writeFile(new URL('vualtoo.js', target), formatted.code + '\n');
  await writeFile(new URL('toolbar.css', target), toolbarCss);
  await rm(new URL('assets/eye.svg', target), { force: true });
}
for (const name of ['vualtoo.js', 'toolbar.css']) await cp(new URL(`dist/development/${name}`, root), new URL(`dist/${name}`, root), { recursive: true });
await rm(new URL('dist/assets/eye.svg', root), { force: true });
const sha256 = value => createHash('sha256').update(value).digest('hex');
const inputPaths = [...paths, ...cssPaths, 'src/assets/eye.svg', 'package.json', 'package-lock.json', 'scripts/build.mjs'];
const inputs = Object.fromEntries(await Promise.all(inputPaths.map(async name => [name, sha256(await readFile(new URL(name, root)))])));
const outputPaths = ['development', 'production'].flatMap(edition => ['vualtoo.js', 'toolbar.css'].map(name => 'dist/' + edition + '/' + name));
const outputs = Object.fromEntries(await Promise.all(outputPaths.map(async name => [name, sha256(await readFile(new URL(name, root)))])));
await writeFile(new URL('dist/build-manifest.json', root), JSON.stringify({ schemaVersion: 1, version, inputs, outputs }, null, 2) + '\n');
console.log('Built distinct packages: embedded CC0 eye, MPL code, ARIA and active self-test in both.');
