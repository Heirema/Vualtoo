# Vualtoo 0.4.5 — educational examples

These English tutorials complement the existing [multilingual quick demo](../exemple.html). Both use the same Vualtoo 0.4.5 runtime included in this repository and expose the same page content and interactions.

- [Vanilla JavaScript guide](vanilla-js/README.md) — [open the page](vanilla-js/index.html)
- [jQuery guide](jquery/README.md) — [open the page](jquery/index.html)

## Run all examples locally

1. Download and extract the **whole repository ZIP** and keep its directory structure.
2. Open a terminal in the extracted kit's root folder.
3. Run:

```sh
node examples/serve.cjs
```

4. Keep that terminal open and use the addresses it prints:
   - Quick demo: http://127.0.0.1:4191/exemple.html
   - Vanilla JS: http://127.0.0.1:4191/examples/vanilla-js/index.html
   - jQuery: http://127.0.0.1:4191/examples/jquery/index.html
5. Press **Ctrl+C** in that terminal to stop.

The teaching server uses only Node.js standard modules. No npm install, build, database, account or Internet connection is needed. Use a supported Node.js release; Node.js is needed only for this optional local server, not by the Vualtoo runtime. Any ordinary static HTTP server can serve the extracted kit instead.

If the port is occupied, run `node examples/serve.cjs 4192` and use the new addresses printed. You can also use an absolute path to the script from another working directory. Avoid serving only a tutorial subfolder: its relative links also need the repository's `dist/development/` files.

Opening the educational HTML files directly may allow the toolbar and form to work, but JSON loading through `file://` is not a supported launch method. Use HTTP for the complete exercise. The existing multilingual quick demo remains suitable for direct opening.

## What to inspect

| File | Responsibility |
|---|---|
| `index.html` in each tutorial | Content, accessible labels, launcher and local CSS/script links |
| `example.js` in each tutorial | Minimal initialization first, optional host interactions second |
| `shared.css` | Host page appearance, shared by both tutorials |
| `data.json` | Local response loaded through fetch or jQuery AJAX |
| `serve.cjs` | Optional local HTTP server; never part of a website integration |
| `vendor/` | jQuery 3.7.1 and its upstream license, used only by the jQuery tutorial |

For a real integration, copy only the kit's CSS and runtime JavaScript, add the launcher and initialize the public API as described in the [installation guide](../documentation/en/INSTALLATION.md). The tutorial layout, server and sample data are not runtime requirements.

## Suggested learning path

1. Run either page and try all four interaction blocks.
2. Open Vualtoo using its eye or the page button. Turn on a reading aid, then repeat the same interactions.
3. Switch Full/Light using the buttons; `?mode=light` also selects the initial mode.
4. Compare both `example.js` files: DOM events versus `.on()`, DOM creation versus jQuery creation, `fetch` versus `$.getJSON`.
5. Modify one label or add a sample JSON item. Refresh and check your prediction.
6. Stop the server to observe a failed JSON request, restart it, then retry. The load button should become usable again.

Manual checks: a click toggles the panel once, added rows can be removed, form input appears as text without navigation, and the JSON request lists three aids. These interactions should remain usable with Vualtoo active. Observations here are not a guarantee for every framework or jQuery plugin.

## Preferences and reset

Both tutorials set `persistence: false`: settings stay in memory during the page visit, with no identity cookie, database or saved preference. Reload to reset the tutorial. The separate multilingual quick demo explicitly enables local preference storage; see its documentation for that behavior.

You can inspect `window.vualtoo` in DevTools, for example `vualtoo.getConfiguration()`. Full API options are in the [API guide](../documentation/en/API.md).

## jQuery source

The bundled jQuery 3.7.1 file is from https://code.jquery.com/jquery-3.7.1.min.js. Its [upstream MIT license](vendor/jquery-LICENSE.txt) applies to that library. This third-party notice does not choose or change Vualtoo's own distribution license.

## License and source

The Vualtoo 0.4.5 example code is under [MPL 2.0](../LICENSE). The [corresponding sources](../source/README.md) are included. jQuery retains its MIT license in vendor/jquery-LICENSE.txt; the Health Icons eye is CC0-1.0. See [third-party notices](../THIRD_PARTY_NOTICES.md).
