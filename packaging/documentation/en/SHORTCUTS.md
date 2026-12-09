# Vualtoo shortcuts {{VERSION}}

Commands use **Ctrl + Alt + Shift + key**. They activate the controls of the Watoo engine in use, with the same states and limits as the buttons. The toolbar must be open. An unavailable or disabled function cannot be activated by its shortcut. The general On/Off, Reset, Help and close commands remain available when the aids are disabled.

In Full, a command on another tab first displays that tab, then activates its button. No existing aid movement is replaced.

| Key | Command | Availability |
|---|---|---|
| O | On / Off | Full and Light |
| Y | Cycle toolbar styles | Full and Light, with aids enabled |
| + / - | Increase / decrease text size | Full and Light |
| G | Bold | Full |
| P | Font | Full |
| I | Line spacing | Full and Light |
| U | Uppercase | Full and Light |
| M | Reading mask | Full |
| C | Columns | Full |
| R | Reading ruler | Full and Light |
| L | Alternating lines | Full and Light |
| K | Keyboard focus | Full |
| D | Wider scrolling controls | Full |
| V | Magnifier | Full |
| T | Table focus | Light, only if the native button is available |
| H | Help | Full and Light |
| N | Reset | Full and Light |
| X | Close the toolbar | Full and Light |
| Q | Text tab | Full |
| A | Display tab | Full |
| E | Reading tab | Full |
| S | Navigation tab | Full |
| J | Tools tab | Full |
| 1 | Light contrast; cycle contrasts in Light | Full and Light |
| 2 | Medium contrast | Full |
| 3 | Dark contrast | Full |
| 7 | Normal images | A contrast must be active |
| 8 | Image frame | A contrast must be active |
| 9 | Light filter | A contrast must be active |

Settings use **Ctrl + Alt + R** for the ruler and **Ctrl + Alt + M** for the mask, without Shift. The shortcut only works when the corresponding aid is active; the mask remains unavailable in Light. The sliders retain the arrow keys and native range field controls. An open settings popup blocks other toolbar commands.

The rescue shortcuts **Ctrl + Alt + Shift + B** and **Ctrl + Alt + Shift + W** remain those of the native engines. No new shortcut uses W or Z: the engine also recognizes the physical KeyW code, which produces Z on an AZERTY keyboard. From the popup, W closes it and then runs the existing native rescue command once; this allows rescue to work when the cursor was in a slider, without triggering both old families of Full keyboard handlers.

**W and the Reset command reset the aids without clearing the four personal reading settings**: ruler thickness and color, and mask window height and background.

Latin letters follow the logical key value. With a non-Latin layout, the physical code is used as a fallback. Digits also use their physical code when Shift produces a symbol. AltGr, composition and key repeat do not activate any new command. Input fields and editable areas are preserved.

The native switch is reachable with Tab and works with Enter or Space. Buttons receive `aria-keyshortcuts` and an indication added to their translated tooltip.

Help keeps its content in a first tab and adds a **Shortcuts** tab without adding a button to the toolbar. The list matches Full or Light, translates its labels into French, English, German, Spanish and Arabic, and scrolls within a limited height. Combinations remain oriented from left to right in Arabic. Navigate tabs with the arrow keys, Home and End; Tab stays inside help, and closing it restores the previous focus. The native close control remains in place. The included engines do not contain a help copy button.


Automated checks do not replace visual acceptance checks or human linguistic validation.

[Kit overview](README.md) · [Installation](INSTALLATION.md) · [API](API.md) · [Other languages](../../README.md).

## License and source

Vualtoo {{VERSION}} code is distributed under the [Mozilla Public License 2.0](../../LICENSE), without a customized exception. The standard secondary-license compatibility is retained.

The [editable source and rebuild instructions](../../source/README.md) are included in this kit; a standalone source archive accompanies both distributions. When redistributing, retain the notices and provide access to the exact corresponding source, including for minified bundles.

The Health Icons eye is under CC0-1.0; jQuery retains its MIT license in the example using it. Read the [third-party notices](../../THIRD_PARTY_NOTICES.md). The MPL does not automatically cover the name, logo or website editorial content.
