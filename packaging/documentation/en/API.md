# Vualtoo API {{VERSION}} — {{EDITION_LABEL}}

## Load the extension

The kit contains a classic script in `vualtoo/`: `vualtoo.js` for development or `vualtoo.min.js` for production, together with `vualtoo.css`. They work through file access and HTTP. Load the CSS and JavaScript from the same distribution, then create only one instance per document. The launcher and reading settings images are embedded in the JavaScript.

```html
<link rel="stylesheet" href="./vualtoo/vualtoo.css">
<script src="./vualtoo/{{SCRIPT_FILE}}"></script>
<div class="vualtoo-open" style="position:fixed;top:1rem;right:1rem"></div>
<script>
(async function () {
  const options = {
    mode: 'full',
    language: 'en',
    persistence: false,
    configuration: '{"schema":"VUALTOO_CONFIGURATION_V1","schemaVersion":1,"zoom":1}'
  };
  window.accessibility = await Vualtoo.createVualtoo({
    ...options,
    onConfigurationChange(json, effectiveOptions) {
      // The page can store, modify or pass this data to its own code.
      console.log(json, effectiveOptions);
    }
  });
})();
</script>
```

The exact eye SVG is embedded in the JavaScript: no launcher SVG file needs to be referenced. The extension detects empty `.vualtoo-open` containers (div, span, section or button), inserts the button and handles its clicks. No ID is needed; multiple locations and locations added after initialization are supported. The page retains control of their position.

The development and production kits both include the ARIA diagnostic and active self-diagnostic. There is no `edition` option. The script path determines the package; `Vualtoo.edition` is informational metadata. The development JavaScript is formatted for reading, while the production JavaScript is minified. Function names are retained and no diagnostic function is removed.

## Coexistence per document

`Vualtoo.createVualtoo` automatically reserves the site's presence before changing any content. Loading the library alone reserves nothing. No presence tag or attribute needs to be copied manually; `provider` and `edition` are not accepted `createVualtoo` options.

The public contract uses attributes on the `html` element, shared across isolated JavaScript worlds:

| Attribute | Value |
|---|---|
| `data-vualtoo-provider` | `site` or `browser` |
| `data-vualtoo-protocol` | `1` |
| `data-vualtoo-version` | Provider's semantic version; independent of the protocol version |
| `data-vualtoo-status` | `initializing` or `ready` |
| `data-vualtoo-instance` | Opaque token identifying the owner |

Closing the toolbar, turning it Off or switching Full/Light retains this reservation. `destroy()` and initialization failure remove it after effects and resources have been cleaned up. The site has priority on each page; other documents remain independent. The future WordPress integration will use the same site engine and protocol, with `provider: 'site'`.

`Vualtoo.coexistence` exposes `protocol: 1`, `inspect(document)` to inspect presence without changing it, and `acquire(document, { provider, version, onRelease, timeoutMs })`. `acquire` returns a `Promise` of a lease, or `null` for a `browser` provider when a site is present or waiting for priority. A lease exposes `ready()` to mark successful initialization and `release()` to release its own reservation after cleanup. A `browser` provider must supply `onRelease` and finish removing its effects, including any asynchronous cleanup, before release. An old lease cannot remove another owner's reservation.

If a browser already owns the page, the site writes the `data-vualtoo-request` attribute on `html`, containing the JSON `{"protocol":1,"provider":"site","id":"…"}`. `id` identifies the request. The site waits for cleanup acknowledgement before reserving and applying its effects; a pending request prevents a browser from taking the page again. The default timeout is `3000` ms, adjustable with `timeoutMs`. Incompatible markers are never overwritten.

| Error code | Situation |
|---|---|
| `VUALTOO_ALREADY_INSTALLED` | Another site instance already exists; the message remains `Vualtoo already exists in this document.` |
| `VUALTOO_COEXISTENCE_TIMEOUT` | Requested cleanup was not acknowledged within the timeout |
| `VUALTOO_COEXISTENCE_CONFLICT` | The marker is invalid or uses an unknown protocol; initialization remains blocked |

Attribute names, JSON keys, technical values and codes are identical in all languages. Browser coexistence is tested with a simulation: this kit delivers or installs neither a browser extension nor a WordPress extension.

## Input and output options

| Option | Values and effect |
|---|---|
| `mode` | `auto`, `light` or `full`. Auto restores the page assessment; Full remains the initial choice when mode is omitted and no preference applies. |
| `language` | `fr`, `en`, `de`, `es`, `ar`; regional tags are reduced to their language. English is the fallback. |
| `persistence` | Boolean. First launch: `false`. `true` saves the current configuration and its changes in localStorage. `false` removes only this Vualtoo storage. A previously enabled preference is restored if the call does not explicitly set this option. |
| `configuration` | A JSON string to apply again, using the schema below. Exported values are normalized by the current mode's engine. |
| `onConfigurationChange` | Function `(json, effectiveOptions)`. Receives changes and the initial state. Only available in the JavaScript object; functions are not included in the copyable JSON. |

`document` allows an explicit DOM connection and is not included in the JSON. The launcher connects through its class, without a DOM `launcher` option. Whether the toolbar is open or closed is not a persistent preference.

Storage uses `vualtoo:configuration:v2`. Old preferences from the settings prototype are ignored. The scope of localStorage depends on the browser and the page origin, especially through file access; if storage is denied, the extension remains usable and `state.persistenceActive` stays false. The page can then use the callback for its own storage.

## Instance methods

| Method | Result |
|---|---|
| `getOptions()` | New JSON-serializable object containing mode, language, persistence and JSON configuration. |
| `setOptions(partial)` | Promise; validates and then applies the supplied options. An explicit mode takes precedence over the configuration's mode. |
| `getConfiguration()` | JSON configuration string. |
| `applyConfiguration(jsonOrObject)` | Promise; validates and then merges the supplied fields. Can change the mode if it is included in the configuration. |
| `open()` / `close()` | Opens or closes the toolbar. |
| `state` | Effective engine state, open state, language, package metadata, `persistenceActive` and exportable options. |
| `destroy()` | Removes the engine, injected buttons and diagnostics; restores the launcher containers. The integrator retains ownership of their containers and window. |

Examples:

```js
const current = accessibility.getOptions();
await accessibility.setOptions({ language: 'de', persistence: true });
await accessibility.applyConfiguration({ zoom: 2, contrast: 'medium', imageMode: 1 });
const json = accessibility.getConfiguration();
await accessibility.applyConfiguration(json);
```

Validation errors have a stable `code` and, where needed, `field`. `Vualtoo.formatError(language, error)` produces the translated message. Failed validation does not partially change the options. The document events `vualtoo-change` and `vualtoo-options` provide the effective state and options, respectively, in `detail`.

## JSON configuration

The public schema is `VUALTOO_CONFIGURATION_V1`, `schemaVersion: 1`. Key names and technical values remain the same across languages.

| Fields | Values |
|---|---|
| `mode` | `light` / `full` |
| `enabled` | Boolean On/Off |
| `barStyle` | `0`, `1`, `2` |
| `zoom` | Integer; effective range in Light: −1 to 5, in Full: −2 to 4 |
| `contrast` | `normal`, `light`, `medium`, `dark` |
| `imageMode` | `0` normal images, `1` frame, `2` light filter |
| `line`, `uppercase`, `ruler`, `zebra` | Booleans shared by both modes |
| `bold`, `font`, `mask`, `column`, `focus`, `scrollbar`, `loupe` | Full preferences; no effect in Light, but retained for the return to Full |
| `tab` | `texte`, `affichage`, `lecture`, `navigation`, `outils`; saved Full tab |
| `rulerThickness`, `rulerColor` | Integer indices from `0` to `3`, shared by Full and Light. The second thickness preserves each mode's native ruler. |
| `maskHeight`, `maskColor` | Integer indices from `0` to `3`. Only affect Full; retained when switching to Light. The color affects the central window without changing the outer overlay. |

A configuration imported with `column: true` retains this choice while the toolbar is closed; Columns activates when it opens. `state` exposes the current effect, while the JSON retains the pending choice. The engine's rules still apply: for example, the magnifier does not activate when the aids are Off. Reset and the reset shortcut also clear Full preferences retained while using Light.

Each reading setting offers four steps. The initial values are `rulerThickness: 1`, `rulerColor: 1`, `maskHeight: 1`, `maskColor: 0`. A configuration from batch 1 is still accepted; missing settings receive these initial values. They are exported and reapplied in the same JSON as the other preferences. Persistence is still controlled by the `persistence` option.

The settings button appears on the Ruler control, and on Mask in Full, only when the aid is active. The popup stays within the toolbar's height and makes its other controls unavailable. Both sliders apply the choice immediately. Close or Escape returns focus to the settings button without disabling the aid. Reset preserves these personal preferences; the existing movement of aids with the arrow keys remains available.

The list of shortcuts for the active toolbar is available in the help window's **Shortcuts** tab. See the [command table](SHORTCUTS.md).

## Integration and diagnostics

Keep the Promise returned by `Vualtoo.createVualtoo`, then its instance, as in `exemple.html`. You can choose your own variable (`window.vualtoo` in this example). Any website settings window uses this same API; it does not need to maintain a second configuration state.

Only in the UWT development environment is the instance named `window.UWT_VUALTOO`. Its settings window contains editable JSON fields, with explicit application. UWT is not required to integrate the extension into your website.

The window contains neither diagnostic buttons nor a results area. A toolbar must be open to run the following console commands:

```js
VUALTOO_ARIA_Diag();                 // Development and production
await VUALTOO_TEST.runActive();      // Development and production
await VUALTOO_TEST.audit();          // Passive audit, both packages
await VUALTOO_TEST.copyReport();     // Copy the latest active report as Markdown
```

The ARIA diagnostic preserves the native analyzer from the Watoo reference, with an HTML inventory in place of the WebDev field list. Its report window offers Markdown copying. The self-diagnostic preserves the seven native active test families: ARIA, styles, Full, Light, images, Table focus and reset. It restores the initial state and suspends persistence writes and configuration callbacks while running. Lines marked `MAN` remain manual visual checks.

The self-diagnostic copy panel closes after successful copying is confirmed, through the Clipboard API or the fallback mechanism. A failure leaves it available for retry; `VUALTOO_TEST.lastReport` retains the Markdown. No audit starts automatically on loading or opening the toolbar.

The ARIA information is shown once when the toolbar first opens, in both packages. The self-diagnostic launch information is shown once on the first launcher click, also in both packages. The diagnostic does not provide accessibility certification: its criteria are those of the reference. The UWT section **17 · Without ARIA** provides HTML reference examples for observing the recommendations without changing the page.

[Kit overview](README.md) · [Installation](INSTALLATION.md) · [Shortcuts](SHORTCUTS.md) · [Other languages](../../README.md).

## License and source

Vualtoo {{VERSION}} code is distributed under the [Mozilla Public License 2.0](../../LICENSE), without a customized exception. The standard secondary-license compatibility is retained.

The [editable source and rebuild instructions](../../source/README.md) are included in this kit; a standalone source archive accompanies both distributions. When redistributing, retain the notices and provide access to the exact corresponding source, including for minified bundles.

The Health Icons eye is under CC0-1.0; jQuery retains its MIT license in the example using it. Read the [third-party notices](../../THIRD_PARTY_NOTICES.md). The MPL does not automatically cover the name, logo or website editorial content.

## Auto selection: Full or Light

Developers can request `mode: "auto"`. The engine uses the Vualtoo criteria and weights: node, table and cell counts, structural markers, overflow, inline styles, nesting depth and DOM scan time. Scores of 70 or higher select Light; otherwise Full. It scans at most 1,800 elements, with layout reads for the first 900. This is not a screen-width switch or an accessibility certification.

With `persistence: true`, the Auto result is cached per host and path for 30 days under `VUALTOO_MODE_PAGE::…`. With `persistence: false`, this cache is neither read nor written; assessment remains available. Unavailable storage does not block the toolbar.

`getResolvedMode()` returns `full` or `light`. `getDetectionDetails()` returns counters, score and branch; cached results carry `fromStorage`. `getOptions().mode` retains the requested policy (`auto`), while `state.mode` and configuration JSON describe the resolved toolbar. `forgetPageMode()` clears only this page’s Auto result; then call `setMode("auto")` to reassess.

```js
const tools = await Vualtoo.createVualtoo({ mode: 'auto', persistence: true });
console.log(tools.getResolvedMode(), tools.getDetectionDetails());
```

Initial Auto creation needs no additional content movement. Reassessing an installed instance with `setMode("auto")` requires `Element.moveBefore` to preserve focus and embedded-document state. Without this primitive it refuses before mutation with `VUALTOO_AUTO_REEVALUATION_UNSUPPORTED`; explicit modes remain available.
