# Vualtoo {{VERSION}} — corresponding source

Project maintainer: Heirema.

This directory contains the maintained source modules used for both development and production bundles of Vualtoo {{VERSION}}, their exact locked build dependencies, and the build script. It does not require the private GitHub repository, UWT, a database or any private configuration.

## Rebuild both bundles

Install a supported Node.js release with npm (Node.js 22 or later). In this directory:

~~~sh
npm ci
npm run build
~~~

The outputs are dist/development/vualtoo.js, dist/production/vualtoo.js and each edition's toolbar.css. Production is minified; development is formatted. The complete installation kit renames the production files to vualtoo.min.js and vualtoo.css.

source-manifest.json lists the exported files and their SHA-256 digests, the source Git baseline and whether uncommitted changes were present, and the exact runtime digests expected after rebuilding. No Git checkout is needed to rebuild.

## Focused unit checks

~~~sh
npx playwright install chromium
npm test
~~~

The browser is needed only for these optional checks, not for building or using Vualtoo. VUALTOO_CHROMIUM can select an existing Chromium executable.

## License

The code is under [Mozilla Public License 2.0](LICENSE), without a customized exception and with the standard secondary-license compatibility retained. The embedded Health Icons eye is separately under CC0-1.0. Read [third-party notices](THIRD_PARTY_NOTICES.md).

When distributing a bundle, provide its corresponding source and tell recipients how to obtain it. The complete installation kits include this directory. The same source is also prepared as vualtoo-{{VERSION}}-source.zip, independently of GitHub visibility.

Presentation and demonstration: https://vualtoo.com/
