/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
// Translation proposals. Linguistic acceptance remains a separate human review.
export const supportedLanguages = Object.freeze(['fr', 'en', 'de', 'es', 'ar']);

// Rows always follow supportedLanguages, including the complete help content.
const messages = {
  'settings.title': ['Paramètres de Vualtoo', 'Vualtoo settings', 'Vualtoo-Einstellungen', 'Ajustes de Vualtoo', 'إعدادات Vualtoo'],
  'settings.close': ['Fermer les paramètres', 'Close settings', 'Einstellungen schließen', 'Cerrar los ajustes', 'إغلاق الإعدادات'],
  'settings.mode': ['Mode', 'Mode', 'Modus', 'Modo', 'الوضع'],
  'settings.light': ['Barre simple (Light)', 'Simple toolbar (Light)', 'Einfache Leiste (Light)', 'Barra sencilla (Light)', 'الشريط البسيط (Light)'],
  'settings.full': ['Barre complète (Full)', 'Complete toolbar (Full)', 'Vollständige Leiste (Full)', 'Barra completa (Full)', 'الشريط الكامل (Full)'],
  'settings.persistence': ['Persistance', 'Persistence', 'Speicherung', 'Persistencia', 'حفظ الإعدادات'],
  'settings.yes': ['Oui', 'Yes', 'Ja', 'Sí', 'نعم'],
  'settings.no': ['Non', 'No', 'Nein', 'No', 'لا'],
  'settings.configuration': ['Configuration', 'Configuration', 'Konfiguration', 'Configuración', 'التهيئة'],
  'settings.options': ['Options', 'Options', 'Optionen', 'Opciones', 'الخيارات'],
  'settings.applyConfiguration': ['Appliquer la configuration', 'Apply configuration', 'Konfiguration anwenden', 'Aplicar la configuración', 'تطبيق التهيئة'],
  'settings.applyOptions': ['Appliquer les options', 'Apply options', 'Optionen anwenden', 'Aplicar las opciones', 'تطبيق الخيارات'],
  'settings.copyOptions': ['Copier les options', 'Copy options', 'Optionen kopieren', 'Copiar las opciones', 'نسخ الخيارات'],
  'settings.copied': ['Options copiées.', 'Options copied.', 'Optionen kopiert.', 'Opciones copiadas.', 'تم نسخ الخيارات.'],
  'settings.error': ['Erreur : {detail}', 'Error: {detail}', 'Fehler: {detail}', 'Error: {detail}', 'خطأ: {detail}'],
  'errors.invalidJSON': ['Le texte JSON est invalide.', 'The JSON text is invalid.', 'Der JSON-Text ist ungültig.', 'El texto JSON no es válido.', 'نص JSON غير صالح.'],
  'errors.object': ['Un objet JSON est requis.', 'A JSON object is required.', 'Ein JSON-Objekt ist erforderlich.', 'Se requiere un objeto JSON.', 'يلزم كائن JSON.'],
  'errors.unknownConfigurationKey': ['Clé de configuration inconnue : {field}.', 'Unknown configuration key: {field}.', 'Unbekannter Konfigurationsschlüssel: {field}.', 'Clave de configuración desconocida: {field}.', 'مفتاح تهيئة غير معروف: {field}.'],
  'errors.schema': ['Le schéma de configuration n’est pas pris en charge.', 'The configuration schema is not supported.', 'Das Konfigurationsschema wird nicht unterstützt.', 'El esquema de configuración no es compatible.', 'مخطط التهيئة غير مدعوم.'],
  'errors.configurationVersion': ['La version de configuration n’est pas prise en charge.', 'The configuration version is not supported.', 'Die Konfigurationsversion wird nicht unterstützt.', 'La versión de configuración no es compatible.', 'إصدار التهيئة غير مدعوم.'],
  'errors.mode': ['Mode invalide : auto, light ou full dans les options ; light ou full dans la configuration résolue.', 'Invalid mode: auto, light or full in options; light or full in resolved configuration.', 'Ungültiger Modus: auto, light oder full in Optionen; light oder full in der aufgelösten Konfiguration.', 'Modo no válido: auto, light o full en las opciones; light o full en la configuración resuelta.', 'وضع غير صالح: auto أو light أو full في الخيارات؛ وlight أو full في الإعدادات المحسومة.'],
  'errors.boolean': ['La valeur de {field} doit être un booléen.', 'The value of {field} must be a boolean.', 'Der Wert von {field} muss ein boolescher Wert sein.', 'El valor de {field} debe ser booleano.', 'يجب أن تكون قيمة {field} منطقية.'],
  'errors.zoom': ['Le zoom du texte doit être un entier compris entre -2 et 5.', 'Text zoom must be an integer between -2 and 5.', 'Der Textzoom muss eine ganze Zahl zwischen -2 und 5 sein.', 'El zoom del texto debe ser un entero entre -2 y 5.', 'يجب أن يكون تكبير النص عددا صحيحا بين -2 و5.'],
  'errors.value': ['La valeur de {field} est invalide.', 'The value of {field} is invalid.', 'Der Wert von {field} ist ungültig.', 'El valor de {field} no es válido.', 'قيمة {field} غير صالحة.'],
  'errors.tab': ['L’onglet indiqué est invalide.', 'The specified tab is invalid.', 'Die angegebene Registerkarte ist ungültig.', 'La pestaña indicada no es válida.', 'علامة التبويب المحددة غير صالحة.'],
  'errors.language': ['La langue doit être une chaîne de caractères.', 'The language must be a string.', 'Die Sprache muss eine Zeichenfolge sein.', 'El idioma debe ser una cadena de texto.', 'يجب أن تكون اللغة سلسلة نصية.'],
  'errors.persistence': ['La persistance doit être un booléen.', 'Persistence must be a boolean.', 'Die Speicherung muss ein boolescher Wert sein.', 'La persistencia debe ser un valor booleano.', 'يجب أن يكون خيار حفظ الإعدادات قيمة منطقية.'],
  'errors.edition': ['L’édition est incompatible. Chargez le fichier Vualtoo correspondant à l’édition demandée.', 'The edition is incompatible. Load the Vualtoo bundle for the requested edition.', 'Die Edition ist nicht kompatibel. Laden Sie das Vualtoo-Paket für die gewünschte Edition.', 'La edición es incompatible. Cargue el paquete Vualtoo de la edición solicitada.', 'الإصدار غير متوافق. حمل حزمة Vualtoo المطابقة للإصدار المطلوب.'],
  'errors.callback': ['Le rappel de changement de configuration doit être une fonction.', 'The configuration change callback must be a function.', 'Die Rückruffunktion für Konfigurationsänderungen muss eine Funktion sein.', 'La devolución de llamada de cambio de configuración debe ser una función.', 'يجب أن يكون رد نداء تغيير التهيئة دالة.'],
  'errors.unknownOption': ['Option inconnue : {field}.', 'Unknown option: {field}.', 'Unbekannte Option: {field}.', 'Opción desconocida: {field}.', 'خيار غير معروف: {field}.'],
  'errors.unexpected': ['Une erreur inattendue est survenue.', 'An unexpected error occurred.', 'Ein unerwarteter Fehler ist aufgetreten.', 'Se ha producido un error inesperado.', 'حدث خطأ غير متوقع.'],
  'launcher.open': ['Ouvrir Vualtoo', 'Open Vualtoo', 'Vualtoo öffnen', 'Abrir Vualtoo', 'فتح Vualtoo'],
  'launcher.settings': ['Paramètres Vualtoo', 'Vualtoo settings', 'Vualtoo-Einstellungen', 'Ajustes de Vualtoo', 'إعدادات Vualtoo'],
  'edition.title': ['Banc de test {name}', '{name} test bench', '{name}-Testumgebung', 'Banco de pruebas {name}', 'بيئة اختبار {name}'],
  'uwt.noAria.name': ['Sans ARIA', 'Without ARIA', 'Ohne ARIA', 'Sin ARIA', 'بدون ARIA'],
  'uwt.noAria.nav': ['Section 17 : Sans ARIA', 'Section 17: Without ARIA', 'Abschnitt 17: Ohne ARIA', 'Sección 17: Sin ARIA', 'القسم 17: بدون ARIA'],
  'uwt.noAria.title': ['Section 17 — Sans ARIA', 'Section 17 — Without ARIA', 'Abschnitt 17 — Ohne ARIA', 'Sección 17 — Sin ARIA', 'القسم 17 — بدون ARIA'],
  'uwt.noAria.kicker': ['Section 17', 'Section 17', 'Abschnitt 17', 'Sección 17', 'القسم 17'],
  'uwt.noAria.intro': ['Comparer des anomalies HTML avec des témoins natifs, sans attribut ARIA dans la zone de test.', 'Compare HTML defects with native reference examples, with no ARIA attributes in the test area.', 'HTML-Mängel mit nativen Referenzbeispielen vergleichen, ohne ARIA-Attribute im Testbereich.', 'Comparar anomalías HTML con ejemplos nativos de referencia, sin atributos ARIA en la zona de prueba.', 'مقارنة عيوب HTML بأمثلة مرجعية أصلية، بدون سمات ARIA في منطقة الاختبار.'],
  'uwt.noAria.zone': ['Zone HTML sans ARIA', 'HTML test area without ARIA', 'HTML-Testbereich ohne ARIA', 'Zona HTML sin ARIA', 'منطقة اختبار HTML بدون ARIA'],
  'uwt.noAria.instruction': ["Ouvrir une barre puis exécuter VUALTOO_ARIA_Diag() dans la console du navigateur pour observer les éléments hôtes. Les anomalies intentionnelles restent dans le document.","Open a toolbar, then execute VUALTOO_ARIA_Diag() in the browser console to inspect host elements. Intentional defects remain in the document.","Eine Leiste öffnen und VUALTOO_ARIA_Diag() in der Browserkonsole ausführen, um Seitenelemente zu untersuchen. Absichtliche Mängel bleiben im Dokument.","Abra una barra y ejecute VUALTOO_ARIA_Diag() en la consola del navegador para observar los elementos de la página. Las anomalías intencionales permanecen en el documento.","افتح شريطا ثم نفذ VUALTOO_ARIA_Diag() في وحدة تحكم المتصفح لفحص عناصر الصفحة. تبقى العيوب المقصودة في المستند."],
  'uwt.noAria.imperfect': ['Anomalies intentionnelles', 'Intentional defects', 'Absichtliche Mängel', 'Anomalías intencionales', 'عيوب مقصودة'],
  'uwt.noAria.emptyButton': ['Bouton sans texte ni nom accessible :', 'Button without text or an accessible name:', 'Schaltfläche ohne Text oder zugänglichen Namen:', 'Botón sin texto ni nombre accesible:', 'زر بدون نص أو اسم ميسر:'],
  'uwt.noAria.unlabelledInput': ['Champ texte sans libellé associé :', 'Text field without an associated label:', 'Textfeld ohne zugeordnete Beschriftung:', 'Campo de texto sin etiqueta asociada:', 'حقل نص بدون تسمية مرتبطة:'],
  'uwt.noAria.clickable': ['Action cliquable non accessible au clavier', 'Clickable action unavailable from the keyboard', 'Anklickbare Aktion ohne Tastaturzugang', 'Acción pulsable sin acceso por teclado', 'إجراء قابل للنقر غير متاح من لوحة المفاتيح'],
  'uwt.noAria.missingAlt': ['Image sans alternative textuelle :', 'Image without a text alternative:', 'Bild ohne Textalternative:', 'Imagen sin alternativa textual:', 'صورة بدون بديل نصي:'],
  'uwt.noAria.observe': ['Observer les recommandations disponibles sans confondre leur absence avec un verdict de conformité.', 'Inspect the available recommendations; their absence does not establish conformance.', 'Verfügbare Empfehlungen prüfen; ihr Fehlen belegt keine Konformität.', 'Observar las recomendaciones disponibles; su ausencia no demuestra conformidad.', 'افحص التوصيات المتاحة؛ غيابها لا يثبت المطابقة.'],
  'uwt.noAria.reference': ['Témoins HTML natifs', 'Native HTML reference examples', 'Native HTML-Referenzbeispiele', 'Ejemplos HTML nativos de referencia', 'أمثلة HTML أصلية مرجعية'],
  'uwt.noAria.namedButton': ['Bouton avec un texte visible', 'Button with visible text', 'Schaltfläche mit sichtbarem Text', 'Botón con texto visible', 'زر بنص ظاهر'],
  'uwt.noAria.label': ['Champ avec un libellé natif', 'Field with a native label', 'Feld mit nativer Beschriftung', 'Campo con etiqueta nativa', 'حقل بتسمية أصلية'],
  'uwt.noAria.alt': ['Cercle blanc sur fond bleu', 'White circle on a blue background', 'Weißer Kreis auf blauem Hintergrund', 'Círculo blanco sobre fondo azul', 'دائرة بيضاء على خلفية زرقاء'],
  'uwt.noAria.native': ['Le texte du bouton, l’élément label et l’attribut alt fournissent les noms sans ajouter d’attribut ARIA.', 'Button text, the label element and the alt attribute provide names without adding ARIA attributes.', 'Schaltflächentext, label-Element und alt-Attribut liefern Namen ohne zusätzliche ARIA-Attribute.', 'El texto del botón, el elemento label y el atributo alt proporcionan nombres sin añadir atributos ARIA.', 'يوفر نص الزر وعنصر label وسمة alt الأسماء بدون إضافة سمات ARIA.'],
  'status.saved': ['Configuration enregistrée.', 'Configuration saved.', 'Konfiguration gespeichert.', 'Configuración guardada.', 'تم حفظ التهيئة.'],
  'status.unavailable': ['Persistance indisponible.', 'Persistence unavailable.', 'Speicherung nicht verfügbar.', 'Persistencia no disponible.', 'حفظ الإعدادات غير متاح.'],
  'tab.text': ['Texte', 'Text', 'Text', 'Texto', 'النص'],
  'tab.display': ['Affichage', 'Display', 'Anzeige', 'Visualización', 'العرض'],
  'tab.reading': ['Lecture', 'Reading', 'Lesen', 'Lectura', 'القراءة'],
  'tab.navigation': ['Navigation', 'Navigation', 'Navigation', 'Navegación', 'التنقل'],
  'tab.tools': ['Outils', 'Tools', 'Werkzeuge', 'Herramientas', 'الأدوات'],
  'tab.active': ['Onglet {label} : fonctions actives', '{label} tab: active functions', 'Registerkarte {label}: Funktionen aktiv', 'Pestaña {label}: funciones activas', 'علامة تبويب {label}: وظائف مفعلة'],
  'tab.inactive': ['Onglet {label} : aucune fonction active', '{label} tab: no active functions', 'Registerkarte {label}: keine Funktionen aktiv', 'Pestaña {label}: ninguna función activa', 'علامة تبويب {label}: لا وظائف مفعلة'],
  'tool.on': ['Oui', 'On', 'Ein', 'Sí', 'نعم'],
  'tool.off': ['Non', 'Off', 'Aus', 'No', 'لا'],
  'tool.toggleOn': ['Désactiver les aides {brand}', 'Disable {brand} aids', '{brand}-Hilfen deaktivieren', 'Desactivar las ayudas de {brand}', 'تعطيل وسائل المساعدة في {brand}'],
  'tool.toggleOff': ['Activer les aides {brand}', 'Enable {brand} aids', '{brand}-Hilfen aktivieren', 'Activar las ayudas de {brand}', 'تفعيل وسائل المساعدة في {brand}'],
  'tool.normal': ['Normale', 'Reset', 'Zurücksetzen', 'Restablecer', 'إعادة الضبط'],
  'tool.help': ['Aide', 'Help', 'Hilfe', 'Ayuda', 'المساعدة'],
  'tool.close': ['Fermer la barre {brand}', 'Close the {brand} toolbar', '{brand}-Werkzeugleiste schließen', 'Cerrar la barra de {brand}', 'إغلاق شريط {brand}'],
  'tool.helpClose': ['Fermer', 'Close', 'Schließen', 'Cerrar', 'إغلاق'],
  'tool.helpTitle': ['Aide {brand}', '{brand} help', '{brand}-Hilfe', 'Ayuda de {brand}', 'مساعدة {brand}'],
  'tool.zoomIn': ['Agrandir le texte', 'Increase text size', 'Text vergrößern', 'Aumentar el texto', 'تكبير النص'],
  'tool.zoomOut': ['Réduire le texte', 'Decrease text size', 'Text verkleinern', 'Reducir el texto', 'تصغير النص'],
  'tool.bold': ['Gras', 'Bold', 'Fettdruck', 'Negrita', 'نص عريض'],
  'tool.font': ['Police', 'Font', 'Schriftart', 'Fuente', 'الخط'],
  'tool.line': ['Interligne', 'Line spacing', 'Zeilenabstand', 'Interlineado', 'تباعد الأسطر'],
  'tool.uppercase': ['Majuscules', 'Uppercase', 'Großbuchstaben', 'Mayúsculas', 'أحرف كبيرة'],
  'tool.contrast': ['Contraste', 'Contrast', 'Kontrast', 'Contraste', 'التباين'],
  'tool.contrastNormal': ['Contraste normal', 'Normal contrast', 'Normaler Kontrast', 'Contraste normal', 'التباين العادي'],
  'tool.contrastLight': ['Contraste clair', 'Light contrast', 'Heller Kontrast', 'Contraste claro', 'تباين فاتح'],
  'tool.contrastMedium': ['Contraste intermédiaire', 'Medium contrast', 'Mittlerer Kontrast', 'Contraste intermedio', 'تباين متوسط'],
  'tool.contrastDark': ['Contraste sombre', 'Dark contrast', 'Dunkler Kontrast', 'Contraste oscuro', 'تباين داكن'],
  'tool.contrastLightActive': ['Contraste clair actif', 'Light contrast active', 'Heller Kontrast aktiv', 'Contraste claro activo', 'التباين الفاتح مفعل'],
  'tool.contrastMediumActive': ['Contraste intermédiaire actif', 'Medium contrast active', 'Mittlerer Kontrast aktiv', 'Contraste intermedio activo', 'التباين المتوسط مفعل'],
  'tool.contrastDarkActive': ['Contraste sombre actif', 'Dark contrast active', 'Dunkler Kontrast aktiv', 'Contraste oscuro activo', 'التباين الداكن مفعل'],
  'tool.ruler': ['Règle lecture', 'Reading ruler', 'Lesehilfe', 'Regla de lectura', 'مسطرة القراءة'],
  'tool.zebra': ['Lignes alternées', 'Alternating lines', 'Wechselnde Zeilen', 'Líneas alternas', 'أسطر متناوبة'],
  'tool.zebraShort': ['Lignes alt.', 'Alt. lines', 'Wechselz.', 'Líneas alt.', 'أسطر متناوبة'],
  'tool.mask': ['Masque lecture', 'Reading mask', 'Lesemaske', 'Máscara de lectura', 'قناع القراءة'],
  'tool.column': ['Colonne', 'Columns', 'Spalten', 'Columnas', 'أعمدة'],
  'tool.focus': ['Focus clavier', 'Keyboard focus', 'Tastaturfokus', 'Foco de teclado', 'تركيز لوحة المفاتيح'],
  'tool.scroll': ['Défilement', 'Scrolling', 'Bildlauf', 'Desplazamiento', 'التمرير'],
  'tool.magnifier': ['Loupe', 'Magnifier', 'Lupe', 'Lupa', 'العدسة المكبرة'],
  'tool.tableFocus': ['Focus table', 'Table focus', 'Tabellenfokus', 'Foco de tabla', 'تتبع خلايا الجدول'],
  'tool.tableUnavailable': ['Focus table indisponible', 'Table focus unavailable', 'Tabellenfokus nicht verfügbar', 'Foco de tabla no disponible', 'تتبع خلايا الجدول غير متاح'],
  'tool.noContent': ['Aucun contenu lisible détecté.', 'No readable content detected.', 'Keine lesbaren Inhalte erkannt.', 'No se ha detectado contenido legible.', 'لم يتم اكتشاف محتوى قابل للقراءة.'],
  'style.title': ['Style de barre {brand} : {style}', '{brand} toolbar style: {style}', 'Stil der {brand}-Werkzeugleiste: {style}', 'Estilo de la barra de {brand}: {style}', 'نمط شريط {brand}: {style}'],
  'style.standard': ['standard', 'standard', 'Standard', 'estándar', 'قياسي'],
  'style.readable': ['lisible', 'readable', 'gut lesbar', 'legible', 'واضح'],
  'style.white': ['blanc', 'white', 'weiß', 'blanco', 'أبيض'],
  'images.title': ['Options Images', 'Image options', 'Bildoptionen', 'Opciones de imágenes', 'خيارات الصور'],
  'images.normal': ['Images normales', 'Normal images', 'Normale Bilder', 'Imágenes normales', 'صور عادية'],
  'images.frame': ['Cadre image', 'Image frame', 'Bildrahmen', 'Marco de imagen', 'إطار الصورة'],
  'images.filter': ['Filtre léger', 'Light filter', 'Leichter Filter', 'Filtro suave', 'مرشح خفيف'],
  'persistence.active': ['Persistance active', 'Persistence enabled', 'Speicherung aktiviert', 'Persistencia activada', 'حفظ الإعدادات مفعل'],
  // DEVELOPMENT_DIAGNOSTICS_BEGIN
  'aria.title': ['Diagnostic ARIA {brand}', '{brand} ARIA diagnostic', '{brand}-ARIA-Diagnose', 'Diagnóstico ARIA de {brand}', 'تشخيص ARIA في {brand}'],
  'aria.copy': ['Copier le diagnostic', 'Copy diagnostic', 'Diagnose kopieren', 'Copiar el diagnóstico', 'نسخ التشخيص'],
  'aria.copied': ['Diagnostic copié', 'Diagnostic copied', 'Diagnose kopiert', 'Diagnóstico copiado', 'تم نسخ التشخيص'],
  'aria.manualCopy': ['Copie manuelle nécessaire', 'Manual copying required', 'Manuelles Kopieren erforderlich', 'Se requiere copia manual', 'يلزم النسخ اليدوي'],
  'aria.noCopy': ['Aucun diagnostic à copier', 'No diagnostic to copy', 'Keine Diagnose zum Kopieren', 'No hay diagnóstico que copiar', 'لا يوجد تشخيص لنسخه'],
  'aria.date': ['Date', 'Date', 'Datum', 'Fecha', 'التاريخ'],
  'aria.page': ['Page', 'Page', 'Seite', 'Página', 'الصفحة'],
  'aria.ajax': ['Fonction AJAX', 'AJAX function', 'AJAX-Funktion', 'Función AJAX', 'دالة AJAX'],
  'aria.fields': ['Éléments HTML inventoriés', 'Inventoried HTML elements', 'Erfasste HTML-Elemente', 'Elementos HTML inventariados', 'عناصر HTML المفحوصة'],
  'aria.total': ['Total', 'Total', 'Gesamt', 'Total', 'المجموع'],
  'aria.console': ['Console', 'Console', 'Konsole', 'Consola', 'وحدة التحكم'],
  'aria.consoleHelp': ['consulter aussi la console du navigateur pour le tableau détaillé.', 'also check the browser console for the detailed table.', 'Die ausführliche Tabelle finden Sie auch in der Browserkonsole.', 'consulte también la consola del navegador para ver la tabla detallada.', 'راجع أيضا وحدة تحكم المتصفح للاطلاع على الجدول التفصيلي.'],
  'aria.noFields': ['Aucun élément HTML hôte à inventorier.', 'No host HTML elements to inventory.', 'Keine HTML-Seitenelemente zu erfassen.', 'No hay elementos HTML de la página que inventariar.', 'لا توجد عناصر HTML في الصفحة لفحصها.'],
  'aria.noRecommendations': ['Aucune recommandation ARIA détectée pour les éléments HTML inventoriés.', 'No ARIA recommendations detected for the inventoried HTML elements.', 'Keine ARIA-Empfehlungen für die erfassten HTML-Elemente erkannt.', 'No se han detectado recomendaciones ARIA para los elementos HTML inventariados.', 'لم يتم اكتشاف توصيات ARIA لعناصر HTML المفحوصة.'],
  'aria.number': ['N°', 'No.', 'Nr.', 'N.º', 'الرقم'],
  'aria.fieldName': ['Élément HTML', 'HTML element', 'HTML-Element', 'Elemento HTML', 'عنصر HTML'],
  'aria.need': ['Besoin ARIA', 'ARIA requirement', 'ARIA-Anforderung', 'Necesidad ARIA', 'متطلب ARIA'],
  'aria.attribute': ['Attribut ARIA à affecter', 'ARIA attribute to assign', 'Zuzuweisendes ARIA-Attribut', 'Atributo ARIA que asignar', 'سمة ARIA المطلوب تعيينها'],
  'aria.layout': ['Table HTML de positionnement générée par un champ conteneur Webdev. Les lignes et cellules ne représentent pas des données tabulaires.', 'HTML layout table generated by a Webdev container field. Rows and cells do not represent tabular data.', 'HTML-Layouttabelle eines Webdev-Containerfelds. Zeilen und Zellen stellen keine Tabellendaten dar.', 'Tabla HTML de maquetación generada por un campo contenedor Webdev. Las filas y celdas no representan datos tabulares.', 'جدول HTML للتخطيط أنشأه حقل حاوية Webdev. لا تمثل الصفوف والخلايا بيانات جدولية.'],
  'aria.data': ['Table HTML générée par un champ conteneur Webdev mais comportant des marqueurs de données tabulaires. Vérification humaine nécessaire.', 'HTML table generated by a Webdev container field with tabular data markers. Human review required.', 'HTML-Tabelle eines Webdev-Containerfelds mit Merkmalen von Tabellendaten. Menschliche Prüfung erforderlich.', 'Tabla HTML generada por un campo contenedor Webdev con indicadores de datos tabulares. Se requiere revisión humana.', 'جدول HTML أنشأه حقل حاوية Webdev ويحتوي على مؤشرات بيانات جدولية. تلزم مراجعة بشرية.'],
  'aria.dataAdvice': ['Ne pas affecter role="presentation" avant d’avoir confirmé que la table sert uniquement au positionnement.', 'Do not assign role="presentation" until the table is confirmed to serve only layout purposes.', 'role="presentation" erst zuweisen, wenn die ausschließliche Nutzung zur Anordnung bestätigt wurde.', 'No asigne role="presentation" sin confirmar que la tabla solo sirve para maquetar.', 'لا تعين role="presentation" قبل التأكد من أن الجدول يستخدم للتخطيط فقط.'],
  'aria.emptyLabel': ['aria-label vide. Le contrôle peut devenir muet pour un lecteur d’écran.', 'Empty aria-label. The control may have no name for a screen reader.', 'Leeres aria-label. Das Bedienelement hat möglicherweise keinen Namen für Screenreader.', 'aria-label vacío. El control puede quedar sin nombre para un lector de pantalla.', 'قيمة aria-label فارغة. قد يصبح عنصر التحكم بلا اسم لقارئ الشاشة.'],
  'aria.missingLabel': ['aria-labelledby pointe vers un identifiant absent : {id}', 'aria-labelledby points to a missing identifier: {id}', 'aria-labelledby verweist auf eine fehlende Kennung: {id}', 'aria-labelledby apunta a un identificador inexistente: {id}', 'تشير aria-labelledby إلى معرف غير موجود: {id}'],
  'aria.missingDescription': ['aria-describedby pointe vers un identifiant absent : {id}', 'aria-describedby points to a missing identifier: {id}', 'aria-describedby verweist auf eine fehlende Kennung: {id}', 'aria-describedby apunta a un identificador inexistente: {id}', 'تشير aria-describedby إلى معرف غير موجود: {id}'],
  'aria.hiddenFocus': ['Élément focusable avec aria-hidden=true. Le clavier peut atteindre un élément caché aux aides techniques.', 'Focusable element with aria-hidden=true. Keyboard users can reach an element hidden from assistive technology.', 'Fokussierbares Element mit aria-hidden=true. Die Tastatur erreicht ein Element, das für Hilfstechnologien verborgen ist.', 'Elemento enfocable con aria-hidden=true. El teclado puede alcanzar un elemento oculto para las ayudas técnicas.', 'عنصر قابل للتركيز مع aria-hidden=true. يمكن بلوحة المفاتيح الوصول إلى عنصر مخفي عن التقنيات المساعدة.'],
  'aria.hiddenAdvice': ['Retirer aria-hidden="true" ou empêcher le focus', 'Remove aria-hidden="true" or prevent focus', 'aria-hidden="true" entfernen oder Fokus verhindern', 'Retire aria-hidden="true" o impida el foco', 'أزل aria-hidden="true" أو امنع التركيز'],
  'aria.invalidRole': ['Rôle ARIA manifestement invalide : {role}', 'Clearly invalid ARIA role: {role}', 'Offensichtlich ungültige ARIA-Rolle: {role}', 'Rol ARIA claramente no válido: {role}', 'دور ARIA غير صالح بوضوح: {role}'],
  'aria.unnamedButton': ['Bouton sans nom accessible. Le contrôle n’est pas compréhensible par lecteur d’écran.', 'Button without an accessible name. A screen reader cannot identify the control.', 'Schaltfläche ohne zugänglichen Namen. Ein Screenreader kann das Bedienelement nicht erkennen.', 'Botón sin nombre accesible. Un lector de pantalla no puede identificar el control.', 'زر بلا اسم ميسر. لا يستطيع قارئ الشاشة تحديد عنصر التحكم.'],
  'aria.unnamedImage': ['Image cliquable sans nom accessible. L’action n’est pas annoncée.', 'Clickable image without an accessible name. Its action is not announced.', 'Anklickbares Bild ohne zugänglichen Namen. Seine Aktion wird nicht angesagt.', 'Imagen pulsable sin nombre accesible. Su acción no se anuncia.', 'صورة قابلة للنقر بلا اسم ميسر. لا يعلن عن إجراءها.'],
  'aria.unnamedField': ['Champ de saisie sans libellé détectable. Le champ peut être difficile à identifier.', 'Input field without a detectable label. The field may be difficult to identify.', 'Eingabefeld ohne erkennbares Label. Das Feld ist möglicherweise schwer zu erkennen.', 'Campo de entrada sin etiqueta detectable. Puede resultar difícil identificarlo.', 'حقل إدخال بلا تسمية قابلة للاكتشاف. قد يصعب تحديد الحقل.'],
  'aria.clickKeyboard': ['Élément avec onclick non focusable au clavier. L’action peut être inaccessible.', 'Element with onclick that cannot receive keyboard focus. Its action may be inaccessible.', 'Element mit onclick ohne Tastaturfokus. Seine Aktion ist möglicherweise nicht zugänglich.', 'Elemento con onclick que no recibe foco de teclado. Su acción puede ser inaccesible.', 'عنصر مع onclick لا يقبل تركيز لوحة المفاتيح. قد يتعذر الوصول إلى الإجراء.'],
  'aria.interactiveTable': ['Table Webdev avec éléments internes interactifs détectés. Vérifier les libellés et l’accès clavier si nécessaire.', 'Webdev table with interactive inner elements detected. Check labels and keyboard access as needed.', 'Webdev-Tabelle mit interaktiven inneren Elementen erkannt. Labels und Tastaturzugriff bei Bedarf prüfen.', 'Se ha detectado una tabla Webdev con elementos internos interactivos. Revise las etiquetas y el acceso por teclado cuando proceda.', 'اكتشف جدول Webdev بعناصر تفاعلية داخلية. تحقق من التسميات والوصول بلوحة المفاتيح عند الحاجة.'],
  'aria.tableAdvice': ['Vérifier la table et ses boutons internes.', 'Check the table and its inner buttons.', 'Tabelle und ihre inneren Schaltflächen prüfen.', 'Revise la tabla y sus botones internos.', 'تحقق من الجدول وأزراره الداخلية.'],
  'aria.duplicate': ['Identifiant HTML dupliqué : "{id}" ({count} occurrences dans le document). Élément réel concerné : {element}.', 'Duplicate HTML identifier: "{id}" ({count} occurrences in the document). Actual element: {element}.', 'Doppelte HTML-Kennung: "{id}" ({count} Vorkommen im Dokument). Betroffenes Element: {element}.', 'Identificador HTML duplicado: "{id}" ({count} apariciones en el documento). Elemento afectado: {element}.', 'معرف HTML مكرر: "{id}" ({count} مرات في المستند). العنصر المعني: {element}.'],
  'aria.uniqueAdvice': ['Rendre unique chaque attribut id="{id}".', 'Make every id="{id}" attribute unique.', 'Jedes Attribut id="{id}" eindeutig machen.', 'Haga único cada atributo id="{id}".', 'اجعل كل سمة id="{id}" فريدة.'],
  'aria.usefulLabel': ['Libellé utile', 'Useful label', 'Hilfreiches Label', 'Etiqueta útil', 'تسمية مفيدة'],
  'aria.buttonLabel': ['Libellé du bouton', 'Button label', 'Schaltflächenlabel', 'Etiqueta del botón', 'تسمية الزر'],
  'aria.actionLabel': ['Libellé de l’action', 'Action label', 'Aktionslabel', 'Etiqueta de la acción', 'تسمية الإجراء'],
  'aria.fieldLabel': ['Libellé du champ', 'Field label', 'Feldlabel', 'Etiqueta del campo', 'تسمية الحقل'],
  'aria.labelAdvice': ['aria-label="Libellé utile" ou aria-labelledby="ID_libellé_existant"', 'aria-label="Useful label" or aria-labelledby="existing_label_ID"', 'aria-label="Hilfreiches Label" oder aria-labelledby="vorhandene_Label_ID"', 'aria-label="Etiqueta útil" o aria-labelledby="ID_etiqueta_existente"', 'aria-label="تسمية مفيدة" أو aria-labelledby="existing_label_ID"'],
  'aria.descriptionAdvice': ['aria-describedby="ID_description_existante" ou supprimer l’attribut', 'aria-describedby="existing_description_ID" or remove the attribute', 'aria-describedby="vorhandene_Beschreibungs_ID" oder Attribut entfernen', 'aria-describedby="ID_descripcion_existente" o elimine el atributo', 'aria-describedby="existing_description_ID" أو أزل السمة'],
  'aria.roleAdvice': ['role="Valeur ARIA valide" ou supprimer role', 'role="Valid ARIA value" or remove role', 'role="Gültiger ARIA-Wert" oder role entfernen', 'role="Valor ARIA válido" o elimine role', 'role="قيمة ARIA صالحة" أو أزل role'],
  'aria.document': ['Document HTML', 'HTML document', 'HTML-Dokument', 'Documento HTML', 'مستند HTML'],
  'diag.duplicateId': ['Les identifiants HTML doivent être uniques.', 'HTML identifiers must be unique.', 'HTML-Kennungen müssen eindeutig sein.', 'Los identificadores HTML deben ser únicos.', 'يجب أن تكون معرفات HTML فريدة.'],
  'diag.emptyLabel': ['Le libellé aria-label est vide.', 'The aria-label is empty.', 'Das aria-label ist leer.', 'El aria-label está vacío.', 'قيمة aria-label فارغة.'],
  'diag.missingReference': ['Une référence ARIA ne correspond à aucun élément.', 'An ARIA reference has no matching element.', 'Eine ARIA-Referenz hat kein passendes Element.', 'Una referencia ARIA no tiene un elemento correspondiente.', 'لا يوجد عنصر مطابق لأحد مراجع ARIA.'],
  'diag.hiddenFocusable': ['Un élément focusable est masqué aux technologies d’assistance.', 'A focusable element is hidden from assistive technology.', 'Ein fokussierbares Element ist vor Hilfstechnologien verborgen.', 'Un elemento enfocable está oculto para las tecnologías de asistencia.', 'عنصر قابل للتركيز مخفي عن التقنيات المساعدة.'],
  'diag.invalidRole': ['Aucun rôle ARIA reconnu n’a été trouvé.', 'No recognized ARIA role was found.', 'Es wurde keine anerkannte ARIA-Rolle gefunden.', 'No se ha encontrado ningún rol ARIA reconocido.', 'لم يعثر على دور ARIA معروف.'],
  'diag.missingButtonName': ['Un bouton ne possède aucun nom accessible détectable.', 'A button has no detectable accessible name.', 'Eine Schaltfläche hat keinen erkennbaren zugänglichen Namen.', 'Un botón no tiene un nombre accesible detectable.', 'لا يوجد اسم ميسر قابل للاكتشاف لأحد الأزرار.'],
  'diag.missingFieldLabel': ['Un champ de formulaire ne possède aucun libellé détectable.', 'A form field has no detectable label.', 'Ein Formularfeld hat kein erkennbares Label.', 'Un campo de formulario no tiene una etiqueta detectable.', 'لا توجد تسمية قابلة للاكتشاف لأحد حقول النموذج.'],
  'diag.missingImageName': ['Une image cliquable ne possède aucun nom accessible détectable.', 'A clickable image has no detectable accessible name.', 'Ein anklickbares Bild hat keinen erkennbaren zugänglichen Namen.', 'Una imagen pulsable no tiene un nombre accesible detectable.', 'لا يوجد اسم ميسر قابل للاكتشاف لإحدى الصور القابلة للنقر.'],
  'diag.clickNotFocusable': ['Une action onclick ne peut pas recevoir le focus clavier.', 'An inline click action is not focusable by keyboard.', 'Eine eingebettete Klickaktion kann keinen Tastaturfokus erhalten.', 'Una acción de clic en línea no recibe foco de teclado.', 'لا يمكن تركيز أحد إجراءات النقر المضمنة بلوحة المفاتيح.'],
  'diag.scopeAria': ['Vérifications HTML heuristiques de la page hôte ; une revue humaine reste nécessaire.', 'Heuristic HTML checks of the host page; human review remains necessary.', 'Heuristische HTML-Prüfungen der Hostseite; eine menschliche Prüfung bleibt erforderlich.', 'Comprobaciones HTML heurísticas de la página anfitriona; sigue siendo necesaria una revisión humana.', 'فحوص HTML استدلالية للصفحة المضيفة؛ تظل المراجعة البشرية ضرورية.'],
  'diag.scopeSelf': ['Structure, états, options et décalage actuels de la barre Vualtoo.', 'Current Vualtoo structure, states, options and toolbar offset.', 'Aktuelle Vualtoo-Struktur, Zustände, Optionen und Versatz der Werkzeugleiste.', 'Estructura, estados, opciones y desplazamiento actuales de la barra Vualtoo.', 'بنية Vualtoo الحالية وحالاتها وخياراتها وإزاحة الشريط.'],
  'diag.limitCertification': ['Ce diagnostic ne constitue pas une certification d’accessibilité.', 'This is not an accessibility certification.', 'Diese Diagnose ist keine Zertifizierung der Barrierefreiheit.', 'Este diagnóstico no constituye una certificación de accesibilidad.', 'لا يمثل هذا التشخيص شهادة لإمكانية الوصول.'],
  'diag.limitMetadata': ['Aucune métadonnée de champ Webdev ni aucun algorithme complet de nom accessible ne sont supposés.', 'No Webdev field metadata or complete accessible-name algorithm is assumed.', 'Es werden weder Webdev-Feldmetadaten noch ein vollständiger Algorithmus für zugängliche Namen vorausgesetzt.', 'No se presuponen metadatos de campos Webdev ni un algoritmo completo de nombre accesible.', 'لا يفترض توفر بيانات وصفية لحقول Webdev أو خوارزمية كاملة للأسماء الميسرة.'],
  'diag.limitInteractions': ['Les gestionnaires d’événements du navigateur et les aides visuelles de lecture nécessitent des tests d’interaction.', 'Registered browser event handlers and visual reading aids require interaction tests.', 'Registrierte Browser-Ereignisbehandlungen und visuelle Lesehilfen erfordern Interaktionstests.', 'Los manejadores de eventos del navegador y las ayudas visuales de lectura requieren pruebas de interacción.', 'تتطلب معالجات أحداث المتصفح ووسائل مساعدة القراءة البصرية اختبارات تفاعل.'],
  // DEVELOPMENT_DIAGNOSTICS_END
  'help.title': ['{brand} - Accessibilité visuelle', '{brand} - Visual accessibility', '{brand} - Visuelle Barrierefreiheit', '{brand} - Accesibilidad visual', '{brand} - تسهيل الوصول البصري'],
  'help.intro.light': ['{brand} propose des aides visuelles simples pour améliorer la lecture sans alourdir la page.', '{brand} provides simple visual aids to improve reading without cluttering the page.', '{brand} bietet einfache visuelle Hilfen, die das Lesen erleichtern, ohne die Seite zu überladen.', '{brand} ofrece ayudas visuales sencillas para mejorar la lectura sin sobrecargar la página.', 'يوفر {brand} وسائل مساعدة بصرية بسيطة لتحسين القراءة دون إثقال الصفحة.'],
  'help.intro.full': ['{brand} est une barre d’outils d’accessibilité permettant d’adapter l’affichage de la page à vos besoins de lecture.', '{brand} is an accessibility toolbar for adapting the page display to your reading needs.', '{brand} ist eine Werkzeugleiste für Barrierefreiheit, mit der Sie die Anzeige an Ihre Lesebedürfnisse anpassen können.', '{brand} es una barra de accesibilidad para adaptar la visualización de la página a sus necesidades de lectura.', '{brand} شريط أدوات لتسهيل الوصول يتيح تكييف عرض الصفحة مع احتياجات القراءة.'],
  'help.displayOnly': ['Les réglages modifient uniquement l’affichage. Ils ne modifient pas les données de l’application.', 'Settings only change the display. They do not change application data.', 'Die Einstellungen ändern nur die Anzeige, nicht die Daten der Anwendung.', 'Los ajustes solo modifican la visualización. No modifican los datos de la aplicación.', 'تغير الإعدادات طريقة العرض فقط ولا تغير بيانات التطبيق.'],
  'help.general': ['Commandes générales', 'General controls', 'Allgemeine Bedienelemente', 'Controles generales', 'عناصر التحكم العامة'],
  'help.toggle': ['active ou désactive temporairement les aides sans fermer la barre.', 'temporarily enables or disables the aids without closing the toolbar.', 'aktiviert oder deaktiviert die Hilfen vorübergehend, ohne die Werkzeugleiste zu schließen.', 'activa o desactiva temporalmente las ayudas sin cerrar la barra.', 'يفعل وسائل المساعدة أو يعطلها مؤقتا دون إغلاق الشريط.'],
  'help.style': ['le petit bouton rond près de l’interrupteur fait défiler les styles standard, lisible et blanc.', 'the small round button next to the switch cycles through standard, readable and white styles.', 'Die kleine runde Schaltfläche neben dem Schalter wechselt zwischen Standard, gut lesbar und weiß.', 'el pequeño botón redondo junto al interruptor alterna entre los estilos estándar, legible y blanco.', 'يتنقل الزر الدائري الصغير بجوار المفتاح بين الأنماط القياسي والواضح والأبيض.'],
  'help.styleLabel': ['Style de barre', 'Toolbar style', 'Werkzeugleistenstil', 'Estilo de la barra', 'نمط الشريط'],
  'help.reset.light': ['annule les aides actives.', 'clears active aids.', 'setzt die aktiven Hilfen zurück.', 'anula las ayudas activas.', 'يلغي وسائل المساعدة المفعلة.'],
  'help.reset.full': ['réinitialise les réglages d’affichage sans modifier l’état de l’interrupteur.', 'resets display settings without changing the switch state.', 'setzt die Anzeigeeinstellungen zurück, ohne den Schalterzustand zu ändern.', 'restablece los ajustes de visualización sin cambiar el estado del interruptor.', 'يعيد ضبط إعدادات العرض دون تغيير حالة المفتاح.'],
  'help.open': ['ouvre cette aide.', 'opens this help.', 'öffnet diese Hilfe.', 'abre esta ayuda.', 'يفتح هذه المساعدة.'],
  'help.close': ['ferme la barre {brand}.', 'closes the {brand} toolbar.', 'schließt die {brand}-Werkzeugleiste.', 'cierra la barra de {brand}.', 'يغلق شريط {brand}.'],
  'help.persistenceTitle': ['Configuration et persistance', 'Configuration and persistence', 'Konfiguration und Speicherung', 'Configuración y persistencia', 'التهيئة وحفظ الإعدادات'],
  'help.persistence': ['Lorsque la persistance est active, les réglages sont enregistrés automatiquement. Ils peuvent être restaurés après le rechargement, le changement de page ou une nouvelle ouverture de la barre. Une petite icône verte près de la version indique que la persistance est active.', 'When persistence is enabled, settings are saved automatically. They can be restored after reloading, changing pages or reopening the toolbar. A small green icon next to the version indicates that persistence is enabled.', 'Bei aktivierter Speicherung werden die Einstellungen automatisch gespeichert. Sie können nach dem Neuladen, einem Seitenwechsel oder dem erneuten Öffnen der Werkzeugleiste wiederhergestellt werden. Ein kleines grünes Symbol neben der Version zeigt die aktivierte Speicherung an.', 'Cuando la persistencia está activada, los ajustes se guardan automáticamente. Pueden restaurarse al recargar, cambiar de página o volver a abrir la barra. Un pequeño icono verde junto a la versión indica que la persistencia está activada.', 'عند تفعيل حفظ الإعدادات تحفظ التعديلات تلقائيا. ويمكن استعادتها بعد إعادة التحميل أو الانتقال إلى صفحة أخرى أو إعادة فتح الشريط. تشير أيقونة خضراء صغيرة بجوار الإصدار إلى تفعيل الحفظ.'],
  'help.functions': ['Fonctions disponibles', 'Available functions', 'Verfügbare Funktionen', 'Funciones disponibles', 'الوظائف المتاحة'],
  'help.zoomIn': ['augmente progressivement la taille des textes.', 'gradually increases text size.', 'vergrößert den Text schrittweise.', 'aumenta progresivamente el tamaño del texto.', 'يزيد حجم النص تدريجيا.'],
  'help.zoomOut': ['réduit progressivement la taille des textes.', 'gradually decreases text size.', 'verkleinert den Text schrittweise.', 'reduce progresivamente el tamaño del texto.', 'يقلل حجم النص تدريجيا.'],
  'help.bold': ['renforce l’épaisseur des textes.', 'makes text bolder.', 'stellt den Text kräftiger dar.', 'refuerza el grosor del texto.', 'يجعل النص أكثر سماكة.'],
  'help.font': ['applique une police plus lisible.', 'applies a more readable font.', 'wendet eine besser lesbare Schriftart an.', 'aplica una fuente más legible.', 'يطبق خطا أسهل للقراءة.'],
  'help.line': ['augmente l’espace entre les lignes.', 'increases the space between lines.', 'vergrößert den Abstand zwischen den Zeilen.', 'aumenta el espacio entre líneas.', 'يزيد المسافة بين الأسطر.'],
  'help.uppercase': ['affiche les textes en majuscules sans modifier les données.', 'displays text in uppercase without changing the data.', 'zeigt Text in Großbuchstaben an, ohne die Daten zu ändern.', 'muestra el texto en mayúsculas sin modificar los datos.', 'يعرض النص بأحرف كبيرة دون تغيير البيانات.'],
  'help.contrast': ['alterne les affichages normal, clair, intermédiaire et sombre.', 'cycles through normal, light, medium and dark display modes.', 'wechselt zwischen normaler, heller, mittlerer und dunkler Anzeige.', 'alterna entre las visualizaciones normal, clara, intermedia y oscura.', 'يتنقل بين أوضاع العرض العادي والفاتح والمتوسط والداكن.'],
  'help.contrastLight': ['applique un fond blanc et un texte noir.', 'uses a white background and black text.', 'verwendet einen weißen Hintergrund und schwarzen Text.', 'aplica fondo blanco y texto negro.', 'يستخدم خلفية بيضاء ونصا أسود.'],
  'help.contrastMedium': ['applique un fond gris clair et un texte sombre.', 'uses a light grey background and dark text.', 'verwendet einen hellgrauen Hintergrund und dunklen Text.', 'aplica fondo gris claro y texto oscuro.', 'يستخدم خلفية رمادية فاتحة ونصا داكنا.'],
  'help.contrastDark': ['applique un fond noir et un texte clair.', 'uses a black background and light text.', 'verwendet einen schwarzen Hintergrund und hellen Text.', 'aplica fondo negro y texto claro.', 'يستخدم خلفية سوداء ونصا فاتحا.'],
  'help.mobileTitle': ["Écran étroit et toucher","Narrow screens and touch","Schmale Bildschirme und Touchbedienung","Pantallas estrechas y entrada táctil","الشاشات الضيقة والتحكم باللمس"],
  'help.mobile.light': ["La règle suit le défilement de la page, de 20 % à 95 % de la zone visible sous la barre. Quand le Focus table est actif, touchez une cellule pour la mettre en évidence. L’aide possède un ascenseur visible.","The ruler follows page scrolling from 20% to 95% of the visible area below the toolbar. With Table focus active, tap a cell to highlight it. Help has a visible scrollbar.","Die Hilfslinie folgt dem Scrollfortschritt der Seite von 20 % bis 95 % des sichtbaren Bereichs unter der Leiste. Tippen Sie bei aktivem Tabellenfokus auf eine Zelle, um sie hervorzuheben. Die Hilfe hat eine sichtbare Bildlaufleiste.","La regla sigue el desplazamiento de la página del 20 % al 95 % de la zona visible bajo la barra. Con el foco de tabla activo, toque una celda para resaltarla. La ayuda tiene una barra de desplazamiento visible.","تتبع المسطرة تقدم تمرير الصفحة من 20٪ إلى 95٪ من المنطقة المرئية أسفل الشريط. عند تفعيل تركيز الجدول، المس خلية لتمييزها. تحتوي المساعدة على شريط تمرير ظاهر."],
  'help.mobile.full': ["La règle et le masque suivent le défilement de la page, de 20 % à 95 % de la zone visible sous la barre, en restant entièrement visibles. La hauteur du masque s’adapte à l’espace disponible sans changer le réglage enregistré. Faites glisser un doigt sur le texte pour déplacer la loupe active ; désactivez-la pour retrouver le défilement habituel. L’aide possède un ascenseur visible.","The ruler and mask follow page scrolling from 20% to 95% of the visible area below the toolbar, clamped to remain fully visible. The mask height adapts to the available space without changing the saved setting. Drag a finger over text to move the active magnifier; turn it off to restore normal scrolling. Help has a visible scrollbar.","Hilfslinie und Maske folgen dem Scrollfortschritt der Seite von 20 % bis 95 % des sichtbaren Bereichs unter der Leiste und bleiben vollständig sichtbar. Die Maskenhöhe passt sich dem verfügbaren Platz an, ohne die gespeicherte Einstellung zu ändern. Ziehen Sie einen Finger über den Text, um die aktive Lupe zu bewegen; deaktivieren Sie sie, um wieder normal zu scrollen. Die Hilfe hat eine sichtbare Bildlaufleiste.","La regla y la máscara siguen el desplazamiento de la página del 20 % al 95 % de la zona visible bajo la barra, manteniéndose completamente visibles. La altura de la máscara se adapta al espacio disponible sin cambiar el ajuste guardado. Arrastre un dedo sobre el texto para mover la lupa activa; desactívela para recuperar el desplazamiento habitual. La ayuda tiene una barra de desplazamiento visible.","تتبع المسطرة والقناع تقدم تمرير الصفحة من 20٪ إلى 95٪ من المنطقة المرئية أسفل الشريط مع بقائهما ظاهرين بالكامل. يتكيف ارتفاع القناع مع المساحة المتاحة دون تغيير الإعداد المحفوظ. اسحب إصبعا فوق النص لتحريك العدسة المكبرة المفعلة، وأوقفها لاستعادة التمرير المعتاد. تحتوي المساعدة على شريط تمرير ظاهر."],
  'help.ruler': ['affiche une règle horizontale pour guider la lecture.', 'shows a horizontal ruler to guide reading.', 'zeigt eine horizontale Hilfslinie zum Lesen an.', 'muestra una regla horizontal para guiar la lectura.', 'يعرض مسطرة أفقية لتوجيه القراءة.'],
  'help.ruler.light': ["Sur écran large, affiche une règle horizontale qui suit la souris.","On wide screens, shows a horizontal ruler that follows the mouse.","Auf breiten Bildschirmen: zeigt eine horizontale Hilfslinie an, die der Maus folgt.","En pantallas anchas, muestra una regla horizontal que sigue al ratón.","على الشاشات الواسعة: يعرض مسطرة أفقية تتبع الفأرة."],
  'help.zebra': ['met en évidence une ligne de texte sur deux pour guider la lecture.', 'highlights alternating text lines to guide reading.', 'hebt jede zweite Textzeile als Lesehilfe hervor.', 'resalta una línea de cada dos para guiar la lectura.', 'يميز أسطر النص بالتناوب لتوجيه القراءة.'],
  'help.mask': ['affiche une zone horizontale de lecture.', 'shows a horizontal reading area.', 'zeigt einen horizontalen Lesebereich an.', 'muestra una zona horizontal de lectura.', 'يعرض منطقة قراءة أفقية.'],
  'help.column': ['présente le contenu principal en deux colonnes.', 'presents the main content in two columns.', 'stellt den Hauptinhalt in zwei Spalten dar.', 'presenta el contenido principal en dos columnas.', 'يعرض المحتوى الرئيسي في عمودين.'],
  'help.moveReading': ["Sur écran large, La règle et le masque peuvent être déplacés avec la souris ou avec les flèches haut et bas du clavier.","On wide screens, Move the ruler and mask with the mouse or with the Up and Down arrow keys.","Auf breiten Bildschirmen: Verschieben Sie Hilfslinie und Lesemaske mit der Maus oder mit den Pfeiltasten nach oben und unten.","En pantallas anchas, La regla y la máscara pueden moverse con el ratón o con las flechas arriba y abajo del teclado.","على الشاشات الواسعة: يمكن تحريك المسطرة والقناع بالفأرة أو بمفتاحي السهمين لأعلى ولأسفل."],
  'help.focus': ['renforce le contour de l’élément actif pendant la navigation au clavier.', 'highlights the outline of the active element during keyboard navigation.', 'hebt den Umriss des aktiven Elements bei der Tastaturnavigation hervor.', 'refuerza el contorno del elemento activo al navegar con el teclado.', 'يبرز حدود العنصر النشط أثناء التنقل بلوحة المفاتيح.'],
  'help.scroll': ['élargit les ascenseurs et ajoute une aide au défilement lorsque c’est utile.', 'widens scrollbars and adds a scrolling aid when useful.', 'verbreitert die Bildlaufleisten und ergänzt bei Bedarf eine Bildlaufhilfe.', 'ensancha las barras y añade una ayuda de desplazamiento cuando resulta útil.', 'يوسع أشرطة التمرير ويضيف وسيلة مساعدة للتمرير عند الحاجة.'],
  'help.magnifier': ['affiche une loupe autour du pointeur de la souris. Les flèches du clavier déplacent la loupe. Échap la ferme.', 'shows a magnifier around the mouse pointer. Use the arrow keys to move it and Escape to close it.', 'zeigt eine Lupe um den Mauszeiger an. Die Pfeiltasten bewegen die Lupe, Escape schließt sie.', 'muestra una lupa alrededor del puntero. Las flechas del teclado la mueven y Escape la cierra.', 'يعرض عدسة مكبرة حول مؤشر الفأرة. تحركها مفاتيح الأسهم ويغلقها مفتاح Escape.'],
  'help.tableIntro': ['parcourt visuellement les cellules des tables compatibles.', 'visually moves through cells in compatible tables.', 'führt visuell durch die Zellen kompatibler Tabellen.', 'recorre visualmente las celdas de las tablas compatibles.', 'يتنقل بصريا بين خلايا الجداول المتوافقة.'],
  'help.tableStates': ['Le bouton est absent sans table compatible, visible mais grisé si les tables compatibles sont masquées, et disponible si au moins une table compatible est affichée, même sous la ligne de flottaison.', 'The button is absent when no compatible table exists, visible but disabled when compatible tables are hidden, and available when at least one compatible table is displayed, even below the fold.', 'Die Schaltfläche fehlt, wenn keine kompatible Tabelle vorhanden ist. Bei ausgeblendeten kompatiblen Tabellen ist sie sichtbar, aber deaktiviert. Sie ist verfügbar, sobald eine kompatible Tabelle angezeigt wird, auch außerhalb des sichtbaren Bereichs.', 'El botón no aparece si no hay tablas compatibles, se muestra desactivado si están ocultas y está disponible si se muestra al menos una, incluso fuera de la zona visible.', 'لا يظهر الزر عند غياب جداول متوافقة، ويظهر معطلا إذا كانت الجداول المتوافقة مخفية، ويتاح عند عرض جدول متوافق واحد على الأقل حتى أسفل الجزء المرئي من الصفحة.'],
  'help.tableStart': ['À l’activation, la première cellule d’une structure tabulaire exploitable est encadrée.', 'When activated, the first cell of a usable table structure is outlined.', 'Beim Aktivieren wird die erste Zelle einer nutzbaren Tabellenstruktur umrahmt.', 'Al activarlo se enmarca la primera celda de una estructura de tabla utilizable.', 'عند التفعيل تحاط أول خلية في بنية جدول قابلة للاستخدام بإطار.'],
  'help.tableArrows': ['Flèche droite / gauche : cellule suivante ou précédente. Flèche bas / haut : même colonne de la ligne suivante ou précédente, si elle existe.', 'Right / Left arrow: next or previous cell. Down / Up arrow: the same column in the next or previous row, when it exists.', 'Pfeil rechts / links: nächste oder vorherige Zelle. Pfeil unten / oben: dieselbe Spalte in der nächsten oder vorherigen Zeile, sofern vorhanden.', 'Flecha derecha / izquierda: celda siguiente o anterior. Flecha abajo / arriba: misma columna de la fila siguiente o anterior, si existe.', 'السهم الأيمن أو الأيسر: الخلية التالية أو السابقة. السهم لأسفل أو لأعلى: العمود نفسه في الصف التالي أو السابق إن وجد.'],
  'help.tableVisual': ['Le parcours est uniquement visuel et ne modifie pas le focus clavier natif. Si le contenu est masqué ou remplacé, le parcours se désactive et le cadre disparaît.', 'Navigation is visual only and does not change native keyboard focus. Hiding or replacing the content stops navigation and removes the outline.', 'Der Durchlauf ist rein visuell und ändert den nativen Tastaturfokus nicht. Wird der Inhalt ausgeblendet oder ersetzt, endet der Durchlauf und der Rahmen verschwindet.', 'El recorrido es solo visual y no cambia el foco de teclado nativo. Si el contenido se oculta o sustituye, el recorrido termina y el marco desaparece.', 'التنقل بصري فقط ولا يغير تركيز لوحة المفاتيح الأصلي. إذا أخفي المحتوى أو استبدل يتوقف التنقل ويختفي الإطار.'],
  'help.tableExit': ['Échap, la réinitialisation, la fermeture de la barre ou la désactivation globale quittent le parcours.', 'Escape, reset, closing the toolbar or disabling all aids ends navigation.', 'Escape, Zurücksetzen, das Schließen der Werkzeugleiste oder das Deaktivieren aller Hilfen beendet den Durchlauf.', 'Escape, el restablecimiento, el cierre de la barra o la desactivación general terminan el recorrido.', 'ينهي مفتاح Escape أو إعادة الضبط أو إغلاق الشريط أو تعطيل جميع وسائل المساعدة هذا التنقل.'],
  'help.imagesIntro': ['Quand un contraste est actif, trois options apparaissent sous le bouton du contraste actif.', 'When contrast is active, three options appear below the active contrast button.', 'Bei aktivem Kontrast erscheinen drei Optionen unter der aktiven Kontrastschaltfläche.', 'Cuando hay un contraste activo, aparecen tres opciones debajo de su botón.', 'عند تفعيل التباين تظهر ثلاثة خيارات أسفل زر التباين النشط.'],
  'help.imagesNormal': ['conserve les images.', 'keeps images.', 'behält die Bilder bei.', 'conserva las imágenes.', 'يحتفظ بالصور.'],
  'help.imagesFrame': ['conserve l’emplacement de l’image avec un cadre renforcé.', 'keeps the image space with a stronger frame.', 'behält den Bildbereich mit einem kräftigeren Rahmen bei.', 'conserva el espacio de la imagen con un marco reforzado.', 'يحتفظ بمساحة الصورة مع إطار بارز.'],
  'help.imagesFilter': ['conserve l’image avec un filtre léger en nuances de gris.', 'keeps the image with a light greyscale filter.', 'behält das Bild mit einem leichten Graustufenfilter bei.', 'conserva la imagen con un filtro suave en escala de grises.', 'يحتفظ بالصورة مع مرشح خفيف بدرجات الرمادي.'],
  'help.imagesReset': ['Changer ou désactiver le contraste rétablit automatiquement le mode normal des images.', 'Changing or disabling contrast automatically resets images to normal mode.', 'Ein Kontrastwechsel oder das Deaktivieren des Kontrasts setzt die Bilder automatisch auf den normalen Modus zurück.', 'Cambiar o desactivar el contraste restablece automáticamente las imágenes al modo normal.', 'يعيد تغيير التباين أو تعطيله الصور تلقائيا إلى الوضع العادي.'],
  'help.shortcuts': ['Raccourcis et touches de secours', 'Shortcuts and rescue keys', 'Tastenkürzel und Notfalltasten', 'Atajos y teclas de rescate', 'الاختصارات ومفاتيح الاستعادة'],
  'help.escape': ['Échap annule la dernière aide compatible, ferme l’aide ou quitte le parcours des tables.', 'Escape cancels the last compatible aid, closes help or exits table navigation.', 'Escape beendet die letzte kompatible Hilfe, schließt die Hilfe oder beendet den Tabellendurchlauf.', 'Escape cancela la última ayuda compatible, cierra la ayuda o termina el recorrido de tablas.', 'يلغي Escape آخر وسيلة مساعدة متوافقة أو يغلق المساعدة أو ينهي التنقل في الجدول.'],
  'help.reopen': ['tente de rouvrir la barre {brand}.', 'attempts to reopen the {brand} toolbar.', 'versucht, die {brand}-Werkzeugleiste erneut zu öffnen.', 'intenta volver a abrir la barra de {brand}.', 'يحاول إعادة فتح شريط {brand}.'],
  'help.resetAll': ['réinitialise les aides et leur affichage. Les réglages personnels de règle et de masque sont conservés. Si la persistance est active, la configuration résultante est enregistrée.', 'resets the aids and their display. Personal ruler and mask settings are retained. If persistence is enabled, the resulting configuration is saved.', 'setzt die Hilfen und ihre Darstellung zurück. Persönliche Lineal- und Maskeneinstellungen bleiben erhalten. Bei aktiver Speicherung wird die resultierende Konfiguration gespeichert.', 'restablece las ayudas y su visualización. Se conservan los ajustes personales de regla y máscara. Si la persistencia está activa, se guarda la configuración resultante.', 'يعيد ضبط وسائل المساعدة وعرضها مع الاحتفاظ بإعدادات المسطرة والقناع الشخصية. تحفظ التهيئة الناتجة إذا كان الحفظ مفعلا.'],
  // DEVELOPMENT_DIAGNOSTICS_BEGIN
  'help.diagnosticTitle': ['Diagnostic ARIA', 'ARIA diagnostic', 'ARIA-Diagnose', 'Diagnóstico ARIA', 'تشخيص ARIA'],
  'help.diagnostic': ['Avec une barre ouverte, exécutez **VUALTOO_ARIA_Diag()** dans la console du navigateur. Le diagnostic est disponible dans les deux packages. Il ne modifie pas la page hôte ; son rapport Markdown est affiché et peut être copié.', 'With a toolbar open, execute **VUALTOO_ARIA_Diag()** in the browser console. The diagnostic is available in both packages. It does not modify the host page; its Markdown report is displayed and can be copied.', 'Bei geöffneter Leiste **VUALTOO_ARIA_Diag()** in der Browserkonsole ausführen. Die Diagnose ist in beiden Paketen verfügbar. Sie verändert die Hostseite nicht; der angezeigte Markdown-Bericht kann kopiert werden.', 'Con una barra abierta, ejecute **VUALTOO_ARIA_Diag()** en la consola del navegador. El diagnóstico está disponible en ambos paquetes. No modifica la página anfitriona; el informe Markdown se muestra y puede copiarse.', 'عند فتح الشريط، نفذ **VUALTOO_ARIA_Diag()** في وحدة تحكم المتصفح. يتوفر التشخيص في الحزمتين ولا يغير الصفحة المضيفة؛ يعرض تقرير Markdown ويمكن نسخه.'],
  // DEVELOPMENT_DIAGNOSTICS_END
};

export const translationKeys = Object.freeze(Object.keys(messages));

export function resolveLanguage(value) {
  const language = String(value ?? '').trim().toLowerCase().split(/[-_]/)[0];
  return supportedLanguages.includes(language) ? language : 'en';
}

export function translate(language, key, params = {}) {
  const value = messages[key]?.[supportedLanguages.indexOf(resolveLanguage(language))] ?? key;
  const values = { ...params, detail: params.detail ?? params.message ?? '' };
  return value.replace(/\{(\w+)\}/g, (token, name) => Object.hasOwn(values, name) ? String(values[name]) : token);
}

export function helpMarkdown(language, mode = 'full', brand = 'Vualtoo') {
  mode = mode === 'light' ? 'light' : 'full';
  const t = key => translate(language, key, { brand });
  const section = key => `\n## ${t(key)}\n`;
  const item = (label, text) => `- **${t(label)}** : ${t(text)}\n`;
  let help = `# ${t('help.title')}\n\n${t(`help.intro.${mode}`)}\n\n${t('help.displayOnly')}\n`;
  help += section('help.general') + `- **${t('tool.on')} / ${t('tool.off')}** : ${t('help.toggle')}\n`;
  help += item('help.styleLabel', 'help.style') + item('tool.normal', `help.reset.${mode}`) + item('tool.help', 'help.open') + `- **X** : ${t('help.close')}\n`;
  help += section('help.persistenceTitle') + t('help.persistence') + '\n';
  if (mode === 'light') {
    help += section('help.functions') + item('tool.contrast', 'help.contrast');
  } else help += section('tab.text');
  help += `- **A+** : ${t('help.zoomIn')}\n- **A-** : ${t('help.zoomOut')}\n`;
  if (mode === 'full') help += item('tool.bold', 'help.bold') + item('tool.font', 'help.font');
  help += item('tool.line', 'help.line') + item('tool.uppercase', 'help.uppercase');
  if (mode === 'light') {
    help += item('tool.ruler', 'help.ruler.light') + item('tool.zebra', 'help.zebra') + item('tool.tableFocus', 'help.tableIntro');
    help += section('tool.tableFocus') + [t('help.tableStates'), t('help.tableStart'), t('help.tableArrows'), t('help.tableVisual'), t('help.tableExit')].join('\n\n') + '\n';
  } else {
    help += section('tab.display') + item('tool.contrastLight', 'help.contrastLight') + item('tool.contrastMedium', 'help.contrastMedium') + item('tool.contrastDark', 'help.contrastDark');
  }
  help += section('images.title') + t('help.imagesIntro') + '\n\n' + item('images.normal', 'help.imagesNormal') + item('images.frame', 'help.imagesFrame') + item('images.filter', 'help.imagesFilter') + '\n' + t('help.imagesReset') + '\n';
  if (mode === 'full') {
    help += section('tab.reading') + item('tool.mask', 'help.mask') + item('tool.column', 'help.column') + item('tool.ruler', 'help.ruler') + item('tool.zebra', 'help.zebra') + '\n' + t('help.moveReading') + '\n';
    help += section('tab.navigation') + item('tool.focus', 'help.focus') + item('tool.scroll', 'help.scroll');
    help += section('tab.tools') + item('tool.magnifier', 'help.magnifier');
  }
  help += section('help.mobileTitle') + t('help.mobile.' + mode) + '\n';
  help += section('help.shortcuts');
  if (mode === 'light') help += `- ${t('help.escape')}\n`;
  help += `- **Ctrl + Alt + Shift + B** : ${t('help.reopen')}\n- **Ctrl + Alt + Shift + W** : ${t('help.resetAll')}\n`;
  // DEVELOPMENT_DIAGNOSTICS_BEGIN
  help += section('help.diagnosticTitle') + t('help.diagnostic') + '\n';
  // DEVELOPMENT_DIAGNOSTICS_END
  return help;
}

const toolIds = {
  'vualtoo-normal': 'tool.normal', 'vualtoo-aide': 'tool.help', 'vualtoo-help': 'tool.help', 'vualtoo-help-btn': 'tool.help',
  'vualtoo-bold': 'tool.bold', 'vualtoo-font': 'tool.font', 'vualtoo-line': 'tool.line', 'vualtoo-uppercase': 'tool.uppercase',
  'vualtoo-contrast': 'tool.contrast', 'vualtoo-light': 'tool.contrastLight', 'vualtoo-medium': 'tool.contrastMedium', 'vualtoo-dark': 'tool.contrastDark',
  'vualtoo-ruler-btn': 'tool.ruler', 'vualtoo-zebra-btn': 'tool.zebra', 'vualtoo-maskbtn': 'tool.mask', 'vualtoo-column': 'tool.column',
  'vualtoo-zebra': 'tool.zebra', 'vualtoo-focusbtn': 'tool.focus', 'vualtoo-scrollbar': 'tool.scroll', 'vualtoo-loupe': 'tool.magnifier',
  'vualtoo-help-close': 'tool.helpClose',
  // DEVELOPMENT_DIAGNOSTICS_BEGIN
  'vualtoo-aria-close': 'tool.helpClose', 'vualtoo-aria-copy': 'aria.copy',
  // DEVELOPMENT_DIAGNOSTICS_END
};
const tabKeys = { texte: 'tab.text', affichage: 'tab.display', lecture: 'tab.reading', navigation: 'tab.navigation', outils: 'tab.tools' };

function setAttribute(element, name, value) {
  const shortcut = name === 'title' && element?.getAttribute('data-vualtoo-shortcut-hint');
  if (shortcut && !value.endsWith(` (${shortcut})`)) value += ` (${shortcut})`;
  if (element && element.getAttribute(name) !== value) element.setAttribute(name, value);
}

function setText(element, value) {
  if (element && element.textContent !== value) element.textContent = value;
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

// Matches the reference Markdown subset. Help contains no links or event handlers.
function helpHTML(markdown) {
  let list = false;
  let html = '';
  for (const raw of markdown.split('\n')) {
    const line = raw.trim();
    if (!line.startsWith('- ') && list) { html += '</ul>'; list = false; }
    if (!line) continue;
    const inline = value => escapeHTML(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    if (line.startsWith('## ')) html += `<h3>${inline(line.slice(3))}</h3>`;
    else if (line.startsWith('# ')) html += `<h2>${inline(line.slice(2))}</h2>`;
    else if (line.startsWith('- ')) {
      if (!list) { html += '<ul>'; list = true; }
      html += `<li>${inline(line.slice(2))}</li>`;
    } else html += `<p>${inline(line)}</p>`;
  }
  return html + (list ? '</ul>' : '');
}

// DEVELOPMENT_DIAGNOSTICS_BEGIN
function normalized(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').replace(/\s+/g, ' ').trim();
}
// DEVELOPMENT_DIAGNOSTICS_END

export function createLocalization(doc, getLanguage, options = {}) {
  const win = doc.defaultView;
  let destroyed = false;
  let lastHelp = '';
  // DEVELOPMENT_DIAGNOSTICS_BEGIN
  let diagnosticText = { source: '', translated: '' };
  // DEVELOPMENT_DIAGNOSTICS_END
  const originalText = new WeakMap();
  const style = doc.createElement('style');
  style.id = 'vualtoo-i18n-style';
  style.dataset.vualtooUi = 'localization';
  style.textContent = '#vualtoo-bar[data-vualtoo-mode="light"] #vualtoo-switch.active::before,body:not(.vualtoo-disabled) #vualtoo-bar[data-vualtoo-mode="full"] #vualtoo-switch::before{content:attr(data-vualtoo-on-label)!important}#vualtoo-bar[data-vualtoo-mode="light"] #vualtoo-switch:not(.active)::before,body.vualtoo-disabled #vualtoo-bar[data-vualtoo-mode="full"] #vualtoo-switch::before{content:attr(data-vualtoo-off-label)!important}';
  doc.head.append(style);
  let observer;

  function refresh() {
    if (destroyed) return;
    const language = resolveLanguage(getLanguage());
    const brand = options.brand || 'Vualtoo';
    const t = (key, params = {}) => translate(language, key, { brand, ...params });
    const bar = doc.getElementById('vualtoo-bar');
    const mode = bar?.getAttribute('data-vualtoo-mode') || (doc.getElementById('panel-texte') ? 'full' : 'light');
    setAttribute(bar, 'data-vualtoo-mode', mode);
    const localizedRoots = ['vualtoo-bar', 'vualtoo-help-overlay'];
    // DEVELOPMENT_DIAGNOSTICS_BEGIN
    localizedRoots.push('vualtoo-aria-overlay');
    // DEVELOPMENT_DIAGNOSTICS_END
    for (const id of localizedRoots) {
      const element = doc.getElementById(id);
      setAttribute(element, 'lang', language);
      setAttribute(element, 'dir', language === 'ar' ? 'rtl' : 'ltr');
    }
    setText(doc.getElementById('vualtoo-logo'), brand);
    if (options.version) setText(doc.getElementById('vualtoo-version'), options.version);
    for (const [id, key] of Object.entries(toolIds)) {
      const element = doc.getElementById(id);
      if (!element) continue;
      const label = t(key);
      setText(element, label);
      setAttribute(element, 'title', label);
      setAttribute(element, 'aria-label', label);
    }
    // In Light, vualtoo-ruler identifies the aid itself, not a button.
    if (mode === 'full') {
      const ruler = doc.getElementById('vualtoo-ruler');
      setText(ruler, t('tool.ruler'));
      setAttribute(ruler, 'title', t('tool.ruler'));
      setAttribute(ruler, 'aria-label', t('tool.ruler'));
    }
    const switchElement = doc.getElementById('vualtoo-switch');
    const enabled = mode === 'full' ? !doc.body.classList.contains('vualtoo-disabled') : switchElement?.classList.contains('active');
    setAttribute(switchElement, 'data-vualtoo-on-label', t('tool.on'));
    setAttribute(switchElement, 'data-vualtoo-off-label', t('tool.off'));
    setAttribute(switchElement, 'title', t(enabled ? 'tool.toggleOn' : 'tool.toggleOff'));
    setAttribute(switchElement, 'aria-label', t(enabled ? 'tool.toggleOn' : 'tool.toggleOff'));
    for (const [id, key] of [['vualtoo-a-plus', 'tool.zoomIn'], ['vualtoo-a-moins', 'tool.zoomOut'], ['vualtoo-close', 'tool.close'], ['vualtoo-persist-ico', 'persistence.active']]) {
      const element = doc.getElementById(id);
      setAttribute(element, 'title', t(key));
      setAttribute(element, 'aria-label', t(key));
    }
    const barStyle = doc.getElementById('vualtoo-bar-style');
    const styleKey = ['style.standard', 'style.readable', 'style.white'][Number(barStyle?.getAttribute('data-vualtoo-bar-style'))] || 'style.standard';
    const styleLabel = t('style.title', { style: t(styleKey) });
    setAttribute(barStyle, 'title', styleLabel);
    setAttribute(barStyle, 'aria-label', styleLabel);
    const table = doc.getElementById('vualtoo-table-focus');
    setText(table, t('tool.tableFocus'));
    setAttribute(table, 'title', t(table?.disabled ? 'tool.tableUnavailable' : 'tool.tableFocus'));
    setAttribute(table, 'aria-label', t(table?.disabled ? 'tool.tableUnavailable' : 'tool.tableFocus'));
    const zebra = doc.getElementById('vualtoo-zebra-btn');
    if (table && !table.hidden) setText(zebra, t('tool.zebraShort'));
    if (mode === 'light') {
      const contrast = doc.getElementById('vualtoo-contrast');
      const key = doc.body.classList.contains('vualtoo-contraste-1') ? 'tool.contrastLightActive' : doc.body.classList.contains('vualtoo-contraste-2') ? 'tool.contrastDarkActive' : doc.body.classList.contains('vualtoo-contraste-3') ? 'tool.contrastMediumActive' : 'tool.contrastNormal';
      setAttribute(contrast, 'title', t(key));
      setAttribute(contrast, 'aria-label', t(key));
    }
    for (const tab of doc.querySelectorAll('#vualtoo-bar .vualtoo-tab[data-panel]')) {
      const panelName = tab.getAttribute('data-panel');
      const label = t(tabKeys[panelName]);
      const active = !!doc.getElementById(`panel-${panelName}`)?.querySelector('.vualtoo-tool.active,.vualtoo-img-option.active');
      setText(tab, label);
      setAttribute(tab, 'data-vualtoo-tab-label', label);
      setAttribute(tab, 'title', t(active ? 'tab.active' : 'tab.inactive', { label }));
      setAttribute(tab, 'aria-label', t(active ? 'tab.active' : 'tab.inactive', { label }));
    }
    for (const image of doc.querySelectorAll('#vualtoo-bar .vualtoo-img-option')) {
      const key = ['images.normal', 'images.frame', 'images.filter'][Number(image.id.slice(-1))];
      setAttribute(image, 'title', t(key));
      setAttribute(image, 'aria-label', t(key));
    }
    const markdown = helpMarkdown(language, mode, brand);
    setText(doc.getElementById('vualtoo-help-md'), markdown);
    setAttribute(doc.getElementById('vualtoo-help-box'), 'aria-label', t('tool.helpTitle'));
    const helpContent = doc.getElementById('vualtoo-help-content');
    if (helpContent?.childNodes.length && markdown !== lastHelp) helpContent.innerHTML = helpHTML(markdown);
    lastHelp = markdown;
    // DEVELOPMENT_DIAGNOSTICS_BEGIN
    const ariaBox = doc.getElementById('vualtoo-aria-box');
    setAttribute(ariaBox, 'aria-label', t('aria.title'));
    setText(ariaBox?.querySelector('h2'), t('aria.title'));
    const sourceMap = new Map(translationKeys.filter(key => key.startsWith('aria.')).map(key => [normalized(messages[key][0]), key]));
    sourceMap.set(normalized('Champs Webdev chargés'), 'aria.fields');
    sourceMap.set(normalized('Aucune recommandation ARIA détectée pour les champs Webdev résolus.'), 'aria.noRecommendations');
    sourceMap.set(normalized('Nom du champ'), 'aria.fieldName');
    sourceMap.set('La liste des champs Webdev est vide. Aucun champ non resolu n est liste.', 'aria.noFields');
    sourceMap.set('N', 'aria.number');
    const patterns = ['aria.missingLabel', 'aria.missingDescription', 'aria.invalidRole', 'aria.duplicate', 'aria.uniqueAdvice'].map(key => {
      const names = [];
      const pattern = normalized(messages[key][0]).split(/(\{\w+\})/).map(part => {
        const name = part.match(/^\{(\w+)\}$/)?.[1];
        if (name) { names.push(name); return '(.+?)'; }
        return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }).join('');
      return { key, names, pattern: new RegExp(`^${pattern}$`) };
    });
    function localizeText(source) {
      const stripped = source.trim();
      const colon = stripped.endsWith(':');
      const key = sourceMap.get(normalized(colon ? stripped.slice(0, -1) : stripped));
      if (key) return source.replace(stripped, t(key) + (colon ? ' :' : ''));
      for (const entry of patterns) {
        const match = normalized(stripped).match(entry.pattern);
        if (match) {
          // Source variable values are slices from the original diagnostic. The
          // standard variable diagnostics use unaccented prefixes and suffixes.
          const values = Object.fromEntries(entry.names.map((name, index) => [name, match[index + 1]]));
          if (entry.key === 'aria.missingLabel' || entry.key === 'aria.missingDescription' || entry.key === 'aria.invalidRole') values[entry.names[0]] = stripped.slice(stripped.indexOf(':') + 1).trim();
          if (entry.key === 'aria.uniqueAdvice') values.id = stripped.match(/id="(.*)"/)[1];
          if (entry.key === 'aria.duplicate') {
            const duplicate = stripped.match(/: "(.*)" \((\d+) occurrences.*concerne : (.*)\.$/);
            if (duplicate) [, values.id, values.count, values.element] = duplicate;
          }
          return source.replace(stripped, t(entry.key, values));
        }
      }
      // Sample accessible names are prose; attribute names and values such as
      // role="button" remain unchanged.
      return source.replace(/Libelle utile|Libelle du bouton|Libelle de l action|Libelle du champ/g, value => t({ 'Libelle utile': 'aria.usefulLabel', 'Libelle du bouton': 'aria.buttonLabel', 'Libelle de l action': 'aria.actionLabel', 'Libelle du champ': 'aria.fieldLabel' }[value]));
    }
    if (typeof win.WATOO_ARIA_LAST_TEXT === 'string') {
      if (win.WATOO_ARIA_LAST_TEXT !== diagnosticText.translated) diagnosticText.source = win.WATOO_ARIA_LAST_TEXT;
      const rows = diagnosticText.source.split('\n');
      diagnosticText.translated = rows.map(row => {
        if (row === 'Diagnostic ARIA Watoo') return t('aria.title');
        const separator = row.indexOf(' : ');
        if (separator >= 0 && sourceMap.has(normalized(row.slice(0, separator)))) return localizeText(row.slice(0, separator)) + ' : ' + localizeText(row.slice(separator + 3));
        return localizeText(row);
      }).join('\n');
      win.WATOO_ARIA_LAST_TEXT = diagnosticText.translated;
    }
    for (const root of [doc.getElementById('vualtoo-aria-content'), doc.getElementById('vualtoo-aria-status')]) {
      if (!root) continue;
      const walker = doc.createTreeWalker(root, 4);
      let node;
      while ((node = walker.nextNode())) {
        // Host field identifiers are data, not translatable interface labels.
        if (node.parentElement?.closest('tbody td:nth-child(2)')) continue;
        let record = originalText.get(node);
        if (!record || node.nodeValue !== record.translated) record = { source: node.nodeValue };
        record.translated = localizeText(record.source);
        if (node.nodeValue !== record.translated) node.nodeValue = record.translated;
        originalText.set(node, record);
      }
    }
    // DEVELOPMENT_DIAGNOSTICS_END
    const column = doc.getElementById('vualtoo-column-flow');
    if (column?.children.length === 1) {
      const empty = column.firstElementChild;
      if (/^Aucun contenu lisible d/.test(empty.textContent) || originalText.get(empty)?.source === 'tool.noContent') {
        originalText.set(empty, { source: 'tool.noContent' });
        setText(empty, t('tool.noContent'));
      }
    }
    // Drop only our own pending records; future engine changes are still observed.
    observer?.takeRecords();
  }

  if (win.MutationObserver) {
    observer = new win.MutationObserver(records => {
      if (records.some(record => {
        const element = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        return element === doc.documentElement || element === doc.body || element?.closest('#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-column-reader') || [...record.addedNodes || []].some(node => node.nodeType === 1 && /^vualtoo-(bar|help|aria)/.test(node.id));
      })) refresh();
    });
    observer.observe(doc.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'title', 'aria-label', 'data-vualtoo-bar-style', 'hidden', 'disabled', 'lang'] });
  }
  refresh();
  return {
    refresh,
    destroy() { destroyed = true; observer?.disconnect(); style.remove(); }
  };
}
