# Contributing to Vualtoo

This repository is the canonical source for the public extension. Open an issue for a reproducible problem or a proposed change, then submit a focused pull request. Include the toolbar mode, language, browser, expected result and a small page that reproduces the problem. Do not include personal data, credentials or private project fixtures.

## Local checks

Use Node.js 22 or later and npm:

```sh
npm ci
npm run build
npm test
npx playwright install chromium
npm run test:ruler-focus
npm run test:package
```

`VUALTOO_CHROMIUM` may point to an existing Chromium executable. Browser checks need no private repository. Open `exemple.html` to try the compiled development bundle. The Full and Light modes and five languages must remain usable.

## Sources and generated files

Edit `src/` and the documentation templates under `packaging/`. `scripts/build.mjs` regenerates `dist/`; `scripts/package.mjs` prepares development, production and corresponding-source ZIPs with manifests and checksums. The `documentation/`, `examples/` and `exemple.html` files are public examples prepared from the released development kit. Keep them consistent when preparing a release.

Some internal JavaScript identifiers predate Vualtoo. They remain where required for runtime compatibility and reproducible builds; the historical project snapshots and private integration environment are not required here. The launcher asset is `src/assets/eye.svg`, a CC0 Health Icons drawing.

The installation ZIPs attached to release 0.4.5 are the already validated archives; their checksums stay unchanged. Their embedded source archive records the original build paths and provenance. The public source layout uses `eye.svg` and rebuilds the same runtime files. Build or packaging metadata can change ZIP bytes without changing runtime bytes; never silently replace the assets of a published version.

## Maintaining one official codebase

Experimental work may take place in a private workshop. Promote only reviewed, relevant changes through this repository; run the checks here and bring accepted public changes back into any private experiments that use them. Do not mirror the workshop history, private fixtures or working notes into public commits.

For a release, review the diff and source manifest, check license notices and archives for private data, verify the built runtime and examples, update the version and translated documentation, and publish the three ZIPs with their checksums. A new product version requires the maintainer’s approval.

Preserve MPL-2.0 notices and third-party licenses. Report suspected security or privacy issues privately to [contact@vualtoo.com](mailto:contact@vualtoo.com), without posting secrets in an issue.
