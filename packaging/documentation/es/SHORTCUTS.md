# Atajos de Vualtoo {{VERSION}}

Los comandos utilizan **Ctrl + Alt + Mayús + tecla**. Activan los controles del motor Watoo presente, con los mismos estados y límites que los botones. La barra debe estar abierta. Una función no disponible o desactivada no puede activarse mediante su atajo. Los comandos generales On/Off, Restablecer, Ayuda y cierre siguen disponibles cuando las ayudas están desactivadas.

En Full, un comando situado en otra pestaña muestra primero esa pestaña y después activa su botón. No se sustituye ningún movimiento existente de las ayudas.

| Tecla | Comando | Disponibilidad |
|---|---|---|
| O | On / Off | Full y Light |
| Y | Alternar los estilos de la barra | Full y Light, con las ayudas activadas |
| + / - | Aumentar / reducir el texto | Full y Light |
| G | Negrita | Full |
| P | Fuente | Full |
| I | Interlineado | Full y Light |
| U | Mayúsculas | Full y Light |
| M | Máscara de lectura | Full |
| C | Columnas | Full |
| R | Regla de lectura | Full y Light |
| L | Líneas alternas | Full y Light |
| K | Foco de teclado | Full |
| D | Desplazamiento ampliado | Full |
| V | Lupa | Full |
| T | Foco de tabla | Light, solo si el botón nativo está disponible |
| H | Ayuda | Full y Light |
| N | Restablecer | Full y Light |
| X | Cerrar la barra | Full y Light |
| Q | Pestaña Texto | Full |
| A | Pestaña Visualización | Full |
| E | Pestaña Lectura | Full |
| S | Pestaña Navegación | Full |
| J | Pestaña Herramientas | Full |
| 1 | Contraste claro; alternar los contrastes en Light | Full y Light |
| 2 | Contraste intermedio | Full |
| 3 | Contraste oscuro | Full |
| 7 | Imágenes normales | Debe estar activo un contraste |
| 8 | Marco de imagen | Debe estar activo un contraste |
| 9 | Filtro suave | Debe estar activo un contraste |

Los ajustes utilizan **Ctrl + Alt + R** para la regla y **Ctrl + Alt + M** para la máscara, sin Mayús. El atajo solo funciona cuando la ayuda correspondiente está activa; la máscara sigue sin estar disponible en Light. Los controles deslizantes conservan las flechas y los comandos nativos de los campos range. Una ventana emergente de ajustes abierta bloquea los demás comandos de la barra.

Los atajos de rescate **Ctrl + Alt + Mayús + B** y **Ctrl + Alt + Mayús + W** siguen siendo los de los motores nativos. Ningún atajo nuevo utiliza W o Z: el motor también reconoce el código físico KeyW, que produce Z en un teclado AZERTY. Desde la ventana emergente, W la cierra y después ejecuta una sola vez el comando de rescate nativo existente; esto permite que el rescate funcione cuando el cursor estaba en un control deslizante, sin activar las dos antiguas familias de controladores de teclado de Full.

**W y Restablecer reinician las ayudas sin borrar los cuatro ajustes personales de lectura**: grosor y color de la regla, altura y fondo de la ventana de la máscara.

Las letras latinas siguen el valor lógico de la tecla. Con una distribución no latina, el código físico se utiliza como alternativa. Los números también utilizan su código físico cuando Mayús produce un símbolo. AltGr, la composición y la repetición de tecla no activan ningún comando nuevo. Se respetan los campos de entrada y las zonas editables.

El interruptor nativo es accesible con Tab y funciona con Intro o Espacio. Los botones reciben `aria-keyshortcuts` y una indicación añadida a su texto de ayuda traducido.

La ayuda conserva su contenido en una primera pestaña y añade una pestaña **Atajos**, sin añadir un botón a la barra. La lista corresponde a Full o Light, traduce sus etiquetas al francés, inglés, alemán, español y árabe, y se desplaza dentro de una altura limitada. Las combinaciones siguen orientadas de izquierda a derecha en árabe. Las pestañas se recorren con las flechas, Inicio y Fin; Tab permanece dentro de la ayuda y, al cerrarla, se restaura el foco anterior. El control de cierre nativo se conserva. Los motores incluidos no contienen ningún botón para copiar la ayuda.


Las comprobaciones automatizadas no sustituyen las pruebas visuales ni la validación lingüística humana.

[Presentación del kit](README.md) · [Instalación](INSTALLATION.md) · [API](API.md) · [Otros idiomas](../../README.md).

## Licencia y código fuente

El código de Vualtoo {{VERSION}} se distribuye bajo la [Mozilla Public License 2.0](../../LICENSE), sin excepciones personalizadas. Se conserva la compatibilidad con licencias secundarias prevista por la licencia.

El [código fuente editable y las instrucciones de compilación](../../source/README.md) están incluidos en este paquete; un archivo fuente independiente acompaña a ambas distribuciones. Al redistribuir, conserve los avisos y facilite el acceso al código fuente exacto, también para los bundles minificados.

El ojo de Health Icons está bajo CC0-1.0; jQuery conserva su licencia MIT en el ejemplo que lo utiliza. Consulte los [avisos de terceros](../../THIRD_PARTY_NOTICES.md). La MPL no cubre automáticamente el nombre, el logotipo ni el contenido editorial del sitio.
