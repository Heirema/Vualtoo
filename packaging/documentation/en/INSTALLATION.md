# Install Vualtoo {{VERSION}}

This guide accompanies the **{{EDITION_LABEL}}** edition. The script to load is `{{SCRIPT_FILE}}`. The development and production editions have the same API and diagnostics; the first is readable for debugging, while the second is minified.

## 1. Try it before copying

Extract the entire ZIP, then open [exemple.html](../../exemple.html?lang=en) in a browser. Keep the `vualtoo/` folder at the same level as this page. Click the eye to open the toolbar, then try the Full and Light links. No server or build tool is needed for this first trial.

The example only uses `./vualtoo/vualtoo.css` and `./vualtoo/{{SCRIPT_FILE}}`. These relative paths also work over HTTP and under a path such as `/essais/vualtoo/exemple.html`.

## 2. Upload the two files to your hosting environment

Copy the `vualtoo/` folder into your website's resources, for example under `assets/`. The resulting structure is:

```text
votre-site/
  votre-page.html
  assets/
    vualtoo/
      vualtoo.css
      {{SCRIPT_FILE}}
```

The CSS and JavaScript must come from the same kit. The JavaScript embeds the Full and Light engines, translations, diagnostics, eye SVG and settings icons. No image folder, UWT, Node.js, npm, jQuery, framework or CDN is needed at runtime.

You can put the folder elsewhere; adjust the two URLs in the code below accordingly. They resolve relative to the page URL, or to its `<base>` element if it has one. File names and their case must match those uploaded to the server.

## 3. Load the CSS and choose the launcher

Add the stylesheet to your page's `<head>`. Place an **empty** container with the `vualtoo-open` class where you want the button to appear. Vualtoo inserts its eye and handles clicks; your layout and CSS determine its position on the page.

## 4. Initialize once

Load the classic script at the end of `<body>`, after the content and launcher, then call `Vualtoo.createVualtoo`. Do not add `type="module"` or `async` to this script in this example. Initialization returns a Promise.

Here is a complete page that works with the `assets/vualtoo/` structure above:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My page with Vualtoo</title>
  <link rel="stylesheet" href="./assets/vualtoo/vualtoo.css">
</head>
<body>
  <main>
    <h1>My page</h1>
    <p>My website content.</p>
    <div class="vualtoo-open"></div>
  </main>

  <script src="./assets/vualtoo/{{SCRIPT_FILE}}"></script>
  <script>
    window.vualtooReady = Vualtoo.createVualtoo({
      mode: 'full',
      language: 'en',
      persistence: true
    });
    window.vualtooReady.then(function (api) {
      window.vualtoo = api;
    }).catch(function (error) {
      console.error('Unable to initialize Vualtoo:', error);
    });
  </script>
</body>
</html>
```

Create **only one instance per document**, even if the page has multiple launchers. Empty `div`, `span`, `section` and `button` containers are accepted; prefer a `div`, as shown above. Launchers added after initialization are also detected. You do not need to create IDs for them. Reserve IDs beginning with `vualtoo-` for extension elements.

For an application that replaces its content without reloading the page, keep this instance. If you really need to recreate it, call `vualtoo.destroy()` first. Website scripts must account for Vualtoo grouping the page content inside a container; in particular, check styles or logic that assume direct children of `body`.

Initialization automatically reserves site presence through DOM protocol `1`; do not copy markers or add a `provider` or `edition` option. Closing, turning Off or switching Full/Light retains the reservation; `destroy()` removes it after cleanup. Priority applies page by page. See the [API](API.md) for timeouts, conflicts and the contract for future integrations.

## Choose options and preferences

| Option | Choices |
|---|---|
| `mode` | `'full'` or `'light'`. Both are provided in each kit. |
| `language` | `'fr'`, `'en'`, `'de'`, `'es'`, `'ar'`: French, English, German, Spanish and Arabic. Regional tags are reduced to their language; an unknown language falls back to English. |
| `persistence` | `true` requests preference storage in the browser's `localStorage`; `false` disables and removes this Vualtoo storage. |
| `configuration` | A JSON string exported by Vualtoo, to apply again when creating the instance. |

The code above explicitly sets `language: 'en'` and `persistence: true`. The multilingual example selects its language through its selector, its `lang` parameter or the browser language, with English as the fallback; it also enables local preference storage. Without an applicable preference, persistence is disabled by default. If the option is omitted, previously enabled storage can be restored. Whether the toolbar is open or closed is not saved.

Storage is specific to the browser and the website's origin (protocol, host and port). Behavior with `file://`, private browsing or browsers that deny storage can vary. The toolbar remains usable; `vualtoo.state.persistenceActive` indicates whether storage is actually active. Preferences are not automatically shared across browsers, devices or origins.

Once `window.vualtooReady` resolves, you can use the API in your code or in the console:

```js
const barre = await window.vualtooReady;
barre.open();
await barre.setOptions({ mode: 'light', language: 'en' });
const options = barre.getOptions();
const preferences = barre.getConfiguration(); // JSON string
await barre.applyConfiguration(preferences);
barre.close();
```

To provide a configuration on the next load, pass this string to `configuration` when calling `createVualtoo`. The `onConfigurationChange(json, effectiveOptions)` option also allows your own code to receive the initial state and changes, then choose how to store them. Callback functions are not included in the exported JSON.

The configuration has a versioned schema and validated values. See the [API](API.md) for accepted fields, option priorities, events and errors. No `edition` parameter is accepted: the loaded JavaScript file determines the edition.

## Run the diagnostics

The diagnostics are available in **both editions** and do not start automatically. Open the toolbar, open the browser's developer console on this page, then run the commands separately:

```js
VUALTOO_ARIA_Diag();
```

The ARIA diagnostic window lets you copy its report as Markdown. Close it before running the active self-diagnostic:

```js
await VUALTOO_TEST.runActive();
await VUALTOO_TEST.copyReport();
```

The self-diagnostic temporarily operates the controls, then restores the initial state. Wait for it to finish without using the toolbar. Its panel also lets you copy the report. If automatic copying is denied, `VUALTOO_TEST.lastReport` contains the Markdown for manual retrieval. Lines marked `MAN` require human checks. The results describe these tools' checks and do not provide accessibility certification for your website.

## Check your integration

Perform these checks on a representative page of your website, then on page types with different layouts:

1. Load the page from the intended hosting environment. Check that the CSS and JavaScript respond without 404 errors and that no initialization errors appear in the console.
2. Reach the launcher with Tab, activate it with Enter or Space, then close the toolbar. Check that no important content or buttons are hidden.
3. Try Full and then Light, in particular through `setOptions({ mode: 'light' })` and `setOptions({ mode: 'full' })` on the same instance. Check scrolling, fixed headers and small screens.
4. Test text zoom, contrasts and images with the website's actual text, tables, images and forms. Select Reset, then check the resulting state.
5. Enable the ruler and its settings; in Full, do the same with the mask. Move the aids and check that their position and colors allow you to read the content.
6. Open Help, then Shortcuts. Navigate the controls with the keyboard, try useful shortcuts and check for possible conflicts with the website's own shortcuts. The full list is in [SHORTCUTS.md](SHORTCUTS.md).
7. Choose a preference with `persistence: true`, reload the page and check that it is restored. Also check use with `persistence: false` and, if necessary, with storage denied.
8. Export and reapply a JSON configuration. Check the languages your website will use, including reading direction and Arabic labels if that language is offered.
9. Run the ARIA diagnostic and active self-diagnostic separately, copy their reports and perform the relevant `MAN` checks. Supplement these results with your visual and keyboard acceptance checks, and with the assistive technologies your visitors use.

## Troubleshooting and scope

| Symptom | Check |
|---|---|
| The eye does not appear | Check the URLs, both files' responses, file name case and console errors. The `.vualtoo-open` container must be empty; the website's CSS must not hide it. |
| `Vualtoo is not defined` | The JavaScript has not loaded, or initialization runs before it. Place the two scripts in the order shown and check for CSP blocks. |
| `Vualtoo already exists in this document.` | Creation is being called more than once. Keep a single initialization, including if your theme or tag manager already injects the script. |
| The toolbar is displayed incorrectly or content shifts | Check that the CSS from the same kit is loaded, the website's global styles, selectors targeting `body > …`, fixed elements and styles blocked by CSP. |
| Preferences are not restored | Check `persistence`, `state.persistenceActive`, the browser and the origin. A local file and the HTTP website do not necessarily share storage. |
| Report copying fails | The browser may restrict clipboard access, especially through file access or outside a secure context. Retry from the panel, or retrieve the Markdown from `VUALTOO_TEST.lastReport` for the self-diagnostic. |

### Content Security Policy (CSP)

A website that applies a CSP must allow these files to load from their location. The initialization and presentation styles in `exemple.html` are inline: you can move them into your own files to comply with your usual rules.

This is not enough to make the engine compatible with a strict CSP: Vualtoo also injects `<style>` elements, applies styles directly to elements and retains inline HTML event handlers in some engine controls, particularly in Light. Rules prohibiting these styles or handlers can therefore block part of the toolbar even if its JavaScript file is allowed. This version does not provide a general nonce mechanism for all these injections.

Review the violations reported by the browser with the person responsible for your website's security. A nonce on your initialization script does not automatically cover elements or handlers created later. Do not globally disable your CSP to install the toolbar; if its restrictions prevent the required behavior, an engine adaptation must be investigated before integration.

### Embedded documents and isolated components

An instance acts on the document in which it is created. It does not automatically change the content of an `iframe`, whether from the same origin or another origin. An embedded page you control needs its own integration and checks; browser security restrictions still apply.

The toolbar's DOM searches and styles do not automatically cross Shadow DOM roots. Components that use them, third-party content and applications with unusual layouts must be evaluated separately. The presence of Vualtoo does not by itself fix structural or navigation defects in the website.

[Kit overview](README.md) · [API](API.md) · [Shortcuts](SHORTCUTS.md) · [Other languages](../../README.md).

## License and source

Vualtoo {{VERSION}} code is distributed under the [Mozilla Public License 2.0](../../LICENSE), without a customized exception. The standard secondary-license compatibility is retained.

The [editable source and rebuild instructions](../../source/README.md) are included in this kit; a standalone source archive accompanies both distributions. When redistributing, retain the notices and provide access to the exact corresponding source, including for minified bundles.

The Health Icons eye is under CC0-1.0; jQuery retains its MIT license in the example using it. Read the [third-party notices](../../THIRD_PARTY_NOTICES.md). The MPL does not automatically cover the name, logo or website editorial content.

## Auto selection: Full or Light

The developer **Auto** choice is available: `mode: "auto"` restores the Vualtoo assessment to determine Full or Light for the page. See detection, caching and instance methods in [API.md](API.md).
