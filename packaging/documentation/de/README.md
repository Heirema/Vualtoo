# Vualtoo {{VERSION}} — {{EDITION_LABEL}}

Mit diesem Paket können Sie die Vualtoo-Werkzeugleiste mit Lesehilfen manuell auf Ihrer Website installieren. Es enthält die Modi **Full** und **Light**, alle fünf Sprachen und beide Diagnosewerkzeuge.

Die Ausgabe **development** enthält formatiertes JavaScript zum Lesen und zur Fehlersuche. Die Ausgabe **production** enthält minifiziertes JavaScript. API, Funktionen und Diagnosewerkzeuge sind identisch; Sie müssen keine Option `edition` angeben.

Die Koexistenz erfolgt bei der Initialisierung automatisch, mit Vorrang der Website auf jeder Seite. Es muss keine Präsenzmarkierung manuell kopiert werden; siehe [API](API.md). Der Browser wird derzeit in Tests simuliert: Dieses Paket liefert oder installiert weder eine Browser- noch eine WordPress-Erweiterung.

## Schmale Bildschirme und Touchbedienung

Die mobile Anpassung ist in den beiden Laufzeitdateien enthalten; zusätzliche Stylesheets oder Skripte sind nicht erforderlich. Bis zu einer Breite von 1199 CSS-Pixeln verteilen sich die Bedienelemente auf mehrere Zeilen. Berührungsflächen sind mindestens 44 CSS-Pixel hoch, und die Hilfe besitzt eine sichtbare Bildlaufleiste. Bei Bedarf lässt sich die Werkzeugleiste vertikal scrollen, damit ein Lesebereich erhalten bleibt.

Falls Ihre Seite den separaten mobilen Versuch verwendet hat, entfernen Sie beim Update die Verweise auf `vualtoo-mobile-test.css` und `vualtoo-mobile-test.js`. Laden Sie diese Anpassungen nicht zusätzlich zum neuen Kit.

In Light wählen Sie bei aktivem Tabellenfokus eine Zelle durch Antippen aus. Die Hilfslinie und in Full die Lesemaske folgen dem Scrollfortschritt der Seite von 20 % bis 95 % des sichtbaren Bereichs unter der Leiste; ihre Position wird so begrenzt, dass sie vollständig sichtbar bleiben. Die Maskenhöhe passt sich vorübergehend dem verfügbaren Platz an, ohne die gespeicherte Einstellung zu ändern. In Full bewegen Sie die aktive Lupe durch Ziehen auf dem Text; deaktivieren Sie sie, um dort wieder normal zu scrollen. Links und Eingabefelder bleiben bedienbar. Auf breiten Bildschirmen bleibt die gewohnte Bewegung der Lesehilfen erhalten.

Fügen Sie im Seitenkopf das übliche mobile Viewport-Tag ein:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Paket ausprobieren

1. Entpacken Sie die ZIP-Datei vollständig in einen Ordner.
2. Öffnen Sie [exemple.html](../../exemple.html?lang=de) im Browser, ohne die zugehörigen Dateien zu verschieben.
3. Klicken Sie auf die Schaltfläche mit dem Auge, um die Werkzeugleiste zu öffnen. Über die Links **Full** und **Light** können Sie beide Modi ausprobieren.
4. Folgen Sie [INSTALLATION.md](INSTALLATION.md), um Vualtoo in Ihre eigene Seite einzubinden.

Das Beispiel funktioniert direkt beim Dateizugriff (`file://`) und über einen HTTP-Server, auch in einem Unterordner. Alle Ressourcen sind lokal: Es sind keine Anfragen an externe Dienste erforderlich.

## Inhalt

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

Für die Ausführung werden nur die beiden Dateien im Ordner `vualtoo/` benötigt. Verwenden Sie CSS und JavaScript derselben Version und Ausgabe. Das Auge der Startschaltfläche und die Einstellungssymbole sind eingebettet; die Werkzeugleiste benötigt keine zusätzlichen Bilddateien.

`manifest.json` enthält die Paketversion und die Prüfsummen der Dateien zur Integritätsprüfung. `sourceCommit` bezeichnet den zugrunde liegenden Git-Stand; `sourceDirty` gibt an, ob bei der Paketerstellung noch nicht committete Änderungen vorhanden waren.

Für die Installation sind weder Node.js noch npm, jQuery, ein Framework oder ein CDN erforderlich. UWT ist ein Arbeitswerkzeug des Projekts und gehört nicht zu dieser Installation.

## Weitere Informationen

- [Installation und manuelle Prüfungen](INSTALLATION.md): Pfade, Startschaltfläche, Initialisierung, Einstellungen und Fehlerbehebung.
- [API](API.md): Optionen, JSON-Konfiguration, Methoden und Ereignisse.
- [Tastenkürzel](SHORTCUTS.md): Befehle in Full und Light sowie Leseeinstellungen.

Das Beispiel bietet alle fünf Sprachen und aktiviert die lokale Speicherung ausdrücklich. Der URL-Parameter `lang` und anschließend die Browsersprache bestimmen die Anfangssprache; als Rückfallsprache dient Englisch. In Ihrer Einbindung können Sie `persistence: false` wählen. Die Speicherung hängt vom Browser und vom Ursprung der Seite ab; auch bei verweigertem Speicherzugriff bleibt die Werkzeugleiste nutzbar.

Die Diagnosewerkzeuge helfen bei der Untersuchung der Seite und der Werkzeugleiste. Sie stellen keine Zertifizierung der Barrierefreiheit dar und ersetzen keine menschlichen Prüfungen auf Ihrer Website.

[Andere Sprache wählen](../../README.md).

Die Übersetzungen sind erste Fassungen zur Durchsicht; die sprachliche Freigabe erfolgt durch Menschen.

Lernbeispiele auf Englisch: [Vanilla JavaScript](../../examples/vanilla-js/README.md) und [jQuery](../../examples/jquery/README.md). Die [Anleitung](../../examples/README.md) erklärt den Start und den optionalen kleinen Node.js-Server für AJAX-Übungen; dieser Server gehört nicht zur Installation von Vualtoo.

Im Full-Modus hält die Maus die Lupe an ihrer unteren rechten Ecke; ein kleiner Cursor zeigt den Griff. Die Größe des Rahmens bleibt unverändert, und an den Bildschirmrändern bleibt er im sichtbaren Bereich. Touch-Bewegungen und Tastaturbefehle funktionieren wie bisher.

## Lizenz und Quellcode

Der Code von Vualtoo {{VERSION}} wird unter der [Mozilla Public License 2.0](../../LICENSE) ohne individuelle Ausnahme bereitgestellt. Die vorgesehene Kompatibilität mit Sekundärlizenzen bleibt erhalten.

Der [bearbeitbare Quellcode und die Build-Anleitung](../../source/README.md) sind in diesem Paket enthalten; ein eigenständiges Quellcodearchiv begleitet beide Distributionen. Bei einer Weitergabe sind die Hinweise beizubehalten und die genau zugehörigen Quellen zugänglich zu machen, auch bei minimierten Bundles.

Das Augensymbol von Health Icons steht unter CC0-1.0; jQuery behält im entsprechenden Beispiel seine MIT-Lizenz. Lesen Sie die [Hinweise zu Drittkomponenten](../../THIRD_PARTY_NOTICES.md). Die MPL gilt nicht automatisch für den Namen, das Logo oder redaktionelle Website-Inhalte.

## Auto-Auswahl: Full oder Light

Die Entwickleroption **Auto** ist verfügbar: `mode: "auto"` übernimmt die Vualtoo-Auswertung zur Auswahl von Full oder Light. Erkennung, Speicherung und Methoden stehen in [API.md](API.md).
