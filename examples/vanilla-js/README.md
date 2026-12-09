# Vualtoo 0.4.5 — vanilla JavaScript tutorial

This English example is part of the development kit. Its content and interactions match the [jQuery tutorial](../jquery/README.md), so you can compare implementations directly.

## Launch

**Node.js is optional.** Vualtoo itself does not require Node.js or npm. For the complete tutorial, including JSON requests, serve the extracted kit with any static HTTP server you already use. Keep the whole kit available so that the relative links to `dist/development/` work.

If you choose the small Node.js server supplied with the kit, extract the complete kit first and run this command from the tutorial's folder:

```sh
node ../serve.cjs
```

Keep the terminal open, then open http://127.0.0.1:4191/examples/vanilla-js/index.html. Stop with Ctrl+C. There are no npm dependencies to install. If you already serve the kit through HTTP, use its corresponding tutorial address instead.

See the [shared examples guide](../README.md) for launching from the kit root, an alternative port and troubleshooting. Use HTTP for the JSON exercise.

## Minimal integration

In [index.html](index.html), find the local Vualtoo stylesheet, the empty `.vualtoo-open` container and the runtime script `../../dist/development/vualtoo.js`.

At the beginning of [example.js](example.js), find:

```js
document.addEventListener('DOMContentLoaded', async function () {
  const api = await Vualtoo.createVualtoo({
    language: 'en',
    mode: 'full',
    persistence: false
  });
  // Optional: await api.open();
});
```

That is the integration core. The full file adds status reporting, initial mode selection from the URL and host-page exercises. The existing Vualtoo runtime stays the same in both tutorials.

The page waits for `DOMContentLoaded` with the native browser API. It does not load jQuery. Native DOM calls manage the host page, while the Vualtoo public API manages the toolbar.

## Follow the four exercises

| Exercise | Code to inspect | Expected behavior |
|---|---|---|
| Show/hide | `addEventListener` and the `hidden` property | One click changes visibility and `aria-expanded` once |
| Dynamic rows | DOM creation and a delegated listener on the list | New rows can be removed without adding a separate listener to every button |
| Form | `value`, `textContent` and `preventDefault()` | Your text appears literally without navigating away |
| Local data | `fetch()` with `try`, `catch` and `finally` | Three aids appear; after failure the button allows a retry |

Do not replace `textContent` with HTML insertion for user input. The example deliberately displays input as plain text.

## Explore Vualtoo

Use the eye or **Open Vualtoo**. The mode buttons call `api.setMode()` and reopen the toolbar. Try text zoom or the reading ruler, then repeat the four exercises.

The example exposes `window.vualtoo` for learning in DevTools. Preferences are not saved: reload to reset. To select Light initially, append `?mode=light` to the page URL.

## Small changes to try yourself

1. Change a label in HTML and reload.
2. Add an item to [data.json](../data.json), reload its data and observe the list.
3. Change the initial mode in JavaScript, removing any overriding URL parameter.
4. Follow a button's handler and explain which statements update the host page and which call Vualtoo.

For a real site, keep the minimal integration and adapt the optional exercises to your own UI. Read the [installation guide](../../documentation/en/INSTALLATION.md) and [API guide](../../documentation/en/API.md).

## License and source

Vualtoo 0.4.5 code: [MPL 2.0](../../LICENSE). See [corresponding sources](../../source/README.md) and [third-party notices](../../THIRD_PARTY_NOTICES.md).
