# API de Vualtoo {{VERSION}} — {{EDITION_LABEL}}

## Cargar la extensión

El kit contiene un script clásico en `vualtoo/`: `vualtoo.js` en desarrollo o `vualtoo.min.js` en producción, junto con `vualtoo.css`. Funcionan mediante acceso a archivos y HTTP. Cargue el CSS y el JavaScript de la misma distribución y cree una sola instancia por documento. Las imágenes del botón de apertura y de los ajustes de lectura están integradas en el JavaScript.

```html
<link rel="stylesheet" href="./vualtoo/vualtoo.css">
<script src="./vualtoo/{{SCRIPT_FILE}}"></script>
<div class="vualtoo-open" style="position:fixed;top:1rem;right:1rem"></div>
<script>
(async function () {
  const options = {
    mode: 'full',
    language: 'es',
    persistence: false,
    configuration: '{"schema":"VUALTOO_CONFIGURATION_V1","schemaVersion":1,"zoom":1}'
  };
  window.accessibility = await Vualtoo.createVualtoo({
    ...options,
    onConfigurationChange(json, effectiveOptions) {
      // La página puede guardar, modificar o transmitir estos datos a su código.
      console.log(json, effectiveOptions);
    }
  });
})();
</script>
```

El SVG exacto del ojo está integrado en el JavaScript: no hay que referenciar ningún archivo SVG del botón de apertura. La extensión detecta los contenedores vacíos `.vualtoo-open` (div, span, section o button), inserta el botón y gestiona su clic. No se necesita ningún identificador; se admiten varias ubicaciones y ubicaciones añadidas después de la inicialización. La página conserva el control de su posición.

Los kits de desarrollo y producción incluyen tanto el diagnóstico ARIA como el autodiagnóstico activo. No existe ninguna opción `edition`. La ruta del script determina el paquete; `Vualtoo.edition` es un metadato informativo. El JavaScript de desarrollo tiene formato legible y el de producción está minificado. Se conservan los nombres de las funciones y no se elimina ninguna función de diagnóstico.

## Coexistencia por documento

`Vualtoo.createVualtoo` reserva automáticamente la presencia del sitio antes de modificar el contenido. Cargar solo la biblioteca no reserva nada. No es necesario copiar manualmente ninguna etiqueta ni atributo de presencia; `provider` y `edition` no son opciones aceptadas por `createVualtoo`.

El contrato público utiliza atributos del elemento `html`, compartido entre los mundos JavaScript aislados:

| Atributo | Valor |
|---|---|
| `data-vualtoo-provider` | `site` o `browser` |
| `data-vualtoo-protocol` | `1` |
| `data-vualtoo-version` | Versión semántica del proveedor; independiente de la versión del protocolo |
| `data-vualtoo-status` | `initializing` o `ready` |
| `data-vualtoo-instance` | Token opaco que identifica al propietario |

Cerrar la barra, pasar a Off o cambiar entre Full/Light conserva esta reserva. `destroy()` y un fallo de inicialización la retiran después de limpiar los efectos y recursos. El sitio tiene prioridad en cada página; los demás documentos siguen siendo independientes. La futura integración WordPress utilizará el mismo motor del sitio y este protocolo, con `provider: 'site'`.

`Vualtoo.coexistence` expone `protocol: 1`, `inspect(document)` para consultar la presencia sin modificarla, y `acquire(document, { provider, version, onRelease, timeoutMs })`. `acquire` devuelve una `Promise` de una reserva, o `null` para un proveedor `browser` cuando un sitio está presente o espera su prioridad. Una reserva expone `ready()` para señalar que la inicialización ha terminado y `release()` para liberar su propia reserva después de la limpieza. Un proveedor `browser` debe proporcionar `onRelease` y terminar de retirar sus efectos, incluida toda limpieza asíncrona, antes de liberar la reserva. Una reserva antigua no puede retirar la de otro propietario.

Si un navegador ya posee la página, el sitio escribe en `html` el atributo `data-vualtoo-request`, que contiene el JSON `{"protocol":1,"provider":"site","id":"…"}`. `id` identifica la solicitud. El sitio espera la confirmación de la retirada antes de reservar y aplicar sus efectos; una solicitud pendiente impide que un navegador vuelva a tomar la página. El plazo predeterminado es de `3000` ms y se puede ajustar con `timeoutMs`. Nunca se sobrescriben marcadores incompatibles.

| Código de error | Situación |
|---|---|
| `VUALTOO_ALREADY_INSTALLED` | Ya existe otra instancia del sitio; el mensaje sigue siendo `Vualtoo already exists in this document.` |
| `VUALTOO_COEXISTENCE_TIMEOUT` | No se ha confirmado la retirada solicitada dentro del plazo |
| `VUALTOO_COEXISTENCE_CONFLICT` | El marcador no es válido o utiliza un protocolo desconocido; la inicialización permanece bloqueada |

Los nombres de atributos, claves JSON, valores técnicos y códigos son idénticos en todos los idiomas. La coexistencia con el navegador se prueba mediante una simulación: este kit no entrega ni instala ninguna extensión de navegador ni de WordPress.

## Opciones de entrada y salida

| Opción | Valores y efecto |
|---|---|
| `mode` | `auto`, `light` o `full`. Auto recupera la evaluación de la página; Full sigue siendo el valor inicial si se omite el modo y no hay preferencia aplicable. |
| `language` | `fr`, `en`, `de`, `es`, `ar`; las etiquetas regionales se reducen a su idioma. Se utiliza el inglés como alternativa. |
| `persistence` | Booleano. Primer inicio: `false`. `true` guarda la configuración actual y sus cambios en localStorage. `false` elimina únicamente ese almacenamiento de Vualtoo. Se restaura una preferencia ya activada si la llamada no establece explícitamente esta opción. |
| `configuration` | Cadena JSON que se vuelve a aplicar, con el esquema indicado a continuación. El motor del modo actual normaliza los valores exportados. |
| `onConfigurationChange` | Función `(json, effectiveOptions)`. Recibe los cambios y el estado inicial. Reservada al objeto JavaScript; las funciones no se incluyen en el JSON que se puede copiar. |

`document` permite una conexión explícita con el DOM y no se incluye en el JSON. El botón de apertura se conecta mediante su clase, sin opción DOM `launcher`. El estado abierto o cerrado de la barra no es una preferencia persistente.

El almacenamiento utiliza `vualtoo:configuration:v2`. Se ignoran las antiguas preferencias del prototipo de parámetros. El alcance de localStorage depende del navegador y del origen de la página, especialmente mediante acceso a archivos; si se deniega el almacenamiento, la extensión sigue siendo utilizable y `state.persistenceActive` permanece en falso. En ese caso, la página puede utilizar la función de devolución de llamada para gestionar su propio almacenamiento.

## Métodos de la instancia

| Método | Resultado |
|---|---|
| `getOptions()` | Nuevo objeto serializable en JSON con el modo, el idioma, la persistencia y la configuración JSON. |
| `setOptions(partial)` | Promise; valida y después aplica las opciones proporcionadas. El modo explícito prevalece sobre el de la configuración. |
| `getConfiguration()` | Cadena JSON de configuración. |
| `applyConfiguration(jsonOrObject)` | Promise; valida y después combina los campos proporcionados. Puede cambiar el modo si figura en la configuración. |
| `open()` / `close()` | Abre o cierra la barra. |
| `state` | Estado efectivo del motor, apertura, idioma, metadato del paquete, `persistenceActive` y opciones exportables. |
| `destroy()` | Elimina el motor, los botones insertados y los diagnósticos; restaura los contenedores de los botones de apertura. Quien realiza la integración sigue siendo propietario de sus contenedores y de su ventana. |

Ejemplos:

```js
const current = accessibility.getOptions();
await accessibility.setOptions({ language: 'de', persistence: true });
await accessibility.applyConfiguration({ zoom: 2, contrast: 'medium', imageMode: 1 });
const json = accessibility.getConfiguration();
await accessibility.applyConfiguration(json);
```

Los errores de validación tienen un `code` estable y, si es necesario, `field`. `Vualtoo.formatError(language, error)` genera el mensaje traducido. Una validación rechazada no modifica parcialmente las opciones. Los eventos del documento `vualtoo-change` y `vualtoo-options` proporcionan, respectivamente, el estado efectivo y las opciones en `detail`.

## Configuración JSON

El esquema público es `VUALTOO_CONFIGURATION_V1`, `schemaVersion: 1`. Los nombres de las claves y los valores técnicos no cambian entre idiomas.

| Campos | Valores |
|---|---|
| `mode` | `light` / `full` |
| `enabled` | Booleano On/Off |
| `barStyle` | `0`, `1`, `2` |
| `zoom` | Entero; intervalo efectivo en Light: de −1 a 5, en Full: de −2 a 4 |
| `contrast` | `normal`, `light`, `medium`, `dark` |
| `imageMode` | `0` imágenes normales, `1` marco, `2` filtro suave |
| `line`, `uppercase`, `ruler`, `zebra` | Booleanos comunes a los dos modos |
| `bold`, `font`, `mask`, `column`, `focus`, `scrollbar`, `loupe` | Preferencias de Full; sin efecto en Light, pero conservadas para volver a Full |
| `tab` | `texte`, `affichage`, `lecture`, `navigation`, `outils`; pestaña de Full guardada |
| `rulerThickness`, `rulerColor` | Índices enteros de `0` a `3`, comunes a Full y Light. El segundo grosor conserva la regla nativa de cada modo. |
| `maskHeight`, `maskColor` | Índices enteros de `0` a `3`. Solo tienen efecto en Full; se conservan al pasar a Light. El color afecta a la ventana central, sin modificar la capa exterior. |

Una configuración importada con `column: true` conserva esta elección mientras la barra está cerrada; Columnas se activa al abrirla. `state` muestra el efecto actual, mientras que el JSON conserva la elección pendiente. Las reglas del motor siguen aplicándose: por ejemplo, la lupa no se activa cuando las ayudas están en Off. Restablecer y el atajo de reinicio también borran las preferencias de Full conservadas durante el uso de Light.

Cada ajuste de lectura ofrece cuatro niveles. Los valores iniciales son `rulerThickness: 1`, `rulerColor: 1`, `maskHeight: 1`, `maskColor: 0`. Sigue aceptándose una configuración del lote 1; los ajustes ausentes reciben estos valores iniciales. Se exportan y vuelven a aplicarse en el mismo JSON que las demás preferencias. La persistencia sigue controlada por la opción `persistence`.

El botón de ajustes aparece en el control Regla y, en Full, en Máscara, únicamente cuando la ayuda está activa. La ventana emergente se mantiene dentro de la altura de la barra y deja indisponibles los demás controles de esta. Los dos controles deslizantes aplican inmediatamente la elección. Cerrar o Esc devuelve el foco al botón de ajustes sin desactivar la ayuda. Restablecer conserva estas preferencias personales; sigue estando disponible el desplazamiento de las ayudas mediante las flechas.

La lista de atajos de la barra activa está disponible en la pestaña **Atajos** de la ventana de ayuda. Consulte la [tabla de comandos](SHORTCUTS.md).

## Integración y diagnósticos

Conserve la Promise devuelta por `Vualtoo.createVualtoo` y después su instancia, como en `exemple.html`. Puede elegir su propia variable (`window.vualtoo` en este ejemplo). Una posible ventana de parámetros del sitio utiliza esta misma API; no tiene que mantener un segundo estado de configuración.

Solo en la edición de trabajo UWT, la instancia se llama `window.UWT_VUALTOO`. Su ventana de parámetros contiene campos JSON editables, con aplicación explícita. UWT no es necesario para integrar la extensión en su sitio.

La ventana no contiene botones de diagnóstico ni una zona de resultados. La barra debe estar abierta para ejecutar los siguientes comandos de consola:

```js
VUALTOO_ARIA_Diag();                 // Desarrollo y producción
await VUALTOO_TEST.runActive();      // Desarrollo y producción
await VUALTOO_TEST.audit();          // Auditoría pasiva, ambos paquetes
await VUALTOO_TEST.copyReport();     // Copiar el último informe activo en Markdown
```

El diagnóstico ARIA conserva el analizador nativo de la referencia Watoo, con un inventario HTML en lugar de la lista de campos WebDev. Su ventana de informe permite copiar en Markdown. El autodiagnóstico conserva las siete familias de pruebas activas nativas: ARIA, estilos, Full, Light, imágenes, Foco de tabla y restablecimiento. Restaura el estado inicial y suspende las escrituras de persistencia y las funciones de devolución de llamada de configuración durante su ejecución. Las líneas `MAN` siguen siendo comprobaciones visuales manuales.

El panel de copia del autodiagnóstico se cierra tras confirmar que la copia se ha realizado correctamente, mediante Clipboard API o el mecanismo alternativo. Si falla, permanece disponible para volver a intentarlo; `VUALTOO_TEST.lastReport` conserva el Markdown. No se inicia automáticamente ninguna auditoría al cargar ni al abrir la barra.

La información ARIA se muestra una vez al abrir la barra por primera vez, en ambos paquetes. La información de inicio del autodiagnóstico se muestra una vez al pulsar por primera vez un botón de apertura, también en ambos paquetes. El diagnóstico no constituye una certificación de accesibilidad: sus criterios son los de la referencia. La sección UWT **17 · Sin ARIA** proporciona ejemplos HTML de referencia para observar las recomendaciones sin modificar la página.

[Presentación del kit](README.md) · [Instalación](INSTALLATION.md) · [Atajos](SHORTCUTS.md) · [Otros idiomas](../../README.md).

## Licencia y código fuente

El código de Vualtoo {{VERSION}} se distribuye bajo la [Mozilla Public License 2.0](../../LICENSE), sin excepciones personalizadas. Se conserva la compatibilidad con licencias secundarias prevista por la licencia.

El [código fuente editable y las instrucciones de compilación](../../source/README.md) están incluidos en este paquete; un archivo fuente independiente acompaña a ambas distribuciones. Al redistribuir, conserve los avisos y facilite el acceso al código fuente exacto, también para los bundles minificados.

El ojo de Health Icons está bajo CC0-1.0; jQuery conserva su licencia MIT en el ejemplo que lo utiliza. Consulte los [avisos de terceros](../../THIRD_PARTY_NOTICES.md). La MPL no cubre automáticamente el nombre, el logotipo ni el contenido editorial del sitio.

## Selección Auto: Full o Light

El desarrollador puede solicitar `mode: "auto"`. Se conservan los criterios y pesos de Vualtoo: nodos, tablas y celdas, marcadores estructurales, desbordamientos, estilos en línea, profundidad y tiempo de lectura del DOM. Una puntuación de 70 o más selecciona Light; en otro caso Full. Se examinan como máximo 1.800 elementos y la disposición de los primeros 900. No es una selección por anchura de pantalla ni una certificación de accesibilidad.

Con `persistence: true`, el resultado Auto se guarda por servidor y ruta durante 30 días en `VUALTOO_MODE_PAGE::…`. Con `persistence: false`, no se lee ni escribe esa caché; la evaluación sigue disponible incluso sin almacenamiento.

`getResolvedMode()` devuelve `full` o `light`; `getDetectionDetails()` devuelve contadores, puntuación y rama. Los resultados guardados incluyen `fromStorage`. `getOptions().mode` conserva la política solicitada (`auto`); `state.mode` y el JSON describen la barra resuelta. `forgetPageMode()` borra solo el resultado Auto de esta página; después, `setMode("auto")` vuelve a evaluarla.

```js
const tools = await Vualtoo.createVualtoo({ mode: 'auto', persistence: true });
console.log(tools.getResolvedMode(), tools.getDetectionDetails());
```

La creación inicial en Auto no necesita mover adicionalmente el contenido. Reevaluar una instancia con `setMode("auto")` requiere `Element.moveBefore` para conservar el foco y el estado de documentos incrustados. Sin esta función se rechaza antes de modificar nada con `VUALTOO_AUTO_REEVALUATION_UNSUPPORTED`; los modos explícitos siguen disponibles.
