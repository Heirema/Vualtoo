/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstat, mkdir, readFile, realpath, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import vm from 'node:vm';
import { zipSync } from 'fflate';

const root = fileURLToPath(new URL('../', import.meta.url));
const releases = path.join(root, 'releases');
const languages = ['fr', 'en', 'de', 'es', 'ar'];
const documents = ['README.md', 'INSTALLATION.md', 'API.md', 'SHORTCUTS.md'];
const exampleFiles = ["README.md","serve.cjs","shared.css","data.json","vanilla-js/index.html","vanilla-js/example.js","vanilla-js/README.md","jquery/index.html","jquery/example.js","jquery/README.md","vendor/jquery-3.7.1.min.js","vendor/jquery-LICENSE.txt"];
const sourceFiles = [
  'LICENSE', 'LICENSES/CC0-1.0.txt', 'THIRD_PARTY_NOTICES.md', 'package.json', 'package-lock.json', 'scripts/build.mjs',
  'src/aria-diagnostic.js', 'src/auto-mode.js', 'src/coexistence.js', 'src/i18n.js', 'src/keyboard.css', 'src/keyboard.js',
  'src/launcher.js', 'src/magnifier-pointer.css', 'src/magnifier-pointer.js', 'src/mobile.css', 'src/mobile.js',
  'src/options.js', 'src/reading-settings.css', 'src/reading-settings.js', 'src/reference/full.js', 'src/reference/light.js',
  'src/runtime-scope.js', 'src/self-test.js', 'src/toolbar.css', 'src/vualtoo.js', 'src/assets/eye.svg', 'src/assets/eye.svg.license',
  'tests/options.test.js', 'tests/i18n.test.js', 'tests/auto-mode.test.js'
];
const sha256 = value => createHash('sha256').update(value).digest('hex');
const read = name => readFile(path.join(root, name));
const json = value => Buffer.from(JSON.stringify(value, null, 2) + '\n');
const inside = (parent, child) => {
  const relative = path.relative(parent, child);
  return relative !== '' && !relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative);
};

function renderTemplate(source, replacements, name) {
  const content = source.toString('utf8').replace(/\{\{([^{}]*)\}\}/g, (token, key) => {
    if (!Object.hasOwn(replacements, key)) throw new Error(`Unknown template token ${token} in ${name}`);
    return replacements[key];
  });
  if (/\{\{[A-Z_]+\}\}/.test(content)) throw new Error(`Unresolved template token in ${name}`);
  return Buffer.from(content);
}

async function verifiedOutput(outputDir) {
  const resolved = path.resolve(outputDir);
  const defaultOutput = path.relative(releases, resolved) === '';
  // Alternate destinations support isolated verification without touching a
  // source checkout. Release filenames are never accepted as caller input.
  if (!defaultOutput && (path.relative(root, resolved) === '' || inside(root, resolved) || !inside(path.resolve(tmpdir()), resolved))) {
    throw new Error('Package output must be releases/ or a child of the system temporary directory.');
  }
  await mkdir(resolved, { recursive: true });
  const actual = await realpath(resolved);
  if (defaultOutput) {
    const expected = path.join(await realpath(root), 'releases');
    if (path.relative(expected, actual) !== '') throw new Error('The releases output directory must not redirect outside the repository.');
  } else if (!inside(await realpath(tmpdir()), actual)) {
    throw new Error('The temporary package output must not redirect outside the temporary directory.');
  }
  return actual;
}

function zipPayload(payload, basename) {
  const entries = {};
  for (const name of Object.keys(payload).sort()) {
    entries[basename + '/' + name] = [payload[name], { mtime: new Date(1980, 0, 1, 0, 0, 0), os: 3, attrs: 0o100644 << 16 }];
  }
  return zipSync(entries, { level: 9 });
}

async function verifiedBuild(version) {
  let build;
  try { build = JSON.parse((await read('dist/build-manifest.json')).toString('utf8')); }
  catch { throw new Error('Build provenance is missing; run the build before packaging.'); }
  if (build.version !== version) throw new Error('Build provenance version mismatch; rebuild before packaging.');
  for (const [name, digest] of Object.entries(build.inputs || {})) {
    if (!sourceFiles.includes(name)) throw new Error('Unexpected build input: ' + name);
    if (sha256(await read(name)) !== digest) throw new Error('Build input changed; rebuild before packaging: ' + name);
  }
  const expectedInputs = sourceFiles.filter(name => /^src\/.*\.(js|css)$/.test(name) || name === 'src/assets/eye.svg' || ['package.json', 'package-lock.json', 'scripts/build.mjs'].includes(name));
  if (JSON.stringify(Object.keys(build.inputs || {}).sort()) !== JSON.stringify(expectedInputs.sort())) throw new Error('Incomplete build input provenance.');
  const expectedOutputs = ['development', 'production'].flatMap(edition => ['vualtoo.js', 'toolbar.css'].map(name => 'dist/' + edition + '/' + name));
  if (JSON.stringify(Object.keys(build.outputs || {}).sort()) !== JSON.stringify(expectedOutputs.sort())) throw new Error('Incomplete build output provenance.');
  for (const [name, digest] of Object.entries(build.outputs)) {
    if (sha256(await read(name)) !== digest) throw new Error('Build output changed; rebuild before packaging: ' + name);
  }
  return build;
}

/** Package the existing build; this function never builds or copies a tree. */
export async function buildPackages({ outputDir = releases } = {}) {
  const metadata = JSON.parse((await read('package.json')).toString('utf8'));
  const version = metadata.version;
  if (typeof version !== 'string' || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z]+(?:[.-][0-9A-Za-z]+)*)?(?:\+[0-9A-Za-z]+(?:[.-][0-9A-Za-z]+)*)?$/.test(version)) {
    throw new Error('The package version must be a path-safe semantic version.');
  }
  if (metadata.license !== 'MPL-2.0') throw new Error('The code license metadata must be MPL-2.0.');
  const build = await verifiedBuild(version);
  const [{ stdout: commit }, { stdout: status }] = await Promise.all([
    promisify(execFile)('git', ['rev-parse', 'HEAD'], { cwd: root, windowsHide: true }),
    promisify(execFile)('git', ['status', '--porcelain', '--untracked-files=normal'], { cwd: root, windowsHide: true })
  ]);
  // HEAD is the Git baseline; it does not identify any uncommitted changes.
  const sourceCommit = commit.trim(), sourceDirty = status.trim().length > 0;
  if (!/^[a-f0-9]{40,64}$/.test(sourceCommit)) throw new Error('Cannot identify the source commit.');
  const templates = Object.fromEntries(await Promise.all(['README.md', 'INSTALLATION.md', 'exemple.html'].map(async name => [name, await read(`packaging/templates/${name}`)])));
  const exampleTranslations = Object.fromEntries(await Promise.all(languages.map(async language =>
    [language, JSON.parse((await read(`packaging/example-i18n/${language}.json`)).toString('utf8'))])));
  const dictionaryKeys = Object.keys(exampleTranslations.fr).sort();
  for (const language of languages) {
    const dictionary = exampleTranslations[language];
    if (JSON.stringify(Object.keys(dictionary).sort()) !== JSON.stringify(dictionaryKeys)
      || Object.values(dictionary).some(value => typeof value !== 'string' || value.trim() === '')
      || dictionary.direction !== (language === 'ar' ? 'rtl' : 'ltr')) {
      throw new Error(`Incomplete or invalid example translation: ${language}`);
    }
  }
  const documentation = Object.fromEntries(await Promise.all(languages.flatMap(language => documents.map(async name => {
    const filename = `documentation/${language}/${name}`;
    return [filename, await read(`packaging/${filename}`)];
  }))));
  const examples = Object.fromEntries(await Promise.all(exampleFiles.map(async name =>
    [`examples/${name}`, await read(`packaging/examples/${name}`)])));
  // A positive list exports maintained sources, never the private working tree.
  const sourcePayload = Object.fromEntries(await Promise.all(sourceFiles.map(async name => [name, await read(name)])));
  sourcePayload['README.md'] = renderTemplate(await read('packaging/source-README.md'), { VERSION: version }, 'source/README.md');
  const sourceMetadata = JSON.parse(sourcePayload['package.json'].toString('utf8'));
  sourceMetadata.scripts = { build: 'node scripts/build.mjs', test: 'node --test tests/options.test.js tests/i18n.test.js tests/auto-mode.test.js' };
  sourcePayload['package.json'] = json(sourceMetadata);
  const sourceEntries = Object.keys(sourcePayload).sort().map(name => ({ path: name, bytes: sourcePayload[name].byteLength, sha256: sha256(sourcePayload[name]) }));
  sourcePayload['source-manifest.json'] = json({ schemaVersion: 1, name: metadata.name, version, license: metadata.license,
    sourceCommit, sourceDirty, files: sourceEntries, runtimeHashes: build.outputs });
  const sourceBasename = 'vualtoo-' + version + '-source';
  const sourceBytes = zipPayload(sourcePayload, sourceBasename);
  const preparedSource = { edition: 'source', filename: sourceBasename + '.zip', rootDirectory: sourceBasename,
    sha256: sha256(sourceBytes), bytes: sourceBytes.byteLength, files: sourceEntries, content: sourceBytes };
  const prepared = [];
  for (const edition of ['development', 'production']) {
    const script = edition === 'production' ? 'vualtoo.min.js' : 'vualtoo.js';
    const runtime = await read(`dist/${edition}/vualtoo.js`);
    const sandbox = { window: {} };
    new vm.Script(runtime.toString('utf8'), { filename: `dist/${edition}/vualtoo.js` }).runInNewContext(sandbox, { timeout: 2000 });
    if (sandbox.window.Vualtoo?.version !== version || sandbox.window.Vualtoo?.edition !== edition || typeof sandbox.window.Vualtoo?.createVualtoo !== 'function'
      || sandbox.window.Vualtoo?.coexistence?.protocol !== 1) {
      throw new Error(`Build metadata mismatch for ${edition}; rebuild version ${version} before packaging.`);
    }
    const basename = `vualtoo-${version}-${edition}`;
    const replacements = { VERSION: version, EDITION: edition, SCRIPT_FILE: script,
      // Embedded data stays local; escape < so translated text cannot end the script element.
      EXAMPLE_I18N: JSON.stringify(exampleTranslations).replaceAll('<', '\\u003c') };
    const payload = {
      ...Object.fromEntries(Object.entries(templates).map(([name, source]) => [name, renderTemplate(source, replacements, name)])),
      ...Object.fromEntries(Object.entries(documentation).map(([name, source]) => {
        const language = name.split('/')[1];
        const label = exampleTranslations[language][edition === 'development' ? 'editionDevelopment' : 'editionProduction'];
        return [name, renderTemplate(source, { ...replacements, EDITION_LABEL: label }, name)];
      })),
      ...Object.fromEntries(Object.entries(examples).map(([name, source]) =>
        [name, /\.(md|html)$/.test(name) ? renderTemplate(source, replacements, name) : source])),
      'LICENSE': await read('LICENSE'),
      'LICENSES/CC0-1.0.txt': await read('LICENSES/CC0-1.0.txt'),
      'THIRD_PARTY_NOTICES.md': await read('THIRD_PARTY_NOTICES.md'),
      ...Object.fromEntries(Object.entries(sourcePayload).map(([name, content]) => ['source/' + name, content])),
      'vualtoo/vualtoo.css': await read(`dist/${edition}/toolbar.css`),
      [`vualtoo/${script}`]: runtime
    };
    const files = Object.keys(payload).sort().map(name => ({ path: name, bytes: payload[name].byteLength, sha256: sha256(payload[name]) }));
    payload['manifest.json'] = json({
      schemaVersion: 1, name: metadata.name, version, edition, license: metadata.license, sourceCommit, sourceDirty,
      source: { directory: 'source/', archive: preparedSource.filename, sha256: preparedSource.sha256 },
      runtime: { script: `vualtoo/${script}`, stylesheet: 'vualtoo/vualtoo.css', modes: ['full', 'light'], selfContained: true, coexistenceProtocol: 1 },
      documentation: { languages, documents, entryPoint: 'README.md', installationEntryPoint: 'INSTALLATION.md' },
      files
    });
    const bytes = zipPayload(payload, basename);
    prepared.push({ edition, filename: `${basename}.zip`, rootDirectory: basename, sha256: sha256(bytes), bytes: bytes.byteLength, files, content: bytes });
  }
  // Validate both editions and all inputs before replacing any release file.
  const destination = await verifiedOutput(outputDir);
  const allPrepared = [...prepared, preparedSource];
  const outputs = [...allPrepared.map(archive => archive.filename), 'checksums.sha256', 'release-manifest.json'];
  for (const name of outputs) {
    const existing = await lstat(path.join(destination, name)).catch(error => { if (error.code !== 'ENOENT') throw error; });
    if (existing && (!existing.isFile() || existing.isSymbolicLink())) throw new Error(`Refusing to overwrite an unexpected release output: ${name}`);
  }
  const archives = [];
  for (const { content, ...archive } of allPrepared) {
    archive.path = path.join(destination, archive.filename);
    await writeFile(archive.path, content);
    archives.push(archive);
  }
  const packages = archives.filter(archive => archive.edition !== 'source');
  const sourceArchive = archives.find(archive => archive.edition === 'source');
  const checksumsPath = path.join(destination, 'checksums.sha256');
  await writeFile(checksumsPath, archives.map(archive => `${archive.sha256}  ${archive.filename}\n`).join(''));
  const manifestPath = path.join(destination, 'release-manifest.json');
  await writeFile(manifestPath, json({ schemaVersion: 1, name: metadata.name, version, sourceCommit, sourceDirty,
    archives: archives.map(({ edition, filename, sha256, bytes }) => ({ edition, filename, sha256, bytes })) }));
  return { version, sourceCommit, sourceDirty, outputDir: destination, packages, sourceArchive, checksumsPath, manifestPath };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const result = await buildPackages();
  for (const archive of [...result.packages, result.sourceArchive]) console.log(`${archive.sha256}  ${path.relative(root, archive.path)}`);
}
