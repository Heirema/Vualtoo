# Vualtoo

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [العربية](README.ar.md)

Visual reading tools for websites, maintained by **Heirema**. Vualtoo provides **Full** and **Light** JavaScript toolbars with reading aids, display settings and keyboard controls, in English, French, German, Spanish and Arabic.

**[Presentation and live demonstration](https://vualtoo.com/en/)** · **[Try the tools](https://vualtoo.com/en/essayer)** · **[Installation guide](https://vualtoo.com/en/installer)**

## Download and try version 0.4.6

- **[Production ZIP](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-production.zip)** — minified JavaScript, ready to install on a website.
- **[Development ZIP](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-development.zip)** — readable JavaScript, with the same features.
- [Corresponding source ZIP](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-source.zip) · [All release files and checksums](https://github.com/Heirema/Vualtoo/releases/tag/v0.4.6).

Extract an entire installation ZIP and open `exemple.html`. No Node.js, framework, account or external service is required. Each kit includes both toolbar modes, documentation in five languages, examples, licenses and corresponding sources. The official version is free of charge.

You can also use GitHub’s **Code → Download ZIP** and open this repository’s `exemple.html`: the compiled development files are included in `dist/`.

## Integrate

After extracting the **development kit**, include its two runtime files and initialize the launcher:

```html
<link rel="stylesheet" href="vualtoo/vualtoo.css">
<div class="vualtoo-open"></div>
<script src="vualtoo/vualtoo.js"></script>
<script>
  Vualtoo.createVualtoo({ mode: 'auto', language: 'en', persistence: false });
</script>
```

For the production kit, use `vualtoo/vualtoo.min.js`. See the [API](documentation/en/API.md), [shortcuts](documentation/en/SHORTCUTS.md) and [examples](examples/README.md).

Vualtoo helps visitors adapt their reading experience. It complements an accessible website; it does not certify WCAG or other accessibility compliance. Browser and WordPress extensions are planned and are not included in this JavaScript release.

## Build and contribute

With Node.js 22 or later and npm: `npm ci`, then `npm run build`. Run `npm test` for unit checks and `npm run package` to generate both installation kits and the corresponding-source archive. Browser checks are described in [CONTRIBUTING.md](CONTRIBUTING.md).

This repository is the official source for contributions, issues and releases. Keep experiments and private integration fixtures outside it. Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a change.

## License

The extension code is licensed under the unmodified [Mozilla Public License 2.0](LICENSE), with its standard secondary-license compatibility. The Health Icons eye is separately CC0-1.0; the optional jQuery example is MIT. See [third-party notices](THIRD_PARTY_NOTICES.md). The code license does not automatically cover website editorial content, the Vualtoo name or its identity.

Contact: [contact@vualtoo.com](mailto:contact@vualtoo.com) · [Heirema’s ORCID](https://orcid.org/0009-0003-1154-7634)

## Auto selection: Full or Light

The developer **Auto** choice is available: `mode: "auto"` restores the Vualtoo assessment to determine Full or Light for the page. See detection, caching and instance methods in [API.md](documentation/en/API.md).
