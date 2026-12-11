# Vualtoo

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [العربية](README.ar.md)

Werkzeuge für Lesekomfort und visuelle Anpassungen auf Websites, betreut von **Heirema**. Die JavaScript-Werkzeugleisten **Full** und **Light** bieten Lesehilfen, Anzeigeeinstellungen und Tastaturbedienung auf Deutsch, Englisch, Französisch, Spanisch und Arabisch.

**[Präsentation und Vorführung](https://vualtoo.com/de/)** · **[Ausprobieren](https://vualtoo.com/de/essayer)** · **[Installation](https://vualtoo.com/de/installer)**

## Version 0.4.6 herunterladen

- **[Produktions-ZIP](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-production.zip)** — minimiertes JavaScript für Websites.
- **[Entwicklungs-ZIP](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-development.zip)** — lesbares JavaScript mit denselben Funktionen.
- [Zugehöriger Quellcode](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-source.zip) · [Release und Prüfsummen](https://github.com/Heirema/Vualtoo/releases/tag/v0.4.6).

Das gesamte Paket entpacken und `exemple.html` öffnen. Node.js, Frameworks, Konten oder externe Dienste sind dafür nicht erforderlich. Jedes Paket enthält beide Modi, Dokumentation in fünf Sprachen, Beispiele, Lizenzen und den zugehörigen Quellcode. Die offizielle Version ist kostenlos.

Auch **Code → Download ZIP** funktioniert: Dieses Repository enthält die kompilierten Dateien in `dist/` und ein direkt nutzbares `exemple.html`.

## Integration und Mitarbeit

Siehe [Installation](documentation/de/INSTALLATION.md), [API](documentation/de/API.md), [Tastenkürzel](documentation/de/SHORTCUTS.md) und [Beispiele](examples/README.md). Browser- und WordPress-Erweiterungen sind geplant und nicht Teil dieser JavaScript-Version. Vualtoo ergänzt eine barrierefrei gestaltete Website und stellt keine WCAG-Zertifizierung dar.

Zum Bauen mit Node.js ab Version 22 und npm: `npm ci`, `npm run build`, `npm test`. `npm run package` erzeugt beide Pakete und das Quellcodearchiv. Dieses Repository ist die offizielle Grundlage für Code, Beiträge, Fehlermeldungen und Releases. Hinweise: [CONTRIBUTING.md](CONTRIBUTING.md).

## Lizenz

Der Code steht unter der unveränderten [MPL 2.0](LICENSE), einschließlich der vorgesehenen Kompatibilität mit Sekundärlizenzen. Das Auge von Health Icons bleibt CC0-1.0, das optionale jQuery-Beispiel MIT. Siehe [Drittanbieterhinweise](THIRD_PARTY_NOTICES.md). Die Codelizenz gilt nicht automatisch für redaktionelle Website-Inhalte, den Namen oder die Identität von Vualtoo.

Kontakt: [contact@vualtoo.com](mailto:contact@vualtoo.com) · [Heiremas ORCID](https://orcid.org/0009-0003-1154-7634)

## Auto-Auswahl: Full oder Light

Die Entwickleroption **Auto** ist verfügbar: `mode: "auto"` übernimmt die Vualtoo-Auswertung zur Auswahl von Full oder Light. Erkennung, Speicherung und Methoden stehen in [API.md](documentation/de/API.md).
