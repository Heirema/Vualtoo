# Vualtoo {{VERSION}} installieren

Diese Anleitung gehört zur Ausgabe **{{EDITION_LABEL}}**. Das zu ladende Skript heißt `{{SCRIPT_FILE}}`. Die Ausgaben development und production haben dieselbe API und dieselben Diagnosewerkzeuge; die erste ist zur Fehlersuche gut lesbar, die zweite ist minifiziert.

## 1. Vor dem Kopieren ausprobieren

Entpacken Sie die gesamte ZIP-Datei und öffnen Sie [exemple.html](../../exemple.html?lang=de) in einem Browser. Der Ordner `vualtoo/` muss auf derselben Ebene wie diese Seite bleiben. Klicken Sie auf das Auge, um die Werkzeugleiste zu öffnen, und probieren Sie die Links Full und Light aus. Für diesen ersten Versuch sind weder ein Server noch ein Build-Werkzeug erforderlich.

Das Beispiel verwendet ausschließlich `./vualtoo/vualtoo.css` und `./vualtoo/{{SCRIPT_FILE}}`. Diese relativen Pfade funktionieren auch über HTTP und unter einem Pfad wie `/essais/vualtoo/exemple.html`.

## 2. Die beiden Dateien auf Ihren Webspace kopieren

Kopieren Sie den Ordner `vualtoo/` in die Ressourcen Ihrer Website, zum Beispiel nach `assets/`. Sie erhalten dann:

```text
votre-site/
  votre-page.html
  assets/
    vualtoo/
      vualtoo.css
      {{SCRIPT_FILE}}
```

CSS und JavaScript müssen aus demselben Paket stammen. Das JavaScript enthält die Engines Full und Light, die Übersetzungen, die Diagnosewerkzeuge, das SVG des Auges und die Einstellungssymbole. Zur Ausführung sind weder ein Bilderordner noch UWT, Node.js, npm, jQuery, ein Framework oder ein CDN erforderlich.

Sie können den Ordner auch an einer anderen Stelle ablegen; passen Sie dann die beiden URLs im folgenden Code an. Sie werden relativ zur URL der Seite aufgelöst oder zu ihrem `<base>`-Element, falls eines vorhanden ist. Die Namen sowie ihre Groß- und Kleinschreibung müssen mit den auf dem Server abgelegten Dateien übereinstimmen.

## 3. CSS laden und Startschaltfläche platzieren

Fügen Sie das Stylesheet im `<head>` Ihrer Seite ein. Platzieren Sie einen **leeren** Container mit der Klasse `vualtoo-open` an der Stelle, an der die Schaltfläche erscheinen soll. Vualtoo fügt dort sein Auge ein und verarbeitet den Klick; die Position auf der Seite bestimmen Sie mit Ihrem Layout und Ihrem CSS.

## 4. Einmalig initialisieren

Laden Sie das klassische Skript am Ende von `<body>`, nach dem Inhalt und der Startschaltfläche, und rufen Sie anschließend `Vualtoo.createVualtoo` auf. Fügen Sie diesem Skript in diesem Beispiel weder `type="module"` noch `async` hinzu. Die Initialisierung gibt eine Promise zurück.

Diese vollständige Seite lässt sich mit der oben gezeigten Ordnerstruktur `assets/vualtoo/` verwenden:

```html
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meine Seite mit Vualtoo</title>
  <link rel="stylesheet" href="./assets/vualtoo/vualtoo.css">
</head>
<body>
  <main>
    <h1>Meine Seite</h1>
    <p>Der Inhalt meiner Website.</p>
    <div class="vualtoo-open"></div>
  </main>

  <script src="./assets/vualtoo/{{SCRIPT_FILE}}"></script>
  <script>
    window.vualtooReady = Vualtoo.createVualtoo({
      mode: 'full',
      language: 'de',
      persistence: true
    });
    window.vualtooReady.then(function (api) {
      window.vualtoo = api;
    }).catch(function (error) {
      console.error('Vualtoo konnte nicht initialisiert werden:', error);
    });
  </script>
</body>
</html>
```

Erstellen Sie **nur eine Instanz pro Dokument**, auch wenn die Seite mehrere Startschaltflächen enthält. Leere Container der Typen `div`, `span`, `section` und `button` werden unterstützt; verwenden Sie vorzugsweise ein `div` wie oben. Auch nach der Initialisierung hinzugefügte Startcontainer werden erkannt. Sie benötigen keine eigene ID. Reservieren Sie IDs, die mit `vualtoo-` beginnen, für die Elemente der Erweiterung.

Behalten Sie diese Instanz bei Anwendungen, die ihren Inhalt ohne erneutes Laden der Seite austauschen. Falls Sie die Instanz tatsächlich neu erstellen müssen, rufen Sie zuerst `vualtoo.destroy()` auf. Die Skripte der Website müssen berücksichtigen, dass Vualtoo den Seiteninhalt in einem Container zusammenfasst; prüfen Sie insbesondere Stile oder Verarbeitungsschritte, die direkte Kindelemente von `body` voraussetzen.

Die Initialisierung reserviert die Präsenz der Website automatisch über DOM-Protokoll `1`; kopieren Sie keine Markierungen und fügen Sie keine Option `provider` oder `edition` hinzu. Schließen, Off und Wechsel zwischen Full/Light erhalten die Reservierung; `destroy()` entfernt sie nach der Bereinigung. Der Vorrang gilt pro Seite. Siehe [API](API.md) für Wartezeiten, Konflikte und den Vertrag für künftige Integrationen.

## Optionen und Einstellungen wählen

| Option | Auswahl |
|---|---|
| `mode` | `'full'` oder `'light'`. Beide sind in jedem Paket enthalten. |
| `language` | `'fr'`, `'en'`, `'de'`, `'es'`, `'ar'`: Französisch, Englisch, Deutsch, Spanisch, Arabisch. Regionale Sprach-Tags werden auf ihre Sprache zurückgeführt; bei unbekannten Sprachen wird Englisch verwendet. |
| `persistence` | `true` fordert die Speicherung der Einstellungen im `localStorage` des Browsers an; `false` deaktiviert und löscht diese Vualtoo-Speicherung. |
| `configuration` | Eine von Vualtoo exportierte JSON-Zeichenfolge, die beim Erstellen wieder eingelesen wird. |

Der obige Code setzt `language: 'de'` und `persistence: true` ausdrücklich. Das mehrsprachige Beispiel wählt die Sprache über seine Sprachauswahl, den Parameter `lang` oder die Browsersprache, mit Englisch als Rückfallsprache; es aktiviert auch die lokale Speicherung. Ohne anwendbare gespeicherte Einstellung ist die Speicherung standardmäßig deaktiviert. Wenn die Option weggelassen wird, kann eine zuvor aktivierte Speicherung wiederhergestellt werden. Ob die Werkzeugleiste geöffnet oder geschlossen ist, wird nicht gespeichert.

Der Speicher ist an den Browser und den Ursprung der Website gebunden (Protokoll, Host, Port). Das Verhalten bei `file://`, im privaten Modus oder bei verweigertem Speicherzugriff kann abweichen. Die Werkzeugleiste bleibt nutzbar; `vualtoo.state.persistenceActive` gibt an, ob die Speicherung tatsächlich aktiv ist. Einstellungen werden nicht automatisch zwischen Browsern, Geräten oder Ursprüngen geteilt.

Nachdem `window.vualtooReady` erfüllt wurde, können Sie die API in Ihrem Code oder in der Konsole verwenden:

```js
const barre = await window.vualtooReady;
barre.open();
await barre.setOptions({ mode: 'light', language: 'de' });
const options = barre.getOptions();
const preferences = barre.getConfiguration(); // JSON-Zeichenfolge
await barre.applyConfiguration(preferences);
barre.close();
```

Um beim nächsten Laden eine Konfiguration bereitzustellen, übergeben Sie diese Zeichenfolge bei `createVualtoo` als `configuration`. Mit der Option `onConfigurationChange(json, effectiveOptions)` kann Ihr eigener Code auch den Anfangszustand und Änderungen empfangen und selbst über die Speicherung entscheiden. Callback-Funktionen sind im exportierten JSON nicht enthalten.

Die Konfiguration verwendet ein versioniertes Schema und geprüfte Werte. Angaben zu zulässigen Feldern, zur Priorität der Optionen, zu Ereignissen und Fehlern finden Sie in der [API](API.md). Ein Parameter `edition` wird nicht akzeptiert: Die Ausgabe ergibt sich aus der geladenen JavaScript-Datei.

## Diagnosewerkzeuge starten

Die Diagnosewerkzeuge sind in **beiden Ausgaben** verfügbar und starten nicht automatisch. Öffnen Sie die Werkzeugleiste und die Entwicklerkonsole des Browsers auf dieser Seite und führen Sie die Befehle einzeln aus:

```js
VUALTOO_ARIA_Diag();
```

Im Fenster der ARIA-Diagnose lässt sich der Bericht als Markdown kopieren. Schließen Sie dieses Fenster, bevor Sie die aktive Selbstdiagnose starten:

```js
await VUALTOO_TEST.runActive();
await VUALTOO_TEST.copyReport();
```

Die Selbstdiagnose betätigt vorübergehend die Bedienelemente und stellt anschließend den Anfangszustand wieder her. Warten Sie auf ihren Abschluss, ohne die Werkzeugleiste zu bedienen. Auch über ihr Bedienfeld können Sie den Bericht kopieren. Wird das automatische Kopieren verweigert, enthält `VUALTOO_TEST.lastReport` das Markdown zum manuellen Übernehmen. Zeilen mit `MAN` erfordern eine menschliche Prüfung. Die Ergebnisse beschreiben die Prüfungen dieser Werkzeuge und stellen keine Zertifizierung der Barrierefreiheit Ihrer Website dar.

## Einbindung überprüfen

Führen Sie diese Prüfungen auf einer repräsentativen Seite Ihrer Website durch und anschließend auf Seitentypen mit abweichendem Layout:

1. Laden Sie die Seite von der vorgesehenen Hosting-Umgebung. Prüfen Sie, ob CSS und JavaScript ohne Fehler 404 geladen werden und keine Initialisierungsfehler in der Konsole erscheinen.
2. Erreichen Sie die Startschaltfläche mit Tab, aktivieren Sie sie mit Eingabe oder Leertaste und schließen Sie anschließend die Werkzeugleiste. Prüfen Sie, ob wichtige Inhalte oder Schaltflächen verdeckt werden.
3. Probieren Sie Full und anschließend Light aus, insbesondere über `setOptions({ mode: 'light' })` und `setOptions({ mode: 'full' })` an derselben Instanz. Prüfen Sie den Bildlauf, fixierte Kopfbereiche und kleine Bildschirme.
4. Testen Sie Textvergrößerung, Kontraste und Bilder mit den tatsächlichen Texten, Tabellen, Bildern und Formularen der Website. Wählen Sie anschließend Zurücksetzen und prüfen Sie den erreichten Zustand.
5. Aktivieren Sie das Leselineal und seine Einstellungen; wiederholen Sie dies in Full mit der Lesemaske. Verschieben Sie die Hilfen und prüfen Sie, ob Position und Farben das Lesen des Inhalts ermöglichen.
6. Öffnen Sie Hilfe und anschließend Tastenkürzel. Navigieren Sie mit der Tastatur durch die Bedienelemente, probieren Sie die benötigten Tastenkürzel aus und prüfen Sie mögliche Konflikte mit denen der Website. Die vollständige Liste finden Sie in [SHORTCUTS.md](SHORTCUTS.md).
7. Wählen Sie bei `persistence: true` eine Einstellung, laden Sie die Seite neu und prüfen Sie ihre Wiederherstellung. Prüfen Sie auch die Nutzung mit `persistence: false` und gegebenenfalls bei verweigertem Speicherzugriff.
8. Exportieren Sie eine JSON-Konfiguration und wenden Sie sie erneut an. Prüfen Sie die auf Ihrer Website verwendeten Sprachen, einschließlich der Leserichtung und der arabischen Beschriftungen, falls Sie Arabisch anbieten.
9. Führen Sie die ARIA-Diagnose und die aktive Selbstdiagnose getrennt aus, kopieren Sie ihre Berichte und führen Sie die zutreffenden `MAN`-Prüfungen durch. Ergänzen Sie diese Ergebnisse durch eine visuelle Abnahme, Tastaturprüfungen und Tests mit den von Ihren Besuchern verwendeten Hilfstechnologien.

## Fehlerbehebung und Geltungsbereich

| Symptom | Prüfung |
|---|---|
| Das Auge erscheint nicht | Prüfen Sie die URLs, die Antworten für beide Dateien, die Groß- und Kleinschreibung und die Konsolenfehler. Der Container `.vualtoo-open` muss leer sein und darf nicht durch das CSS der Website ausgeblendet werden. |
| `Vualtoo is not defined` | Das JavaScript wurde nicht geladen oder die Initialisierung läuft vor dem Laden. Ordnen Sie die beiden Skripte wie gezeigt an und prüfen Sie durch die CSP blockierte Zugriffe. |
| `Vualtoo already exists in this document.` | Die Erstellung wird mehrfach aufgerufen. Behalten Sie nur eine Initialisierung bei, auch wenn Ihr Theme oder Tag-Manager das Skript bereits einfügt. |
| Die Werkzeugleiste wird falsch dargestellt oder der Inhalt verschiebt sich | Prüfen Sie, ob das CSS aus demselben Paket geladen wird, sowie globale Website-Stile, Selektoren für `body > …`, fixierte Elemente und durch die CSP blockierte Stile. |
| Einstellungen werden nicht wiederhergestellt | Prüfen Sie `persistence`, `state.persistenceActive`, den Browser und den Ursprung. Eine lokale Datei und die HTTP-Website verwenden nicht unbedingt denselben Speicher. |
| Das Kopieren des Berichts schlägt fehl | Der Browser kann den Zugriff auf die Zwischenablage beschränken, insbesondere beim Dateizugriff oder außerhalb eines sicheren Kontexts. Versuchen Sie es erneut über das Bedienfeld oder übernehmen Sie bei der Selbstdiagnose das Markdown aus `VUALTOO_TEST.lastReport`. |

### Inhaltssicherheitsrichtlinie (CSP)

Eine Website mit CSP muss das Laden dieser Dateien von ihrem Speicherort erlauben. Die Initialisierung und die Darstellungsstile von `exemple.html` sind in die Seite eingebettet: Sie können sie in eigene Dateien auslagern, um Ihre üblichen Regeln einzuhalten.

Das allein macht die Engine noch nicht mit einer strengen CSP kompatibel: Vualtoo fügt auch `<style>`-Elemente ein, weist Elementen direkt Stile zu und verwendet in einigen Bedienelementen der Engines, insbesondere Light, weiterhin eingebettete HTML-Ereignisbehandlungen. Regeln, die diese Stile oder Ereignisbehandlungen verbieten, können daher Teile der Werkzeugleiste blockieren, auch wenn ihre JavaScript-Datei erlaubt ist. Diese Version bietet keinen allgemeinen Nonce-Mechanismus für all diese Einfügungen.

Prüfen Sie die vom Browser gemeldeten Verstöße gemeinsam mit der für die Sicherheit der Website verantwortlichen Person. Eine Nonce an Ihrem Initialisierungsskript gilt nicht automatisch für später erstellte Elemente oder Ereignisbehandlungen. Deaktivieren Sie Ihre CSP nicht pauschal, um die Werkzeugleiste zu installieren; wenn ihre Vorgaben den erforderlichen Betrieb nicht zulassen, muss vor der Einbindung eine Anpassung der Engine geprüft werden.

### Eingebettete Dokumente und isolierte Komponenten

Eine Instanz wirkt auf das Dokument, in dem sie erstellt wird. Sie verändert den Inhalt eines `iframe` nicht automatisch, unabhängig davon, ob dieser denselben oder einen anderen Ursprung hat. Eine eingebettete Seite, die Sie kontrollieren, benötigt eine eigene Einbindung und Prüfung; die Sicherheitsbeschränkungen der Browser gelten weiterhin.

DOM-Abfragen und Stile der Werkzeugleiste durchdringen Shadow-DOM-Wurzeln nicht automatisch. Komponenten, die diese verwenden, Inhalte Dritter und Anwendungen mit besonderen Layouts müssen gesondert geprüft werden. Vualtoo allein behebt keine Struktur- oder Navigationsmängel der Website.

[Paketübersicht](README.md) · [API](API.md) · [Tastenkürzel](SHORTCUTS.md) · [Weitere Sprachen](../../README.md).

## Lizenz und Quellcode

Der Code von Vualtoo {{VERSION}} wird unter der [Mozilla Public License 2.0](../../LICENSE) ohne individuelle Ausnahme bereitgestellt. Die vorgesehene Kompatibilität mit Sekundärlizenzen bleibt erhalten.

Der [bearbeitbare Quellcode und die Build-Anleitung](../../source/README.md) sind in diesem Paket enthalten; ein eigenständiges Quellcodearchiv begleitet beide Distributionen. Bei einer Weitergabe sind die Hinweise beizubehalten und die genau zugehörigen Quellen zugänglich zu machen, auch bei minimierten Bundles.

Das Augensymbol von Health Icons steht unter CC0-1.0; jQuery behält im entsprechenden Beispiel seine MIT-Lizenz. Lesen Sie die [Hinweise zu Drittkomponenten](../../THIRD_PARTY_NOTICES.md). Die MPL gilt nicht automatisch für den Namen, das Logo oder redaktionelle Website-Inhalte.

## Auto-Auswahl: Full oder Light

Die Entwickleroption **Auto** ist verfügbar: `mode: "auto"` übernimmt die Vualtoo-Auswertung zur Auswahl von Full oder Light. Erkennung, Speicherung und Methoden stehen in [API.md](API.md).
