# Vualtoo

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [العربية](README.ar.md)

Herramientas de lectura y comodidad visual para sitios web, mantenidas por **Heirema**. Las barras JavaScript **Full** y **Light** ofrecen ayudas de lectura, ajustes de visualización y controles de teclado en español, inglés, francés, alemán y árabe.

**[Presentación y demostración](https://vualtoo.com/es/)** · **[Probar Vualtoo](https://vualtoo.com/es/essayer)** · **[Instalación](https://vualtoo.com/es/installer)**

## Descargar la versión 0.4.6

- **[ZIP de producción](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-production.zip)** — JavaScript minificado listo para sitios web.
- **[ZIP de desarrollo](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-development.zip)** — JavaScript legible con las mismas funciones.
- [Fuentes correspondientes](https://github.com/Heirema/Vualtoo/releases/download/v0.4.6/vualtoo-0.4.6-source.zip) · [Versión y sumas de comprobación](https://github.com/Heirema/Vualtoo/releases/tag/v0.4.6).

Descomprime el paquete completo y abre `exemple.html`. No requiere Node.js, frameworks, cuentas ni servicios externos. Cada paquete incluye ambos modos, documentación en cinco idiomas, ejemplos, licencias y fuentes correspondientes. La versión oficial es gratuita.

También puedes usar **Code → Download ZIP**: este repositorio incluye los archivos compilados en `dist/` y un `exemple.html` utilizable directamente.

## Integrar y contribuir

Consulta la [instalación](documentation/es/INSTALLATION.md), la [API](documentation/es/API.md), los [atajos](documentation/es/SHORTCUTS.md) y los [ejemplos](examples/README.md). Las extensiones para navegadores y WordPress están previstas y no se incluyen en esta versión JavaScript. Vualtoo complementa el diseño accesible de un sitio y no certifica el cumplimiento de las WCAG.

Para compilar con Node.js 22 o posterior y npm: `npm ci`, `npm run build`, `npm test`. `npm run package` genera ambos paquetes y el archivo de fuentes. Este repositorio es la referencia oficial para código, contribuciones, incidencias y versiones. Véase [CONTRIBUTING.md](CONTRIBUTING.md).

## Licencia

El código usa la [MPL 2.0](LICENSE) sin modificaciones, con su compatibilidad estándar con licencias secundarias. El ojo de Health Icons conserva CC0-1.0 y el ejemplo opcional de jQuery, MIT. Consulta los [avisos de terceros](THIRD_PARTY_NOTICES.md). La licencia del código no se extiende automáticamente al contenido editorial del sitio, al nombre ni a la identidad de Vualtoo.

Contacto: [contact@vualtoo.com](mailto:contact@vualtoo.com) · [ORCID de Heirema](https://orcid.org/0009-0003-1154-7634)

## Selección Auto: Full o Light

La opción de desarrollador **Auto** está disponible: `mode: "auto"` recupera la evaluación Vualtoo para determinar Full o Light. Consulta detección, caché y métodos en [API.md](documentation/es/API.md).
