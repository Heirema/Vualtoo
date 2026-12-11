# Vualtoo {{VERSION}} — {{EDITION_LABEL}}

Este kit permite instalar manualmente la barra de ayudas a la lectura Vualtoo en su sitio. Incluye los modos **Full** y **Light**, los cinco idiomas y los dos diagnósticos.

La edición **development** proporciona un JavaScript con formato legible para su lectura y depuración. La edición **production** proporciona un JavaScript minificado. Su API, sus funciones y sus diagnósticos son idénticos; no hay que indicar ninguna opción `edition`.

La coexistencia es automática al inicializar, con prioridad para el sitio en cada página. No es necesario copiar manualmente ningún marcador de presencia; consulte la [API](API.md). El navegador se simula actualmente en las pruebas: este kit no entrega ni instala ninguna extensión de navegador ni de WordPress.

## Pantallas estrechas y entrada táctil

La adaptación móvil está incluida en los dos archivos de ejecución; no requiere hojas de estilo ni scripts adicionales. Hasta 1199 píxeles CSS de ancho, los controles se distribuyen en varias filas, las zonas táctiles tienen al menos 44 píxeles CSS de alto y la ayuda dispone de una barra de desplazamiento visible. Cuando sea necesario, la barra de herramientas permite el desplazamiento vertical para conservar una zona de lectura.

Si su página utilizaba la prueba móvil separada, retire las referencias a `vualtoo-mobile-test.css` y `vualtoo-mobile-test.js` al actualizar. No cargue esas adaptaciones junto con el nuevo kit.

En Light, toque una celda para mover el resaltado cuando el foco de tabla esté activo. La regla y, en Full, la máscara siguen el desplazamiento de la página, desde el 20 % hasta el 95 % de la zona visible bajo la barra, con un límite para permanecer completamente visibles. La altura de la máscara se adapta temporalmente al espacio disponible sin modificar la preferencia guardada. En Full, arrastrar sobre el texto mueve la lupa activa; desactívela para recuperar el desplazamiento habitual sobre ese texto. Los enlaces y campos siguen siendo utilizables. En pantallas anchas, las ayudas conservan su movimiento habitual.

Incluya la etiqueta de ventana móvil habitual en la cabecera de la página:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Probar el kit

1. Descomprima todo el ZIP en una carpeta.
2. Abra [exemple.html](../../exemple.html?lang=es) en su navegador, sin mover sus archivos.
3. Pulse el botón que representa un ojo para abrir la barra. Los enlaces **Full** y **Light** permiten probar los dos modos.
4. Siga [INSTALLATION.md](INSTALLATION.md) para integrar Vualtoo en su propia página.

El ejemplo funciona directamente mediante acceso a archivos (`file://`) y desde un servidor HTTP, incluso en una subcarpeta. Sus recursos son locales: no se necesita ninguna solicitud a un servicio externo.

## Contenido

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

Solo se necesitan los dos archivos de la carpeta `vualtoo/` para la ejecución. Mantenga el CSS y el JavaScript de la misma versión y edición. El ojo del botón de apertura y los iconos de ajustes están integrados; la barra no requiere ningún archivo de imagen adicional.

`manifest.json` indica la versión del kit y las huellas de los archivos para comprobar su integridad. `sourceCommit` identifica la base Git; `sourceDirty` indica si había cambios sin confirmar durante su preparación.

La instalación no requiere Node.js, npm, jQuery, ningún framework ni CDN. UWT es una herramienta de trabajo del proyecto y no forma parte de esta instalación.

## Más información

- [Instalación y comprobaciones manuales](INSTALLATION.md): rutas, botón de apertura, inicialización, preferencias y solución de problemas.
- [API](API.md): opciones, configuración JSON, métodos y eventos.
- [Atajos](SHORTCUTS.md): comandos de Full y Light y ajustes de lectura.

El ejemplo ofrece los cinco idiomas y activa explícitamente el almacenamiento local. El parámetro `lang` de su URL y, después, el idioma del navegador determinan el idioma inicial; el inglés se utiliza como alternativa. Puede elegir `persistence: false` en su integración. El almacenamiento depende del navegador y del origen de la página; su denegación no impide utilizar la barra.

Los diagnósticos ayudan a examinar la página y la barra. No constituyen una certificación de accesibilidad ni sustituyen las comprobaciones humanas en su sitio.

[Elegir otro idioma](../../README.md).

Las traducciones se ofrecen para su revisión; la validación lingüística sigue correspondiendo a personas.

Tutoriales educativos en inglés: [JavaScript nativo](../../examples/vanilla-js/README.md) y [jQuery](../../examples/jquery/README.md). La [guía de ejemplos](../../examples/README.md) explica el inicio y el pequeño servidor Node.js opcional para los ejercicios AJAX; este servidor no forma parte de la instalación de Vualtoo.

En modo Full, el ratón sostiene la lupa por su esquina inferior derecha, con un pequeño cursor en forma de mango. El marco conserva sus dimensiones y permanece dentro del área visible en los bordes de la pantalla. Los movimientos táctiles y los comandos de teclado conservan su funcionamiento.

## Licencia y código fuente

El código de Vualtoo {{VERSION}} se distribuye bajo la [Mozilla Public License 2.0](../../LICENSE), sin excepciones personalizadas. Se conserva la compatibilidad con licencias secundarias prevista por la licencia.

El [código fuente editable y las instrucciones de compilación](../../source/README.md) están incluidos en este paquete; un archivo fuente independiente acompaña a ambas distribuciones. Al redistribuir, conserve los avisos y facilite el acceso al código fuente exacto, también para los bundles minificados.

El ojo de Health Icons está bajo CC0-1.0; jQuery conserva su licencia MIT en el ejemplo que lo utiliza. Consulte los [avisos de terceros](../../THIRD_PARTY_NOTICES.md). La MPL no cubre automáticamente el nombre, el logotipo ni el contenido editorial del sitio.

## Selección Auto: Full o Light

La opción de desarrollador **Auto** está disponible: `mode: "auto"` recupera la evaluación Vualtoo para determinar Full o Light. Consulta detección, caché y métodos en [API.md](API.md).
