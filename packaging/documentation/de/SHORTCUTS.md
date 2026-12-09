# Vualtoo-Tastenkürzel {{VERSION}}

Die Befehle verwenden **Strg + Alt + Umschalt + Taste**. Sie aktivieren die Bedienelemente der jeweils vorhandenen Watoo-Engine mit denselben Zuständen und Einschränkungen wie die Schaltflächen. Die Werkzeugleiste muss geöffnet sein. Eine nicht verfügbare oder deaktivierte Funktion lässt sich nicht über ihr Tastenkürzel aktivieren. Die allgemeinen Befehle Ein/Aus, Zurücksetzen, Hilfe und Schließen bleiben auch bei ausgeschalteten Hilfen nutzbar.

In Full wird bei einem Befehl auf einer anderen Registerkarte zuerst diese Registerkarte angezeigt und anschließend die Schaltfläche aktiviert. Bestehende Befehle zum Verschieben der Hilfen bleiben erhalten.

| Taste | Befehl | Verfügbarkeit |
|---|---|---|
| O | Ein / Aus | Full und Light |
| Y | Stile der Werkzeugleiste durchschalten | Full und Light, Hilfen aktiviert |
| + / - | Text vergrößern / verkleinern | Full und Light |
| G | Fettdruck | Full |
| P | Schriftart | Full |
| I | Zeilenabstand | Full und Light |
| U | Großbuchstaben | Full und Light |
| M | Lesemaske | Full |
| C | Spalten | Full |
| R | Lesehilfe (Leselineal) | Full und Light |
| L | Wechselnde Zeilen | Full und Light |
| K | Tastaturfokus | Full |
| D | Erweiterter Bildlauf | Full |
| V | Lupe | Full |
| T | Tabellenfokus | Light, nur wenn die ursprüngliche Schaltfläche verfügbar ist |
| H | Hilfe | Full und Light |
| N | Zurücksetzen | Full und Light |
| X | Werkzeugleiste schließen | Full und Light |
| Q | Registerkarte Text | Full |
| A | Registerkarte Anzeige | Full |
| E | Registerkarte Lesen | Full |
| S | Registerkarte Navigation | Full |
| J | Registerkarte Werkzeuge | Full |
| 1 | Heller Kontrast; Kontraste in Light durchschalten | Full und Light |
| 2 | Mittlerer Kontrast | Full |
| 3 | Dunkler Kontrast | Full |
| 7 | Normale Bilder | Ein Kontrast muss aktiv sein |
| 8 | Bildrahmen | Ein Kontrast muss aktiv sein |
| 9 | Leichter Filter | Ein Kontrast muss aktiv sein |

Für die Einstellungen gelten **Strg + Alt + R** beim Leselineal und **Strg + Alt + M** bei der Lesemaske, ohne Umschalt. Das Tastenkürzel funktioniert nur bei aktiver zugehöriger Hilfe; die Lesemaske ist in Light weiterhin nicht vorhanden. Die Schieberegler behalten die Pfeiltasten und die nativen Befehle der range-Eingabefelder bei. Ein geöffnetes Einstellungsfenster blockiert die anderen Befehle der Werkzeugleiste.

Die Notfallbefehle **Strg + Alt + Umschalt + B** und **Strg + Alt + Umschalt + W** bleiben die der ursprünglichen Engines. Kein neues Tastenkürzel verwendet W oder Z: Die Engine erkennt auch den physischen Code KeyW, der auf einer AZERTY-Tastatur Z erzeugt. Innerhalb des Einstellungsfensters schließt W dieses Fenster und führt anschließend den bestehenden ursprünglichen Notfallbefehl genau einmal aus; dadurch funktioniert der Notfallbefehl auch, wenn sich der Fokus zuvor auf einem Schieberegler befand, ohne beide früheren Gruppen von Tastatur-Ereignisbehandlungen in Full auszulösen.

**W und Zurücksetzen setzen die Hilfen zurück, ohne die vier persönlichen Leseeinstellungen zu löschen**: Stärke und Farbe des Leselineals sowie Höhe und Hintergrund des Maskenfensters.

Lateinische Buchstaben folgen dem logischen Wert der Taste. Bei einer nichtlateinischen Tastaturbelegung dient der physische Code als Rückfall. Auch Ziffern verwenden ihren physischen Code, wenn Umschalt ein Symbol erzeugt. AltGr, die Zeichenkomposition und die Tastenwiederholung lösen keine neuen Befehle aus. Eingabefelder und bearbeitbare Bereiche bleiben geschützt.

Der ursprüngliche Schalter ist mit Tab erreichbar und lässt sich mit Eingabe oder Leertaste bedienen. Die Schaltflächen erhalten `aria-keyshortcuts` und einen zusätzlichen Hinweis in ihrem übersetzten Tooltip.

Die Hilfe behält ihren Inhalt auf einer ersten Registerkarte und ergänzt eine Registerkarte **Tastenkürzel**, ohne der Werkzeugleiste eine Schaltfläche hinzuzufügen. Die Liste entspricht Full oder Light, übersetzt ihre Beschriftungen ins Französische, Englische, Deutsche, Spanische und Arabische und lässt sich innerhalb einer begrenzten Höhe scrollen. Die Tastenkombinationen bleiben im Arabischen von links nach rechts ausgerichtet. Die Registerkarten lassen sich mit den Pfeiltasten, Pos1 und Ende wechseln; Tab bleibt innerhalb der Hilfe, und beim Schließen kehrt der Fokus an seine vorherige Position zurück. Das ursprüngliche Bedienelement zum Schließen bleibt erhalten. Die mitgelieferten Engines enthalten keine Schaltfläche zum Kopieren der Hilfe.


Automatisierte Prüfungen ersetzen weder die visuelle Abnahme noch die menschliche Sprachprüfung.

[Paketübersicht](README.md) · [Installation](INSTALLATION.md) · [API](API.md) · [Weitere Sprachen](../../README.md).

## Lizenz und Quellcode

Der Code von Vualtoo {{VERSION}} wird unter der [Mozilla Public License 2.0](../../LICENSE) ohne individuelle Ausnahme bereitgestellt. Die vorgesehene Kompatibilität mit Sekundärlizenzen bleibt erhalten.

Der [bearbeitbare Quellcode und die Build-Anleitung](../../source/README.md) sind in diesem Paket enthalten; ein eigenständiges Quellcodearchiv begleitet beide Distributionen. Bei einer Weitergabe sind die Hinweise beizubehalten und die genau zugehörigen Quellen zugänglich zu machen, auch bei minimierten Bundles.

Das Augensymbol von Health Icons steht unter CC0-1.0; jQuery behält im entsprechenden Beispiel seine MIT-Lizenz. Lesen Sie die [Hinweise zu Drittkomponenten](../../THIRD_PARTY_NOTICES.md). Die MPL gilt nicht automatisch für den Namen, das Logo oder redaktionelle Website-Inhalte.
