# Vualtoo-API {{VERSION}} — {{EDITION_LABEL}}

## Erweiterung laden

Das Paket enthält ein klassisches Skript in `vualtoo/`: `vualtoo.js` für die Entwicklung oder `vualtoo.min.js` für die Produktion, dazu `vualtoo.css`. Die Dateien funktionieren beim Dateizugriff und über HTTP. Laden Sie CSS und JavaScript derselben Distribution und erstellen Sie anschließend nur eine Instanz pro Dokument. Die Bilder der Startschaltfläche und der Leseeinstellungen sind im JavaScript eingebettet.

```html
<link rel="stylesheet" href="./vualtoo/vualtoo.css">
<script src="./vualtoo/{{SCRIPT_FILE}}"></script>
<div class="vualtoo-open" style="position:fixed;top:1rem;right:1rem"></div>
<script>
(async function () {
  const options = {
    mode: 'full',
    language: 'de',
    persistence: false,
    configuration: '{"schema":"VUALTOO_CONFIGURATION_V1","schemaVersion":1,"zoom":1}'
  };
  window.accessibility = await Vualtoo.createVualtoo({
    ...options,
    onConfigurationChange(json, effectiveOptions) {
      // Die Seite kann diese Daten speichern, ändern oder an ihren eigenen Code weitergeben.
      console.log(json, effectiveOptions);
    }
  });
})();
</script>
```

Das originale SVG des Auges ist im JavaScript eingebettet: Sie müssen keine SVG-Datei für die Startschaltfläche referenzieren. Die Erweiterung erkennt leere Container mit `.vualtoo-open` (div, span, section oder button), fügt die Schaltfläche ein und verarbeitet ihren Klick. Eine ID ist nicht erforderlich; mehrere Positionen und nach der Initialisierung hinzugefügte Container werden unterstützt. Die Seite bestimmt weiterhin ihre Position.

Die Entwicklungs- und Produktionspakete enthalten beide die ARIA-Diagnose und die aktive Selbstdiagnose. Es gibt keine Option `edition`. Der Skriptpfad bestimmt das Paket; `Vualtoo.edition` ist eine informative Metadatenangabe. Das JavaScript der Entwicklungsausgabe ist lesbar formatiert, das der Produktionsausgabe minifiziert. Funktionsnamen bleiben erhalten, und keine Diagnosefunktion wird entfernt.

## Koexistenz pro Dokument

`Vualtoo.createVualtoo` reserviert die Präsenz der Website automatisch, bevor Inhalte verändert werden. Das Laden der Bibliothek allein reserviert nichts. Es müssen keine Präsenz-Tags oder Attribute manuell kopiert werden; `provider` und `edition` sind keine zulässigen Optionen für `createVualtoo`.

Der öffentliche Vertrag verwendet Attribute des Elements `html`, das auch in isolierten JavaScript-Welten gemeinsam zugänglich ist:

| Attribut | Wert |
|---|---|
| `data-vualtoo-provider` | `site` oder `browser` |
| `data-vualtoo-protocol` | `1` |
| `data-vualtoo-version` | Semantische Version des Anbieters; unabhängig von der Protokollversion |
| `data-vualtoo-status` | `initializing` oder `ready` |
| `data-vualtoo-instance` | Undurchsichtiges Token zur Identifikation des Eigentümers |

Schließen der Leiste, Umschalten auf Off oder Wechsel zwischen Full/Light erhält diese Reservierung. `destroy()` und eine fehlgeschlagene Initialisierung entfernen sie nach der Bereinigung aller Effekte und Ressourcen. Die Website hat auf jeder Seite Vorrang; andere Dokumente bleiben unabhängig. Die künftige WordPress-Integration wird dieselbe Website-Engine und dasselbe Protokoll mit `provider: 'site'` verwenden.

`Vualtoo.coexistence` stellt `protocol: 1`, `inspect(document)` zur unverändernden Prüfung der Präsenz und `acquire(document, { provider, version, onRelease, timeoutMs })` bereit. `acquire` gibt ein `Promise` für eine Reservierung zurück, oder `null` für einen Anbieter `browser`, wenn eine Website bereits präsent ist oder auf ihren Vorrang wartet. Eine Reservierung stellt `ready()` zum Melden der erfolgreichen Initialisierung und `release()` zur Freigabe ihrer eigenen Reservierung nach der Bereinigung bereit. Ein Anbieter `browser` muss `onRelease` bereitstellen und seine Effekte einschließlich asynchroner Bereinigung vor der Freigabe vollständig entfernen. Eine alte Reservierung kann die Reservierung eines anderen Eigentümers nicht entfernen.

Gehört die Seite bereits einem Browser, schreibt die Website das Attribut `data-vualtoo-request` auf `html` mit dem JSON `{"protocol":1,"provider":"site","id":"…"}`. `id` identifiziert die Anfrage. Die Website wartet auf die Bestätigung der Bereinigung, bevor sie reserviert und ihre Effekte anwendet; eine ausstehende Anfrage verhindert eine erneute Übernahme durch den Browser. Die Standardwartezeit beträgt `3000` ms und lässt sich mit `timeoutMs` ändern. Inkompatible Markierungen werden nie überschrieben.

| Fehlercode | Situation |
|---|---|
| `VUALTOO_ALREADY_INSTALLED` | Eine andere Website-Instanz ist bereits vorhanden; die Meldung bleibt `Vualtoo already exists in this document.` |
| `VUALTOO_COEXISTENCE_TIMEOUT` | Die angeforderte Bereinigung wurde nicht innerhalb der Wartezeit bestätigt |
| `VUALTOO_COEXISTENCE_CONFLICT` | Die Markierung ist ungültig oder verwendet ein unbekanntes Protokoll; die Initialisierung bleibt blockiert |

Attributnamen, JSON-Schlüssel, technische Werte und Codes sind in allen Sprachen identisch. Die Browser-Koexistenz wird mit einer Simulation getestet: Dieses Paket liefert oder installiert weder eine Browser- noch eine WordPress-Erweiterung.

## Ein- und Ausgabeoptionen

| Option | Werte und Wirkung |
|---|---|
| `mode` | `auto`, `light` oder `full`. Auto übernimmt die Seitenauswertung; ohne Modus und passende Voreinstellung bleibt Full der Anfangswert. |
| `language` | `fr`, `en`, `de`, `es`, `ar`; regionale Sprach-Tags werden auf ihre Sprache zurückgeführt. Rückfallsprache ist Englisch. |
| `persistence` | Boolescher Wert. Beim ersten Start: `false`. `true` speichert die aktuelle Konfiguration und ihre Änderungen in localStorage. `false` löscht nur diese Vualtoo-Speicherung. Eine zuvor aktivierte Einstellung wird wiederhergestellt, wenn der Aufruf diese Option nicht ausdrücklich festlegt. |
| `configuration` | Wieder einzulesende JSON-Zeichenfolge gemäß dem folgenden Schema. Die exportierten Werte werden von der Engine des aktuellen Modus normalisiert. |
| `onConfigurationChange` | Funktion `(json, effectiveOptions)`. Empfängt Änderungen und den Anfangszustand. Nur im JavaScript-Objekt verwendbar; Funktionen sind im kopierbaren JSON nicht enthalten. |

`document` ermöglicht eine ausdrückliche DOM-Anbindung und ist im JSON nicht enthalten. Die Startschaltfläche wird über ihre Klasse angebunden, ohne DOM-Option `launcher`. Der geöffnete oder geschlossene Zustand der Werkzeugleiste ist keine dauerhaft gespeicherte Einstellung.

Die Speicherung verwendet `vualtoo:configuration:v2`. Alte Einstellungen des Einstellungsprototyps werden ignoriert. Der Geltungsbereich von localStorage hängt vom Browser und vom Ursprung der Seite ab, insbesondere beim Dateizugriff; wird der Speicherzugriff verweigert, bleibt die Erweiterung nutzbar und `state.persistenceActive` bleibt falsch. Die Seite kann dann den Callback für ihre eigene Speicherung nutzen.

## Methoden der Instanz

| Methode | Ergebnis |
|---|---|
| `getOptions()` | Neues, als JSON serialisierbares Objekt mit Modus, Sprache, Speicherung und JSON-Konfiguration. |
| `setOptions(partial)` | Promise; prüft und übernimmt anschließend die angegebenen Optionen. Der ausdrücklich angegebene Modus hat Vorrang vor dem Modus in der Konfiguration. |
| `getConfiguration()` | JSON-Zeichenfolge der Konfiguration. |
| `applyConfiguration(jsonOrObject)` | Promise; prüft die angegebenen Felder und führt sie anschließend mit der Konfiguration zusammen. Kann den Modus ändern, wenn dieser in der Konfiguration enthalten ist. |
| `open()` / `close()` | Öffnet oder schließt die Werkzeugleiste. |
| `state` | Tatsächlicher Zustand der Engine, Öffnungszustand, Sprache, Paketmetadaten, `persistenceActive`, exportierbare Optionen. |
| `destroy()` | Entfernt die Engine, eingefügte Schaltflächen und Diagnosewerkzeuge; stellt die Startcontainer wieder her. Die einbindende Seite behält die Kontrolle über ihre Container und ihr Fenster. |

Beispiele:

```js
const current = accessibility.getOptions();
await accessibility.setOptions({ language: 'de', persistence: true });
await accessibility.applyConfiguration({ zoom: 2, contrast: 'medium', imageMode: 1 });
const json = accessibility.getConfiguration();
await accessibility.applyConfiguration(json);
```

Validierungsfehler besitzen einen stabilen `code` und bei Bedarf `field`. `Vualtoo.formatError(language, error)` erzeugt die übersetzte Meldung. Schlägt die Validierung fehl, werden die Optionen nicht teilweise geändert. Die Dokumentereignisse `vualtoo-change` und `vualtoo-options` liefern in `detail` den tatsächlichen Zustand beziehungsweise die Optionen.

## JSON-Konfiguration

Das öffentliche Schema lautet `VUALTOO_CONFIGURATION_V1`, `schemaVersion: 1`. Schlüsselnamen und technische Werte bleiben in allen Sprachen unverändert.

| Felder | Werte |
|---|---|
| `mode` | `light` / `full` |
| `enabled` | Boolescher Wert für Ein/Aus |
| `barStyle` | `0`, `1`, `2` |
| `zoom` | Ganzzahl; wirksamer Bereich in Light: −1 bis 5, in Full: −2 bis 4 |
| `contrast` | `normal`, `light`, `medium`, `dark` |
| `imageMode` | `0` normale Bilder, `1` Rahmen, `2` leichter Filter |
| `line`, `uppercase`, `ruler`, `zebra` | Boolesche Werte für beide Modi |
| `bold`, `font`, `mask`, `column`, `focus`, `scrollbar`, `loupe` | Full-Einstellungen; in Light ohne Wirkung, bleiben aber für die Rückkehr zu Full erhalten |
| `tab` | `texte`, `affichage`, `lecture`, `navigation`, `outils`; gespeicherte Full-Registerkarte |
| `rulerThickness`, `rulerColor` | Ganzzahlige Indizes von `0` bis `3` für Full und Light. Die zweite Stufe entspricht der ursprünglichen Linealstärke des jeweiligen Modus. |
| `maskHeight`, `maskColor` | Ganzzahlige Indizes von `0` bis `3`. Nur in Full wirksam; bleiben beim Wechsel zu Light erhalten. Die Farbe betrifft das mittlere Fenster, ohne die äußere Abdunklung zu verändern. |

Eine mit `column: true` importierte Konfiguration behält diese Auswahl bei geschlossener Werkzeugleiste bei; die Funktion Spalten wird beim Öffnen aktiviert. `state` zeigt die aktuelle Wirkung, während das JSON die noch nicht wirksame Auswahl bewahrt. Die Regeln der Engine gelten weiterhin: Beispielsweise lässt sich die Lupe nicht aktivieren, wenn die Hilfen ausgeschaltet sind. Zurücksetzen und das Tastenkürzel zum Zurücksetzen löschen auch die während Light beibehaltenen Full-Einstellungen.

Jede Leseeinstellung bietet vier Stufen. Die Anfangswerte lauten `rulerThickness: 1`, `rulerColor: 1`, `maskHeight: 1`, `maskColor: 0`. Konfigurationen aus Arbeitspaket 1 werden weiterhin akzeptiert; fehlende Einstellungen erhalten diese Anfangswerte. Sie werden im selben JSON wie die übrigen Einstellungen exportiert und wieder eingelesen. Die Speicherung wird weiterhin durch die Option `persistence` gesteuert.

Die Einstellungsschaltfläche erscheint beim Bedienelement Lesehilfe und in Full bei Lesemaske nur, wenn die jeweilige Hilfe aktiv ist. Das Einstellungsfenster bleibt innerhalb der Höhe der Werkzeugleiste und sperrt deren andere Bedienelemente. Beide Schieberegler übernehmen die Auswahl sofort. Schließen oder Esc setzt den Fokus auf die Einstellungsschaltfläche zurück, ohne die Hilfe zu deaktivieren. Zurücksetzen erhält diese persönlichen Einstellungen; die Hilfen lassen sich weiterhin wie bisher mit den Pfeiltasten verschieben.

Die Tastenkürzel der aktiven Werkzeugleiste sind auf der Registerkarte **Tastenkürzel** im Hilfefenster zugänglich. Siehe [Befehlstabelle](SHORTCUTS.md).

## Einbindung und Diagnosewerkzeuge

Bewahren Sie die von `Vualtoo.createVualtoo` zurückgegebene Promise und anschließend die Instanz auf, wie in `exemple.html`. Sie können eine eigene Variable wählen (`window.vualtoo` in diesem Beispiel). Ein gegebenenfalls vorhandenes Einstellungsfenster der Website verwendet dieselbe API; es muss keinen zweiten Konfigurationszustand verwalten.

Nur in der UWT-Arbeitsausgabe heißt die Instanz `window.UWT_VUALTOO`. Ihr Einstellungsfenster enthält bearbeitbare JSON-Felder, deren Inhalt ausdrücklich angewendet wird. UWT ist für die Einbindung der Erweiterung auf Ihrer Website nicht erforderlich.

Das Fenster enthält weder Diagnoseschaltflächen noch einen Ergebnisbereich. Zum Ausführen der folgenden Konsolenbefehle muss eine Werkzeugleiste geöffnet sein:

```js
VUALTOO_ARIA_Diag();                 // Entwicklung und Produktion
await VUALTOO_TEST.runActive();      // Entwicklung und Produktion
await VUALTOO_TEST.audit();          // Passive Prüfung, beide Pakete
await VUALTOO_TEST.copyReport();     // Letzten aktiven Bericht als Markdown kopieren
```

Die ARIA-Diagnose verwendet weiterhin den ursprünglichen Analysator der Watoo-Referenz, mit einer HTML-Bestandsaufnahme anstelle der WebDev-Feldliste. Im Berichtsfenster lässt sich Markdown kopieren. Die Selbstdiagnose behält die sieben ursprünglichen Gruppen aktiver Tests bei: ARIA, Stile, Full, Light, Bilder, Tabellenfokus und Zurücksetzen. Sie stellt den Anfangszustand wieder her und setzt während der Ausführung Speichervorgänge und Konfigurations-Callbacks aus. Zeilen mit `MAN` bleiben manuelle visuelle Prüfungen.

Das Kopierfenster der Selbstdiagnose schließt sich nach bestätigtem erfolgreichem Kopieren über die Clipboard API oder den Ersatzmechanismus. Bei einem Fehler bleibt es für einen erneuten Versuch geöffnet; `VUALTOO_TEST.lastReport` enthält weiterhin das Markdown. Beim Laden oder Öffnen der Werkzeugleiste startet keine Prüfung automatisch.

Der ARIA-Hinweis erscheint in beiden Paketen einmalig beim ersten Öffnen der Werkzeugleiste. Der Hinweis zum Starten der Selbstdiagnose erscheint ebenfalls in beiden Paketen einmalig beim ersten Klick auf eine Startschaltfläche. Die Diagnose stellt keine Zertifizierung der Barrierefreiheit dar: Ihre Kriterien entsprechen denen der Referenz. Der UWT-Abschnitt **17 · Ohne ARIA** enthält HTML-Testbeispiele, um die Empfehlungen zu prüfen, ohne die Seite zu verändern.

[Paketübersicht](README.md) · [Installation](INSTALLATION.md) · [Tastenkürzel](SHORTCUTS.md) · [Weitere Sprachen](../../README.md).

## Lizenz und Quellcode

Der Code von Vualtoo {{VERSION}} wird unter der [Mozilla Public License 2.0](../../LICENSE) ohne individuelle Ausnahme bereitgestellt. Die vorgesehene Kompatibilität mit Sekundärlizenzen bleibt erhalten.

Der [bearbeitbare Quellcode und die Build-Anleitung](../../source/README.md) sind in diesem Paket enthalten; ein eigenständiges Quellcodearchiv begleitet beide Distributionen. Bei einer Weitergabe sind die Hinweise beizubehalten und die genau zugehörigen Quellen zugänglich zu machen, auch bei minimierten Bundles.

Das Augensymbol von Health Icons steht unter CC0-1.0; jQuery behält im entsprechenden Beispiel seine MIT-Lizenz. Lesen Sie die [Hinweise zu Drittkomponenten](../../THIRD_PARTY_NOTICES.md). Die MPL gilt nicht automatisch für den Namen, das Logo oder redaktionelle Website-Inhalte.

## Auto-Auswahl: Full oder Light

Entwickler können `mode: "auto"` angeben. Die Kriterien und Gewichtungen von Vualtoo berücksichtigen Elemente, Tabellen und Zellen, Strukturmerkmale, Überläufe, Inline-Stile, Verschachtelung und DOM-Lesezeit. Ab 70 Punkten wird Light gewählt, sonst Full. Höchstens 1.800 Elemente werden geprüft, Layoutwerte für die ersten 900. Es handelt sich weder um einen Bildschirmbreitenschalter noch um eine Zertifizierung der Barrierefreiheit.

Mit `persistence: true` wird das Auto-Ergebnis je Host und Pfad 30 Tage unter `VUALTOO_MODE_PAGE::…` gespeichert. Mit `persistence: false` wird dieser Speicher weder gelesen noch geschrieben. Die Auswertung funktioniert auch ohne verfügbaren Speicher.

`getResolvedMode()` liefert `full` oder `light`; `getDetectionDetails()` liefert Zähler, Punktzahl und Auswahl. Gespeicherte Ergebnisse tragen `fromStorage`. `getOptions().mode` behält die angeforderte Strategie (`auto`), während `state.mode` und das Konfigurations-JSON die ermittelte Leiste beschreiben. `forgetPageMode()` löscht nur das Auto-Ergebnis dieser Seite; danach mit `setMode("auto")` erneut auswerten.

```js
const tools = await Vualtoo.createVualtoo({ mode: 'auto', persistence: true });
console.log(tools.getResolvedMode(), tools.getDetectionDetails());
```

Die erste Erstellung in Auto braucht keine zusätzliche Verschiebung. Eine erneute Auswertung mit `setMode("auto")` erfordert `Element.moveBefore`, damit Fokus und eingebettete Dokumente erhalten bleiben. Andernfalls erfolgt vor jeder Änderung der Fehler `VUALTOO_AUTO_REEVALUATION_UNSUPPORTED`; direkte Modi bleiben nutzbar.
