# Instalar Vualtoo {{VERSION}}

Esta guía acompaña a la edición **{{EDITION_LABEL}}**. El script que debe cargarse es `{{SCRIPT_FILE}}`. Las ediciones development y production tienen la misma API y los mismos diagnósticos; la primera es legible para facilitar la depuración y la segunda está minificada.

## 1. Probar antes de copiar

Descomprima todo el ZIP y abra [exemple.html](../../exemple.html?lang=es) en un navegador. Mantenga la carpeta `vualtoo/` al mismo nivel que esta página. Pulse el ojo para abrir la barra y pruebe los enlaces Full y Light. No se necesita ningún servidor ni herramienta de compilación para esta primera prueba.

El ejemplo utiliza únicamente `./vualtoo/vualtoo.css` y `./vualtoo/{{SCRIPT_FILE}}`. Estas rutas relativas también funcionan mediante HTTP y bajo una ruta como `/essais/vualtoo/exemple.html`.

## 2. Subir los dos archivos a su alojamiento

Copie la carpeta `vualtoo/` entre los recursos de su sitio, por ejemplo, en `assets/`. El resultado será:

```text
votre-site/
  votre-page.html
  assets/
    vualtoo/
      vualtoo.css
      {{SCRIPT_FILE}}
```

El CSS y el JavaScript deben proceder del mismo kit. El JavaScript integra los motores Full y Light, las traducciones, los diagnósticos, el SVG del ojo y los iconos de ajustes. La ejecución no requiere ninguna carpeta de imágenes, UWT, Node.js, npm, jQuery, ningún framework ni CDN.

Puede colocar la carpeta en otro lugar; en ese caso, adapte las dos URL del código que figura a continuación. Se resuelven desde la URL de la página o desde su elemento `<base>`, si lo tiene. Los nombres, incluidas las mayúsculas y minúsculas, deben coincidir con los de los archivos subidos al servidor.

## 3. Cargar el CSS y elegir el botón de apertura

Añada la hoja de estilo al `<head>` de su página. Coloque un contenedor **vacío** con la clase `vualtoo-open` donde desee mostrar el botón. Vualtoo inserta su ojo y gestiona el clic; usted elige su posición en la página mediante su diseño y su CSS.

## 4. Inicializar una sola vez

Cargue el script clásico al final del `<body>`, después del contenido y del botón de apertura, y llame a `Vualtoo.createVualtoo`. No añada `type="module"` ni `async` a este script en este ejemplo. La inicialización devuelve una Promise.

Esta es una página completa que puede utilizarse con la estructura `assets/vualtoo/` anterior:

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mi página con Vualtoo</title>
  <link rel="stylesheet" href="./assets/vualtoo/vualtoo.css">
</head>
<body>
  <main>
    <h1>Mi página</h1>
    <p>El contenido de mi sitio.</p>
    <div class="vualtoo-open"></div>
  </main>

  <script src="./assets/vualtoo/{{SCRIPT_FILE}}"></script>
  <script>
    window.vualtooReady = Vualtoo.createVualtoo({
      mode: 'full',
      language: 'es',
      persistence: true
    });
    window.vualtooReady.then(function (api) {
      window.vualtoo = api;
    }).catch(function (error) {
      console.error('No se puede inicializar Vualtoo:', error);
    });
  </script>
</body>
</html>
```

Cree **una sola instancia por documento**, aunque la página incluya varios botones de apertura. Se aceptan los contenedores vacíos `div`, `span`, `section` y `button`; utilice preferentemente un `div`, como en el ejemplo anterior. También se detectan los botones de apertura añadidos después de la inicialización. No es necesario crear identificadores para ellos. Reserve los identificadores que empiecen por `vualtoo-` para los elementos de la extensión.

En una aplicación que sustituye su contenido sin recargar la página, conserve esta instancia. Si realmente necesita volver a crearla, llame primero a `vualtoo.destroy()`. Los scripts del sitio deben tener en cuenta que Vualtoo agrupa el contenido de la página en un contenedor; compruebe especialmente los estilos o procesos que presuponen hijos directos de `body`.

La inicialización reserva automáticamente la presencia del sitio mediante el protocolo DOM `1`; no copie marcadores ni añada opciones `provider` o `edition`. Cerrar, pasar a Off o cambiar entre Full/Light conserva la reserva; `destroy()` la retira después de la limpieza. La prioridad se aplica por página. Consulte la [API](API.md) para los plazos, los conflictos y el contrato de futuras integraciones.

## Elegir las opciones y las preferencias

| Opción | Opciones disponibles |
|---|---|
| `mode` | `'full'` o `'light'`. Ambos se incluyen en cada kit. |
| `language` | `'fr'`, `'en'`, `'de'`, `'es'`, `'ar'`: francés, inglés, alemán, español y árabe. Las etiquetas regionales se reducen a su idioma; un idioma desconocido utiliza el inglés como alternativa. |
| `persistence` | `true` solicita guardar las preferencias en el `localStorage` del navegador; `false` desactiva y elimina ese almacenamiento de Vualtoo. |
| `configuration` | Una cadena JSON exportada por Vualtoo que se vuelve a aplicar durante la creación. |

El código anterior establece explícitamente `language: 'es'` y `persistence: true`. El ejemplo multilingüe elige el idioma mediante su selector, su parámetro `lang` o el idioma del navegador, con el inglés como alternativa; también activa el almacenamiento local. Sin una preferencia aplicable, la persistencia está desactivada de forma predeterminada. Si se omite la opción, puede restaurarse un almacenamiento ya activado. No se guarda si la barra está abierta o cerrada.

El almacenamiento es específico de cada navegador y del origen del sitio (protocolo, servidor y puerto). El comportamiento con `file://`, en navegación privada o cuando el navegador deniega el almacenamiento puede variar. La barra sigue siendo utilizable; `vualtoo.state.persistenceActive` indica si el almacenamiento está realmente activo. Las preferencias no se comparten automáticamente entre navegadores, dispositivos u orígenes.

Una vez resuelta `window.vualtooReady`, puede utilizar la API en su código o en la consola:

```js
const barre = await window.vualtooReady;
barre.open();
await barre.setOptions({ mode: 'light', language: 'es' });
const options = barre.getOptions();
const preferences = barre.getConfiguration(); // cadena JSON
await barre.applyConfiguration(preferences);
barre.close();
```

Para proporcionar una configuración en la siguiente carga, pase esta cadena a `configuration` durante `createVualtoo`. La opción `onConfigurationChange(json, effectiveOptions)` también permite que su propio código reciba el estado inicial y los cambios, y elija después cómo almacenarlos. Las funciones de devolución de llamada no se incluyen en el JSON exportado.

La configuración tiene un esquema con versión y valores validados. Consulte la [API](API.md) para conocer los campos aceptados, la prioridad de las opciones, los eventos y los errores. No se acepta ningún parámetro `edition`: la edición depende del archivo JavaScript cargado.

## Ejecutar los diagnósticos

Los diagnósticos están disponibles en **ambas ediciones** y no se inician automáticamente. Abra la barra, abra la consola de desarrollo del navegador en esta página y ejecute los comandos por separado:

```js
VUALTOO_ARIA_Diag();
```

La ventana del diagnóstico ARIA permite copiar el informe en Markdown. Ciérrela antes de ejecutar el autodiagnóstico activo:

```js
await VUALTOO_TEST.runActive();
await VUALTOO_TEST.copyReport();
```

El autodiagnóstico manipula temporalmente los controles y después restaura el estado inicial. Espere a que termine sin utilizar la barra. Su panel también permite copiar el informe. Si se deniega la copia automática, `VUALTOO_TEST.lastReport` contiene el Markdown para recuperarlo manualmente. Las líneas `MAN` requieren una comprobación humana. Los resultados describen las comprobaciones de estas herramientas y no constituyen una certificación de accesibilidad de su sitio.

## Comprobar su integración

Realice estas comprobaciones en una página representativa de su sitio y, después, en los tipos de páginas cuyo diseño sea diferente:

1. Cargue la página desde el alojamiento previsto. Compruebe que el CSS y el JavaScript responden sin errores 404 y que no aparece ningún error de inicialización en la consola.
2. Acceda al botón de apertura con Tab, actívelo con Intro o Espacio y cierre la barra. Compruebe que no quede oculto ningún contenido ni botón importante.
3. Pruebe Full y después Light, especialmente mediante `setOptions({ mode: 'light' })` y `setOptions({ mode: 'full' })` en la misma instancia. Compruebe el desplazamiento, las cabeceras fijas y las pantallas pequeñas.
4. Pruebe el zoom de texto, los contrastes y las imágenes con los textos, tablas, imágenes y formularios reales del sitio. Pulse Restablecer y compruebe el estado resultante.
5. Active la regla y sus ajustes; en Full, haga lo mismo con la máscara. Desplace las ayudas y compruebe que su posición y sus colores permiten leer el contenido.
6. Abra Ayuda y después Atajos. Recorra los controles con el teclado, pruebe los atajos útiles y compruebe los posibles conflictos con los del sitio. La lista completa figura en [SHORTCUTS.md](SHORTCUTS.md).
7. Elija una preferencia con `persistence: true`, recargue la página y compruebe su restauración. Compruebe también el uso con `persistence: false` y, si es necesario, con el almacenamiento denegado.
8. Exporte y vuelva a aplicar una configuración JSON. Compruebe los idiomas que utilizará su sitio, incluido el sentido de lectura y las etiquetas árabes si ofrece ese idioma.
9. Ejecute por separado el diagnóstico ARIA y el autodiagnóstico activo, copie sus informes y realice las comprobaciones `MAN` pertinentes. Complete estos resultados con sus pruebas visuales, de teclado y con las tecnologías de asistencia que utilizan sus visitantes.

## Solución de problemas y alcance

| Síntoma | Comprobación |
|---|---|
| El ojo no aparece | Compruebe las URL, la respuesta de los dos archivos, las mayúsculas y minúsculas y los errores de consola. El contenedor `.vualtoo-open` debe estar vacío; el CSS del sitio no debe ocultarlo. |
| `Vualtoo is not defined` | El JavaScript no está cargado o la inicialización se ejecuta antes que él. Coloque los dos scripts en el orden mostrado y compruebe los bloqueos de la CSP. |
| `Vualtoo already exists in this document.` | Se llama a la creación varias veces. Mantenga una sola inicialización, incluso si su tema o gestor de etiquetas ya inserta el script. |
| La barra se muestra incorrectamente o el contenido se desplaza | Compruebe que se carga el CSS del mismo kit, los estilos globales del sitio, los selectores dirigidos a `body > …`, los elementos fijos y los bloqueos de estilos de la CSP. |
| Las preferencias no se restauran | Compruebe `persistence`, `state.persistenceActive`, el navegador y el origen. Un archivo local y el sitio HTTP no comparten necesariamente su almacenamiento. |
| La copia del informe falla | El navegador puede restringir el portapapeles, especialmente mediante acceso a archivos o fuera de un contexto seguro. Vuelva a intentarlo desde el panel o recupere el Markdown en `VUALTOO_TEST.lastReport` para el autodiagnóstico. |

### Política de seguridad de contenido (CSP)

Un sitio que aplique una CSP debe permitir la carga de estos archivos desde su ubicación. La inicialización y el estilo de presentación de `exemple.html` están integrados en la página: puede trasladarlos a sus propios archivos para respetar sus reglas habituales.

Esto no basta para que el motor sea compatible con una CSP estricta: Vualtoo también inserta elementos `<style>`, aplica estilos directamente a los elementos y conserva controladores de eventos HTML en línea en algunos controles de los motores, especialmente Light. Por tanto, las reglas que prohíban estos estilos o controladores pueden bloquear parte de la barra aunque su archivo JavaScript esté autorizado. Esta versión no ofrece un mecanismo general de nonce para todas estas inserciones.

Examine las infracciones que señala el navegador con la persona responsable de la seguridad del sitio. Un nonce en su script de inicialización no cubre automáticamente los elementos ni los controladores creados posteriormente. No desactive globalmente su CSP para instalar la barra; si sus restricciones impiden el funcionamiento necesario, debe estudiarse una adaptación del motor antes de la integración.

### Documentos integrados y componentes aislados

Una instancia actúa sobre el documento en el que se crea. No modifica automáticamente el contenido de una `iframe`, ya sea del mismo origen o de otro. Una página incrustada que usted controle requiere su propia integración y comprobación; las restricciones de seguridad de los navegadores siguen aplicándose.

Las búsquedas en el DOM y los estilos de la barra no atraviesan automáticamente las raíces Shadow DOM. Los componentes que las utilizan, los contenidos de terceros y las aplicaciones con diseños particulares deben evaluarse por separado. La presencia de Vualtoo no corrige por sí sola los defectos de estructura o navegación del sitio.

[Presentación del kit](README.md) · [API](API.md) · [Atajos](SHORTCUTS.md) · [Otros idiomas](../../README.md).

## Licencia y código fuente

El código de Vualtoo {{VERSION}} se distribuye bajo la [Mozilla Public License 2.0](../../LICENSE), sin excepciones personalizadas. Se conserva la compatibilidad con licencias secundarias prevista por la licencia.

El [código fuente editable y las instrucciones de compilación](../../source/README.md) están incluidos en este paquete; un archivo fuente independiente acompaña a ambas distribuciones. Al redistribuir, conserve los avisos y facilite el acceso al código fuente exacto, también para los bundles minificados.

El ojo de Health Icons está bajo CC0-1.0; jQuery conserva su licencia MIT en el ejemplo que lo utiliza. Consulte los [avisos de terceros](../../THIRD_PARTY_NOTICES.md). La MPL no cubre automáticamente el nombre, el logotipo ni el contenido editorial del sitio.

## Selección Auto: Full o Light

La opción de desarrollador **Auto** está disponible: `mode: "auto"` recupera la evaluación Vualtoo para determinar Full o Light. Consulta detección, caché y métodos en [API.md](API.md).
