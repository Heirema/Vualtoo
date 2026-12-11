import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const generator = new URL('../scripts/package.mjs', import.meta.url);
assert.ok(await readFile(generator, 'utf8').catch(() => ''), 'The ZIP packaging generator must exist.');
const { buildPackages } = await import(generator.href);
const { unzipSync } = await import('fflate');
const sha256 = value => createHash('sha256').update(value).digest('hex');
const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const version = packageJson.version;
assert.equal(packageJson.license, 'MPL-2.0', 'The distribution declares its MPL code license.');
const officialLicense = await readFile(new URL('../LICENSE', import.meta.url)).catch(() => Buffer.alloc(0));
assert.ok(officialLicense.toString('utf8').startsWith('Mozilla Public License Version 2.0'), 'The official complete MPL text must accompany the distribution.');
assert.equal(sha256(officialLicense), 'fab3dd6bdab226f1c08630b1dd917e11fcb4ec5e1e020e2c16f83a0a13863e85', 'MPL text is the complete, unchanged official text.');
const sourceFiles = [
  'LICENSE', 'LICENSES/CC0-1.0.txt', 'THIRD_PARTY_NOTICES.md', 'package.json', 'package-lock.json', 'scripts/build.mjs',
  'src/aria-diagnostic.js', 'src/auto-mode.js', 'src/coexistence.js', 'src/i18n.js', 'src/keyboard.css', 'src/keyboard.js',
  'src/launcher.js', 'src/magnifier-pointer.css', 'src/magnifier-pointer.js', 'src/mobile.css', 'src/mobile.js',
  'src/options.js', 'src/reading-settings.css', 'src/reading-settings.js', 'src/reference/full.js', 'src/reference/light.js',
  'src/runtime-scope.js', 'src/self-test.js', 'src/toolbar.css', 'src/vualtoo.js', 'src/assets/eye.svg', 'src/assets/eye.svg.license',
  'tests/options.test.js', 'tests/i18n.test.js', 'tests/auto-mode.test.js', 'README.md', 'source-manifest.json'
].sort();
const languages = ['fr', 'en', 'de', 'es', 'ar'];
const documents = ['README.md', 'INSTALLATION.md', 'API.md', 'SHORTCUTS.md'];
const temporary = await mkdtemp(path.join(tmpdir(), 'vualtoo-distribution-'));
const evidence = { version, scope: process.argv.includes('--static') ? 'archive-static' : 'archive-and-browser', archives: [], browser: [], passed: false };

try {
  const expectedDirty = execFileSync('git', ['status', '--porcelain', '--untracked-files=normal'], { cwd: root, encoding: 'utf8', windowsHide: true }).trim().length > 0;
  const first = await buildPackages({ outputDir: path.join(temporary, 'first') });
  assert.equal(typeof first.sourceDirty, 'boolean', 'The package result distinguishes the Git baseline from uncommitted changes.');
  assert.equal(first.sourceDirty, expectedDirty, 'sourceDirty matches the current Git status.');
  evidence.sourceCommit = first.sourceCommit;
  evidence.sourceDirty = first.sourceDirty;
  let second;
  const initialCwd = process.cwd();
  try {
    process.chdir(temporary);
    second = await buildPackages({ outputDir: path.join(temporary, 'unrelated', 'second') });
  } finally { process.chdir(initialCwd); }
  assert.equal(first.version, version);
  assert.equal(first.packages.length, 2, 'Exactly two distributions are generated.');
  const sourceZip = first.sourceArchive;
  assert.equal(sourceZip.filename, 'vualtoo-' + version + '-source.zip');
  const sourceBytes = await readFile(sourceZip.path);
  assert.equal(sha256(sourceBytes), sourceZip.sha256);
  assert.deepEqual(sourceBytes, await readFile(second.sourceArchive.path), 'The standalone source archive is reproducible.');
  const sourceEntries = unzipSync(sourceBytes);
  const sourceRoot = path.join(temporary, 'source-rebuild');
  assert.deepEqual(Object.keys(sourceEntries).sort(), sourceFiles.map(name => sourceZip.rootDirectory + '/' + name).sort());
  const sourceManifest = JSON.parse(Buffer.from(sourceEntries[sourceZip.rootDirectory + '/source-manifest.json']).toString('utf8'));
  assert.equal(sourceManifest.version, version);
  assert.equal(sourceManifest.license, 'MPL-2.0');
  assert.deepEqual(sourceManifest.files.map(file => file.path).sort(), sourceFiles.filter(name => name !== 'source-manifest.json'));
  for (const file of sourceManifest.files) assert.equal(sha256(sourceEntries[sourceZip.rootDirectory + '/' + file.path]), file.sha256);
  for (const [entry, bytes] of Object.entries(sourceEntries)) {
    const name = entry.slice(sourceZip.rootDirectory.length + 1);
    assert.ok(sourceFiles.includes(name) && !name.split('/').includes('..'));
    assert.doesNotMatch(Buffer.from(bytes).toString('utf8'), /\b[A-Z]:\\|(?:password|client_secret|api_key)\s*[:=]\s*["'][^"']+["']/i, name + ': no private paths or assigned secrets.');
    const filename = path.join(sourceRoot, name);
    await mkdir(path.dirname(filename), { recursive: true }); await writeFile(filename, bytes);
  }
  assert.equal(sha256(await readFile(path.join(sourceRoot, 'src/assets/eye.svg'))), 'cd52441747a335088df913b2c1f098deee87561454cc04b1ad1eedeead5b9fec', 'The approved CC0 eye is exported unchanged.');
  assert.equal(sha256(await readFile(path.join(sourceRoot, 'LICENSES/CC0-1.0.txt'))), 'a2010f343487d3f7618affe54f789f5487602331c0a8d03f49e9a7c547cf0499');
  assert.deepEqual(JSON.parse(await readFile(path.join(sourceRoot, 'package.json'), 'utf8')).scripts, { build: 'node scripts/build.mjs', test: 'node --test tests/options.test.js tests/i18n.test.js tests/auto-mode.test.js' });
  // Use only the installed, locked toolchain. The extracted build has no Git,
  // private host, configuration or source checkout dependency.
  await symlink(path.join(root, 'node_modules'), path.join(sourceRoot, 'node_modules'), 'junction');
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: sourceRoot, windowsHide: true, stdio: 'pipe' });
  for (const [name, digest] of Object.entries(sourceManifest.runtimeHashes)) assert.equal(sha256(await readFile(path.join(sourceRoot, name))), digest, name + ': autonomous source rebuild exactly matches the distributed runtime.');
  evidence.source = { filename: sourceZip.filename, sha256: sourceZip.sha256, files: sourceFiles.length, autonomousRebuild: true, exactRuntimeHashes: true };
  const extracted = path.join(temporary, 'extracted');
  const installations = [];
  for (const archive of first.packages) {
    const bytes = await readFile(archive.path);
    const other = second.packages.find(candidate => candidate.edition === archive.edition);
    assert.deepEqual(bytes, await readFile(other.path), `${archive.edition}: ZIP bytes are independent of output path.`);
    assert.equal(sha256(bytes), archive.sha256);
    const basename = `vualtoo-${version}-${archive.edition}`;
    assert.equal(archive.filename, `${basename}.zip`);
    const entries = unzipSync(bytes);
    const script = archive.edition === 'production' ? 'vualtoo.min.js' : 'vualtoo.js';
    const payload = ['LICENSE', 'LICENSES/CC0-1.0.txt', 'THIRD_PARTY_NOTICES.md', ...sourceFiles.map(name => 'source/' + name), 'README.md', 'INSTALLATION.md', 'exemple.html', 'vualtoo/vualtoo.css', `vualtoo/${script}`,
      ...["README.md","serve.cjs","shared.css","data.json","vanilla-js/index.html","vanilla-js/example.js","vanilla-js/README.md","jquery/index.html","jquery/example.js","jquery/README.md","vendor/jquery-3.7.1.min.js","vendor/jquery-LICENSE.txt"].map(name => `examples/${name}`),
      ...languages.flatMap(language => documents.map(name => `documentation/${language}/${name}`))].sort();
    assert.deepEqual(Object.keys(entries).sort(), [...payload, 'manifest.json'].map(name => `${basename}/${name}`).sort(), 'The archive contains only its self-contained public distribution.');
    const manifest = JSON.parse(Buffer.from(entries[`${basename}/manifest.json`]).toString('utf8'));
    assert.equal(manifest.version, version);
    assert.equal(manifest.edition, archive.edition);
    assert.equal(manifest.license, 'MPL-2.0');
    assert.equal(manifest.source.sha256, sourceZip.sha256);
    assert.deepEqual(entries[basename + '/LICENSE'], new Uint8Array(officialLicense));
    for (const name of sourceFiles) assert.deepEqual(entries[basename + '/source/' + name], sourceEntries[sourceZip.rootDirectory + '/' + name]);
    assert.equal(manifest.runtime.coexistenceProtocol, 1);
    assert.match(manifest.sourceCommit, /^[a-f0-9]{40,64}$/);
    assert.equal(manifest.sourceCommit, first.sourceCommit);
    assert.equal(manifest.sourceDirty, first.sourceDirty);
    assert.deepEqual(manifest.documentation.languages, languages);
    assert.deepEqual(manifest.documentation.documents, documents);
    assert.deepEqual(manifest.files.map(file => file.path).sort(), payload);
    for (const file of manifest.files) {
      assert.equal(file.sha256, sha256(entries[`${basename}/${file.path}`]), `Manifest checksum: ${file.path}`);
      assert.equal(file.bytes, entries[`${basename}/${file.path}`].byteLength);
    }
    for (const name of payload.filter(name => /\.(md|html)$/.test(name) && !name.startsWith('source/') && name !== 'THIRD_PARTY_NOTICES.md')) {
      const content = Buffer.from(entries[`${basename}/${name}`]).toString('utf8');
      assert.doesNotMatch(content, /\{\{[^}]*\}\}/, `${name}: all template tokens are replaced.`);
      assert.ok(content.includes(version), `${name}: this release version is documented.`);
    }
    for (const name of documents) {
      const source = Buffer.from(entries[`${basename}/documentation/fr/${name}`]).toString('utf8');
      for (const language of languages) {
        const content = Buffer.from(entries[`${basename}/documentation/${language}/${name}`]).toString('utf8');
        assert.deepEqual(documentStructure(content), documentStructure(source), `${language}/${name}: sections, code examples and table coverage match French.`);
        for (const [, kind, code] of content.matchAll(/^```(html|js)\r?\n([\s\S]*?)^```/gm)) {
          if (kind === 'js') new vm.Script(`(async function () {\n${code}\n})();`, { filename: `${language}/${name}` });
          else for (const [, inline] of code.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(inline, { filename: `${language}/${name}` });
        }
        if (language !== 'fr') assert.notEqual(content, source, `${language}/${name}: full document translation exists.`);
        assert.ok(content.includes(`?lang=${language}`) || name === 'API.md' || name === 'SHORTCUTS.md');
        if (name === 'API.md' || name === 'INSTALLATION.md') {
          assert.ok(content.includes(`language: '${language}'`), `${language}/${name}: code examples select the documented language.`);
          assert.ok(content.includes(`/${script}`), `${language}/${name}: code examples use this edition's script.`);
          assert.ok(content.includes('VUALTOO_TEST.runActive()') && content.includes('VUALTOO_ARIA_Diag()'));
        }
      }
    }
    let markdownLinks = 0;
    for (const [name, content] of Object.entries(entries).filter(([name]) => name.endsWith('.md'))) {
      for (const href of relativeMarkdownLinks(Buffer.from(content).toString('utf8'))) {
        const target = path.posix.normalize(path.posix.join(path.posix.dirname(name), decodeURIComponent(href.split(/[?#]/)[0])));
        assert.ok(Object.hasOwn(entries, target), `${name}: Markdown link ${href} must exist inside the ZIP.`);
        markdownLinks++;
      }
    }
    for (const [name, content] of Object.entries(entries)) {
      assert.ok(!name.includes('\\') && !name.split('/').includes('..') && !path.posix.isAbsolute(name), 'ZIP entry paths remain relative.');
      const target = path.resolve(extracted, name);
      assert.ok(target.startsWith(path.resolve(extracted) + path.sep), 'Extraction stays in the isolated temporary directory.');
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content);
    }
    installations.push({ ...archive, directory: path.join(extracted, basename), script });
    evidence.archives.push({ edition: archive.edition, filename: archive.filename, sha256: archive.sha256, bytes: bytes.byteLength, payloadFiles: payload.length, reproducible: true, checksums: true, markdownLinks });
  }
  const development = installations.find(item => item.edition === 'development');
  const production = installations.find(item => item.edition === 'production');
  const devScript = await readFile(path.join(development.directory, 'vualtoo', development.script), 'utf8');
  const prodScript = await readFile(path.join(production.directory, 'vualtoo', production.script), 'utf8');
  assert.ok(prodScript.length < devScript.length * 0.9, 'Production JavaScript is substantially smaller than the readable development build.');
  assert.ok(prodScript.split(/\r?\n/).length <= 5, 'The production payload is minified.');
  assert.ok(devScript.split(/\r?\n/).length > 100, 'The development payload stays readable.');
  const checksumText = await readFile(first.checksumsPath, 'utf8');
  assert.deepEqual(checksumText.trim().split('\n').sort(), [...first.packages, first.sourceArchive].map(item => `${item.sha256}  ${item.filename}`).sort(), 'Release checksums describe the generated ZIP bytes.');
  assert.equal(await readFile(second.checksumsPath, 'utf8'), checksumText, 'The checksum file is reproducible.');
  const releaseManifest = JSON.parse(await readFile(first.manifestPath, 'utf8'));
  assert.equal(releaseManifest.sourceCommit, first.sourceCommit);
  assert.equal(releaseManifest.sourceDirty, first.sourceDirty);
  assert.deepEqual(releaseManifest.archives.map(item => item.sha256).sort(), [...first.packages, first.sourceArchive].map(item => item.sha256).sort());
  await assert.rejects(buildPackages({ outputDir: root }), /output|release|temporary/i, 'An output directory cannot overwrite repository files.');
  const unrelatedRelease = path.join(first.outputDir, 'vualtoo-999.0.0-development.zip');
  await writeFile(unrelatedRelease, 'Preserve another release.');
  const rebuilt = await buildPackages({ outputDir: first.outputDir });
  assert.deepEqual(rebuilt.packages.map(item => item.sha256), first.packages.map(item => item.sha256), 'A deliberate same-version rebuild preserves the ZIP bytes.');
  assert.equal(await readFile(unrelatedRelease, 'utf8'), 'Preserve another release.', 'Packaging never clears other versioned releases.');
  const invalidOutput = path.join(temporary, 'invalid-output');
  await mkdir(path.join(invalidOutput, first.packages[0].filename), { recursive: true });
  await assert.rejects(buildPackages({ outputDir: invalidOutput }), /unexpected release output/i, 'A release path occupied by a directory is never overwritten.');
  console.log('PASS ZIP allowlist, manifests, payload hashes, release checksums, minification and reproducibility outside the repository');

  if (!process.argv.includes('--static')) {
    await browserChecks(installations, extracted, evidence);
  }
  evidence.passed = true;
} catch (error) {
  evidence.error = String(error.stack || error);
  throw error;
} finally {
  await mkdir(new URL('../artifacts/', import.meta.url), { recursive: true });
  await writeFile(new URL('../artifacts/distribution-tests.json', import.meta.url), JSON.stringify(evidence, null, 2) + '\n');
  // This directory is created by mkdtemp above, never supplied by a caller.
  const actual = await realpath(temporary);
  assert.ok(path.basename(actual).startsWith('vualtoo-distribution-') && path.relative(await realpath(tmpdir()), actual).split(path.sep).length === 1);
  await rm(actual, { recursive: true, force: true });
}

function relativeMarkdownLinks(markdown) {
  let fence = null;
  const prose = markdown.split(/\r?\n/).filter(line => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      return false;
    }
    return !fence;
  }).join('\n');
  return [...prose.matchAll(/!?\[[^\]\n]*\]\(\s*(?:<([^>\n]+)>|([^\s)]+))[^)\n]*\)/g)]
    .map(match => match[1] || match[2])
    .filter(href => !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href));
}

function documentStructure(markdown) {
  return {
    headings: [...markdown.matchAll(/^(#{1,6}) /gm)].map(match => match[1].length),
    fences: [...markdown.matchAll(/^```([^\r\n]*)/gm)].map(match => match[1]),
    tableRows: [...markdown.matchAll(/^\|/gm)].length
  };
}

async function browserChecks(installations, extracted, evidence) {
  const { chromium } = process.env.VUALTOO_PLAYWRIGHT_MODULE ? await import(pathToFileURL(process.env.VUALTOO_PLAYWRIGHT_MODULE)) : await import('playwright');
  const server = createServer(async (request, response) => {
    try {
      const requestPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      if (requestPath === '/favicon.ico') { response.writeHead(204); response.end(); return; }
      const filename = path.resolve(extracted, '.' + requestPath);
      if (!filename.startsWith(path.resolve(extracted) + path.sep)) { response.writeHead(403); response.end(); return; }
      const content = await readFile(filename);
      response.writeHead(200, { 'Content-Type': ({ '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' })[path.extname(filename)] || 'application/octet-stream' });
      response.end(content);
    } catch { response.writeHead(404); response.end('Not found in the extracted installation.'); }
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const origin = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await chromium.launch({ headless: true, executablePath: process.env.VUALTOO_CHROMIUM || undefined });
    for (const installation of installations) {
      for (const protocol of ['http', 'file']) for (const mode of ['full', 'light']) for (const language of languages) {
        const address = protocol === 'http' ? `${origin}/${installation.rootDirectory}/exemple.html` : pathToFileURL(path.join(installation.directory, 'exemple.html')).href;
        await inspectPage(installation, `${address}?mode=${mode}&lang=${language}`, mode, protocol, true, language);
      }
      // Hand integration deliberately uses unrelated folders and runtime names;
      // the two files are copied only from the actual extracted archive.
      const customRoot = path.join(extracted, `independent-${installation.edition}`, 'customer', 'nested', 'page');
      await mkdir(path.join(customRoot, 'vendor'), { recursive: true });
      await writeFile(path.join(customRoot, 'vendor', 'accessibility.js'), await readFile(path.join(installation.directory, 'vualtoo', installation.script)));
      await writeFile(path.join(customRoot, 'vendor', 'accessibility.css'), await readFile(path.join(installation.directory, 'vualtoo', 'vualtoo.css')));
      await writeFile(path.join(customRoot, 'index.html'), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Independent host</title><link rel="stylesheet" href="./vendor/accessibility.css"></head><body><main><h1>Independent host</h1><p>A page installed without the example or repository.</p><div class="vualtoo-open"></div><input aria-label="Host field"></main><script src="./vendor/accessibility.js"></script><script>window.vualtooReady=Vualtoo.createVualtoo({mode:new URLSearchParams(location.search).get('mode')==='light'?'light':'full',language:'fr',persistence:false});vualtooReady.then(function(api){window.vualtoo=api;});</script></body></html>`);
      for (const mode of ['full', 'light']) {
        await inspectPage(installation, `${origin}/independent-${installation.edition}/customer/nested/page/index.html?mode=${mode}`, mode, 'http', false);
      }
    }
    await languageNavigation(installations.find(item => item.edition === 'production'));
  } finally {
    await browser?.close();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }

  async function inspectPage(installation, address, mode, protocol, example, language = 'fr') {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [], external = [], failedRequests = [], requests = [];
    page.setDefaultTimeout(8000);
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      const url = new URL(request.url());
      requests.push(url.href);
      if (/^https?:$/.test(url.protocol) && url.origin !== origin) external.push(url.href);
      if (url.protocol === 'file:' && !fileURLToPath(url).startsWith(path.resolve(extracted) + path.sep)) external.push(url.href);
    });
    page.on('requestfailed', request => failedRequests.push(request.url()));
    page.on('response', response => { if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`); });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      return /^https?:$/.test(url.protocol) && url.origin !== origin ? route.abort() : route.continue();
    });
    try {
      await page.goto(address);
      await page.waitForFunction(() => window.vualtoo && typeof window.vualtoo.getConfiguration === 'function');
      const ready = await page.evaluate(async () => ({ promise: window.vualtooReady instanceof Promise,
        sameApi: await window.vualtooReady === window.vualtoo,
        version: Vualtoo.version, edition: Vualtoo.edition, mode: vualtoo.state.mode, persistence: vualtoo.getOptions().persistence, language: vualtoo.getOptions().language,
        activeAudit: typeof VUALTOO_TEST.runActive, aria: typeof VUALTOO_ARIA_Diag,
        svg: !!document.querySelector('.vualtoo-open svg') }));
      assert.deepEqual(ready, { promise: true, sameApi: true, version, edition: installation.edition, mode, persistence: example, language, activeAudit: 'function', aria: 'function', svg: true });
      for (const [field, expected] of Object.entries({ provider: 'site', protocol: '1', version, status: 'ready' })) {
        assert.equal(await page.locator('html').getAttribute('data-vualtoo-' + field), expected, 'The independently installed kit publishes its presence.');
      }
      if (example) {
        const dictionary = JSON.parse(await readFile(new URL(`../packaging/example-i18n/${language}.json`, import.meta.url), 'utf8'));
        assert.equal(await page.locator('html').getAttribute('lang'), language);
        assert.equal(await page.locator('html').getAttribute('dir'), language === 'ar' ? 'rtl' : 'ltr');
        assert.equal(await page.locator('h1').textContent(), dictionary.pageTitle);
        assert.equal(await page.locator('.example-table caption').textContent(), dictionary.caption);
        assert.equal(await page.locator('#sample-image-description').textContent(), dictionary.svgDescription);
        assert.equal(await page.locator('#example-language').inputValue(), language);
        assert.equal(await page.locator('#example-language option').count(), 5);
        for (const target of ['full', 'light']) {
          const href = new URL(await page.locator(`#example-${target}`).getAttribute('href'), address);
          assert.equal(href.searchParams.get('lang'), language);
          assert.equal(href.searchParams.get('mode'), target);
        }
        for (const [id, name] of [['installation', 'INSTALLATION.md'], ['documentation', 'README.md']]) {
          const href = await page.locator(`#example-${id}`).getAttribute('href');
          assert.equal(href, `documentation/${language}/${name}`);
          assert.ok(await readFile(path.join(installation.directory, href)));
        }
        assert.ok((await page.locator('#integration-status').textContent()).startsWith(dictionary.ready.replace('{mode}', mode === 'full' ? 'Full' : 'Light')));
        const code = await page.locator('.example-page').evaluate(element => {
          const code = document.createElement('code'); code.textContent = 'VUALTOO_TEST.runActive()'; element.appendChild(code);
          const direction = getComputedStyle(code).direction; code.remove(); return direction;
        });
        assert.equal(code, 'ltr');
        if (language === 'ar' && mode === 'full' && protocol === 'http') {
          await page.setViewportSize({ width: 320, height: 800 });
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'Arabic example fits a narrow screen.');
          await mkdir(new URL('../artifacts/', import.meta.url), { recursive: true });
          await page.screenshot({ path: fileURLToPath(new URL(`../artifacts/distribution-${installation.edition}-ar-mobile.png`, import.meta.url)), fullPage: true });
          await page.setViewportSize({ width: 1440, height: 900 });
        }
      }
      assert.equal(await page.locator('.vualtoo-open svg').first().getAttribute('viewBox'), '0 0 48 48', 'The approved Health Icons eye is rendered.');
      assert.equal(await page.locator('.vualtoo-open svg path').first().getAttribute('d'), "M9.29285 9.29289C9.68337 8.90237 10.3165 8.90237 10.7071 9.29289L15.1478 13.7337C17.7562 12.6798 20.7209 12 24 12C32.8659 12 39.4335 16.97 42.8736 20.8642C44.4683 22.6695 44.4683 25.3305 42.8736 27.1358C41.0337 29.2186 38.2991 31.6092 34.7966 33.3825L38.7071 37.2929C39.0976 37.6834 39.0976 38.3166 38.7071 38.7071C38.3165 39.0976 37.6834 39.0976 37.2928 38.7071L32.8521 34.2663C30.2437 35.3202 27.279 36 24 36C15.134 36 8.56639 31.03 5.12635 27.1358C3.53161 25.3305 3.53161 22.6695 5.12635 20.8642C6.96626 18.7814 9.70085 16.3908 13.2033 14.6175L9.29285 10.7071C8.90232 10.3166 8.90232 9.68342 9.29285 9.29289ZM10.0256 19C10.925 18.2984 11.9177 17.6195 12.9981 17L13 17H15.5857L17.5857 19L10.0256 19ZM7.77526 20.9747C7.35889 21.3853 6.97521 21.7921 6.62527 22.1883C6.40609 22.4364 6.23875 22.7112 6.12326 23L21.5857 23L19.5857 21L7.99996 21C7.92269 21 7.84748 20.9912 7.77526 20.9747ZM6.62527 25.8117C6.40609 25.5636 6.23875 25.2888 6.12326 25L23.5857 25L25.5857 27H7.99996C7.9227 27 7.84748 27.0088 7.77526 27.0253C7.35889 26.6147 6.97521 26.2079 6.62527 25.8117ZM10.0256 29C10.925 29.7016 11.9177 30.3805 12.9981 31L13 31L29.5857 31L27.5857 29H10.0256ZM24 34C21.6707 34 19.5094 33.6233 17.5357 33L30.4642 33C28.4905 33.6233 26.3292 34 24 34ZM28.8907 27.4765L31.7432 30.3291C34.9701 26.3907 34.7345 20.5697 31.0491 16.9071C27.3786 13.2593 21.5886 13.0467 17.6709 16.2568L20.5234 19.1092C21.5042 18.4108 22.7041 18 23.9999 18C24.9262 18 25.8035 18.2099 26.5868 18.5848C26.2243 18.9468 26 19.4472 26 20C26 21.1046 26.8954 22 28 22C28.5528 22 29.0532 21.7757 29.4152 21.4132C29.79 22.1965 29.9999 23.0737 29.9999 24C29.9999 25.2958 29.5891 26.4957 28.8907 27.4765ZM33.1633 31.7492L33.3012 31.8871C36.8093 30.2338 39.5504 27.8768 41.3746 25.8117C42.3013 24.7628 42.3013 23.2372 41.3746 22.1883C39.4757 20.0386 36.5832 17.5726 32.8664 15.9134C36.9407 20.3733 37.0444 27.17 33.1633 31.7492Z");
      await page.locator('.vualtoo-open button').first().click();
      assert.equal(await page.locator('#vualtoo-bar').isVisible(), true, 'The class-based embedded launcher opens the native toolbar.');
      if (example && language === 'fr') await exercisePublicFeatures(page, mode, installation.edition, protocol);
      assert.deepEqual(errors, [], `${installation.edition}/${mode}/${protocol}: no page errors`);
      assert.deepEqual(external, [], 'The installed page never requests a repository or external resource.');
      assert.deepEqual(failedRequests, [], 'All resources requested by the independent installation exist.');
      assert.ok(requests.some(url => url.includes('.css')) && requests.some(url => /\.js(?:$|\?)/.test(url)), 'The browser loads the extracted CSS and JavaScript.');
      evidence.browser.push({ edition: installation.edition, mode, protocol, language, page: example ? 'example' : 'custom-nested-host', passed: true,
        localizedExample: example, configuration: example && language === 'fr', readingPreferences: example && language === 'fr', normalPreserves: example && language === 'fr', helpShortcuts: example && language === 'fr', ariaMarkdown: example && language === 'fr',
        activeAudit: example && language === 'fr' && installation.edition === 'production' && mode === 'light' && protocol === 'http',
        externalRequests: external.length, failedRequests: failedRequests.length, pageErrors: errors.length });
      console.log(`PASS extracted ${installation.edition}/${mode}/${protocol}/${language}/${example ? 'example' : 'custom nested host'}`);
    } finally { await page.close(); }
  }

  async function languageNavigation(installation) {
    const page = await browser.newPage({ locale: 'de-AT' });
    const address = `${origin}/${installation.rootDirectory}/exemple.html`;
    try {
      await page.goto(address + '?mode=light');
      await page.waitForFunction(() => window.vualtoo);
      assert.equal(await page.locator('html').getAttribute('lang'), 'de', 'Regional browser language selects the matching language.');
      await page.locator('#example-language').selectOption('ar');
      await page.waitForURL(/lang=ar/);
      await page.waitForFunction(() => window.vualtoo?.getOptions().language === 'ar');
      assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
      assert.equal(await page.evaluate(() => vualtoo.state.mode), 'light');
      await page.locator('#example-full').click();
      await page.waitForURL(/mode=full/);
      await page.waitForFunction(() => window.vualtoo?.state.mode === 'full');
      assert.equal(await page.locator('html').getAttribute('lang'), 'ar', 'Mode navigation preserves the selected language.');
      await page.locator('.vualtoo-open button').first().click();
      await page.evaluate(() => vualtoo.applyConfiguration({ column: true }));
      assert.equal(await page.locator('#example-language').evaluate(element => !!element.closest('[inert]')), true, 'The native column reader keeps the host controls inert.');
      await page.locator('#vualtoo-close').click();
      assert.equal(await page.locator('#example-language').evaluate(element => !!element.closest('[inert]')), false);
      await page.locator('#example-language').click();
      await page.keyboard.press('Home');
      await page.keyboard.press('Enter');
      await page.waitForURL(/lang=fr/);
      await page.waitForFunction(() => window.vualtoo?.getOptions().language === 'fr');
      assert.equal(await page.evaluate(() => vualtoo.state.mode), 'full', 'Closing the column reader restores real pointer/keyboard access to the language selector.');
      await page.goto(address + '?lang=unknown');
      await page.waitForFunction(() => window.vualtoo);
      assert.equal(await page.locator('html').getAttribute('lang'), 'en', 'Unsupported explicit language falls back to English.');
      await page.goto(address + '?lang=es-MX&mode=light');
      await page.waitForFunction(() => window.vualtoo);
      assert.equal(await page.locator('html').getAttribute('lang'), 'es', 'Explicit regional language overrides the browser language.');
      evidence.languageNavigation = { browserRegional: true, urlPriority: true, selectorReload: true, modePreservesLanguage: true, selectorAfterColumnClose: true, unknownFallback: true };
      console.log('PASS language detection, selector, mode links, access after closing Column and English fallback');
    } finally { await page.close(); }
  }
}

async function exercisePublicFeatures(page, mode, edition, protocol) {
  const presets = { rulerThickness: 3, rulerColor: 0, maskHeight: 2, maskColor: 1 };
  const configuration = await page.evaluate(async ({ presets, mode }) => {
    await vualtoo.applyConfiguration(JSON.stringify({ ...presets, ruler: true, mask: mode === 'full', tab: 'lecture' }));
    const exported = vualtoo.getConfiguration();
    await vualtoo.applyConfiguration(exported);
    return JSON.parse(vualtoo.getConfiguration());
  }, { presets, mode });
  for (const [key, value] of Object.entries(presets)) assert.equal(configuration[key], value, `${mode}: JSON roundtrip preserves ${key}`);
  const ruler = page.locator(mode === 'full' ? '#vualtoo-reading-ruler' : '#vualtoo-ruler');
  const appearance = await ruler.evaluate(element => ({ height: element.getBoundingClientRect().height, color: getComputedStyle(element).backgroundColor, border: getComputedStyle(element).borderTopColor }));
  assert.equal(appearance.height, mode === 'full' ? 8 : 12, 'The imported ruler thickness is rendered.');
  assert.equal(mode === 'full' ? appearance.color : appearance.border, 'rgb(0, 0, 0)', 'The imported ruler color is rendered.');
  await page.locator('#vualtoo-ruler-settings').click();
  assert.equal(await page.locator('[data-reading-field="rulerThickness"]').inputValue(), '3');
  assert.equal(await page.locator('[data-reading-field="rulerColor"]').inputValue(), '0');
  await page.keyboard.press('Escape');
  if (mode === 'full') {
    const mask = await page.locator('#vualtoo-reading-mask').evaluate(element => ({ height: getComputedStyle(element).height, color: getComputedStyle(element).backgroundColor }));
    assert.equal(mask.height, '160px', 'The imported mask height is rendered.');
    assert.equal(mask.color, 'rgba(255, 191, 0, 0.12)', 'The imported mask color is rendered.');
    await page.locator('#vualtoo-mask-settings').click();
    assert.equal(await page.locator('[data-reading-field="maskHeight"]').inputValue(), '2');
    assert.equal(await page.locator('[data-reading-field="maskColor"]').inputValue(), '1');
    await page.keyboard.press('Escape');
  } else {
    assert.equal(await page.locator('#vualtoo-maskbtn').count(), 0, 'Light retains the mask preferences without adding a Full tool.');
  }
  await page.locator('#vualtoo-normal').click();
  const normal = await page.evaluate(() => JSON.parse(vualtoo.getConfiguration()));
  for (const [key, value] of Object.entries(presets)) assert.equal(normal[key], value, `Normale preserves ${key}`);
  await page.locator(mode === 'full' ? '#vualtoo-aide' : '#vualtoo-help-btn').click();
  await page.locator('#vualtoo-help-shortcuts-tab').click();
  assert.equal(await page.locator('#vualtoo-help-shortcuts').isVisible(), true);
  assert.ok(await page.locator('#vualtoo-help-shortcuts tr').count() > 10, 'The native help contains the public shortcut list.');
  await page.keyboard.press('Escape');
  const diagnostic = await page.evaluate(() => ({ rows: VUALTOO_ARIA_Diag(), markdown: VUALTOO_ARIA_LAST_TEXT }));
  assert.ok(Array.isArray(diagnostic.rows));
  assert.match(diagnostic.markdown, /^# .+ARIA/m, 'The public console diagnostic supplies a Markdown report.');
  assert.match(diagnostic.markdown, /\|.*\|.*\|/);
  assert.equal(await page.locator('#vualtoo-aria-overlay').isVisible(), true);
  await page.keyboard.press('Escape');
  if (edition === 'production' && mode === 'light' && protocol === 'http') {
    const before = await page.evaluate(() => vualtoo.getConfiguration());
    const active = await page.evaluate(async () => ({ report: await VUALTOO_TEST.runActive(), rows: VUALTOO_TEST.row }));
    assert.match(active.report, /^# VUALTOO_TEST_V1/m, 'The minified ZIP exposes a working active audit.');
    assert.deepEqual(active.rows.filter(row => ['KO', 'BLK'].includes(row.split('|')[0])), [], 'The extracted production Light native audit passes.');
    assert.equal(await page.evaluate(() => vualtoo.getConfiguration()), before, 'The extracted native audit restores the configuration.');
  }
}
