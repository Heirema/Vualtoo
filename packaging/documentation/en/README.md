# Vualtoo {{VERSION}} — {{EDITION_LABEL}}

This kit lets you manually install the Vualtoo reading assistance toolbar on your website. It includes **Full** and **Light** modes, all five languages and both diagnostics.

The **development** edition provides formatted JavaScript for reading and debugging. The **production** edition provides minified JavaScript. Their API, features and diagnostics are identical; there is no `edition` option to set.

Coexistence is automatic at initialization, with site priority on each page. No presence marker needs to be copied manually; see the [API](API.md). Browser support is currently simulated in tests: this kit delivers or installs neither a browser extension nor a WordPress extension.

## Narrow screens and touch input

Mobile support is included in the two runtime files; no extra stylesheet or script is required. At widths up to 1199 CSS pixels, controls wrap onto multiple rows, touch targets are at least 44 CSS pixels high, and Help has a visible scrollbar. The toolbar can scroll vertically when needed to preserve a reading area.

If your page used the separate mobile experiment, remove its `vualtoo-mobile-test.css` and `vualtoo-mobile-test.js` references when upgrading. Do not load those adapters alongside the new kit.

In Light, tap a cell to move the active Table focus highlight. The ruler and, in Full, the reading mask follow page scrolling from 20% to 95% of the visible area below the toolbar, clamped to remain fully visible. The mask height temporarily adapts to the available space without changing the saved preference. In Full, dragging over text moves the active magnifier; turn it off to restore normal scrolling on that text. Links and fields remain usable. On wide screens, the aids retain their usual movement.

Include the usual mobile viewport tag in the page head:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Try the kit

1. Extract the entire ZIP into a folder.
2. Open [exemple.html](../../exemple.html?lang=en) in your browser without moving its files.
3. Click the eye button to open the toolbar. The **Full** and **Light** links let you try both modes.
4. Follow [INSTALLATION.md](INSTALLATION.md) to integrate Vualtoo into your own page.

The example works directly through file access (`file://`) and from an HTTP server, including in a subfolder. Its resources are local: no requests to external services are needed.

## Contents

```text
README.md
INSTALLATION.md
exemple.html
manifest.json
examples/
  README.md  serve.cjs  shared.css  data.json
  vanilla-js/  jquery/  vendor/
vualtoo/
  vualtoo.css
  {{SCRIPT_FILE}}
documentation/
  fr/  en/  de/  es/  ar/
    README.md  INSTALLATION.md  API.md  SHORTCUTS.md
```

Only the two files in `vualtoo/` are needed at runtime. Keep the CSS and JavaScript from the same version and edition. The launcher eye and settings icons are embedded; the toolbar needs no additional image files.

`manifest.json` identifies the kit version and provides file hashes to check its integrity. `sourceCommit` identifies the Git base; `sourceDirty` indicates whether uncommitted changes were present when the kit was prepared.

Installation requires no Node.js, npm, jQuery, framework or CDN. UWT is a project development tool and is not part of this installation.

## Learn more

- [Installation and manual checks](INSTALLATION.md): paths, launcher, initialization, preferences and troubleshooting.
- [API](API.md): options, JSON configuration, methods and events.
- [Shortcuts](SHORTCUTS.md): Full and Light commands and reading settings.

The example offers all five languages and explicitly enables local preference storage. Its URL's `lang` parameter, followed by the browser language, determines the initial language; English is the fallback. You can choose `persistence: false` in your integration. Storage depends on the browser and the page origin; the toolbar remains usable if storage is denied.

The diagnostics help you examine the page and the toolbar. They do not provide accessibility certification or replace human checks on your website.

[Choose another language](../../README.md).

The translations are provided for review; linguistic validation still requires human review.

English educational tutorials: [vanilla JavaScript](../../examples/vanilla-js/README.md) and [jQuery](../../examples/jquery/README.md). The [examples guide](../../examples/README.md) explains launch steps and the optional small Node.js server for AJAX exercises; this server is not part of a Vualtoo installation.

In Full mode, the mouse holds the magnifier at its lower-right corner, with a small handle-shaped cursor. The frame keeps its dimensions and stays within the viewport at screen edges. Touch movement and keyboard commands retain their existing behavior.

## License and source

Vualtoo {{VERSION}} code is distributed under the [Mozilla Public License 2.0](../../LICENSE), without a customized exception. The standard secondary-license compatibility is retained.

The [editable source and rebuild instructions](../../source/README.md) are included in this kit; a standalone source archive accompanies both distributions. When redistributing, retain the notices and provide access to the exact corresponding source, including for minified bundles.

The Health Icons eye is under CC0-1.0; jQuery retains its MIT license in the example using it. Read the [third-party notices](../../THIRD_PARTY_NOTICES.md). The MPL does not automatically cover the name, logo or website editorial content.

## Auto selection: Full or Light

The developer **Auto** choice is available: `mode: "auto"` restores the Vualtoo assessment to determine Full or Light for the page. See detection, caching and instance methods in [API.md](API.md).
