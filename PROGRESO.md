# Rediseño premium · Trivia Bíblica 5.0.0

Registro del rediseño visual: qué se hizo, cómo se probó y qué falta.
Propuesta visual aprobada: «Trivia Bíblica: propuesta de rediseño» (lienzo de diseño en Claude).

## Reglas que se respetaron

- No se quitó ninguna función: todos los modos, ajustes y pantallas anteriores siguen.
- No se tocó el banco de preguntas (1927 preguntas).
- No se tocó Firebase, el juego en línea (sigue en la versión de red 3.9.0) ni `firebase-reglas.json`.
- No hay jugadores ni estadísticas inventadas: todo lo que se muestra sale del progreso real de cada uno.
- Todo funciona sin internet, salvo «Con amigos», como antes. Las letras son las mismas de siempre
  (Lora y Poppins, incluidas en la app).

## Parte 1 · Sistema visual

- Cuatro estilos, elegibles en Configuración → Apariencia. Se guardan en el celular.
  - **Combinado** (el que viene por defecto): el cielo azul y dorado de siempre, más pulido.
  - **Celestial cinematográfico**: noche violeta, luz dorada, formas de arco y títulos con serifa.
  - **Gaming épico**: carbón y naranja, esquinas cortadas, letras A-D hexagonales y títulos en mayúscula.
  - **Elegante moderno**: limpio, plano, blanco y azul marino (o pizarra en oscuro).
- Cada estilo tiene versión clara y oscura; el tema puede ser Automático, Claro u Oscuro.
- Cinco colores de acento: Dorado, Zafiro, Esmeralda, Granate y Violeta. Cambian botones principales,
  ruleta grande, barra inferior, selecciones y textos destacados.
- La barra del sistema (arriba en Android) toma el color del estilo elegido.

Archivos: `index.html` (bloque «Rediseño 5.0» al final de los estilos) y `app.js` (`applyTheme`).

## Parte 2 · Navegación

- **Barra inferior** (por defecto): Inicio, Jugar, Mapa, Logros y Más.
- **Menú lateral ☰**: siempre arriba a la izquierda en las pantallas principales. Agrupa Jugar, Aprender y Tú.
- **Accesos rápidos**: botón flotante que abre una hoja con los accesos de cada uno.
- **Ver todo**: botón flotante que abre la pantalla con todos los modos.
- Se elige en Configuración → Navegación. Para no duplicar, solo uno de los tres elementos de abajo
  (barra, botón de accesos o botón «Ver todo») aparece a la vez; el menú ☰ es el mismo en todos.
- El botón «atrás» (Android y navegador) cierra el menú o la hoja antes de cambiar de pantalla.

## Parte 3 · Personalización

En Configuración, ordenado en tarjetas:

| Tarjeta | Opciones |
|---|---|
| Apariencia | Estilo visual, tema (auto/claro/oscuro), color de acento, tamaño del texto |
| Navegación | Tipo de navegación y lista de accesos rápidos (hasta 8: subir, bajar, quitar, agregar) |
| Movimiento y efectos | Animaciones (completas/suaves/ninguna) y efectos visuales (automático/completos/livianos) |
| Juego | Tiempo por pregunta |
| Sonido y vibración | Como antes |

«Efectos visuales» es el antiguo «Modo fluido», con otro nombre: sigue midiendo el celular en automático.
«Ninguna» en animaciones también apaga el confeti; «Suaves» deja las transiciones y lo reduce a la mitad.

## Parte 4 · Pantallas

- **Inicio**: cabecera ilustrada con menú, sonido y botón de estilo; perfil; botón grande «Partida rápida»;
  accesos rápidos; versículo del día; ruleta; enlace a todos los modos.
- **Jugar** (nueva): filtro Todos / Solo / Versículos / Amigos, niveles, tema por bloque y todos los modos
  agrupados. Reemplaza la lista larga de fichas que estaba en el inicio.
- **Configuración**: reordenada en tarjetas (ver Parte 3).
- **Todas las demás** (preguntas, resultados, mapa, escalera, personajes, versículos, niños, duelo, ruleta,
  salas, amigos, logros y medallas) toman el estilo elegido a través del sistema de diseño: botones,
  tarjetas, opciones de respuesta, barras de progreso, hojas y menús cambian juntos.

## Parte 5 · Experiencia de juego

- Botones con relieve en Combinado, Celestial y Épico; planos en Elegante.
- Al acertar, la opción correcta brilla con un anillo verde además del rebote de siempre.
- Menú lateral y hoja de accesos entran deslizándose (se apagan con «Ninguna» o «reducir movimiento»).

## Pruebas

| Qué | Cómo | Resultado |
|---|---|---|
| 13 pantallas × 4 estilos × claro/oscuro × 390 y 320 px | Navegador automático: errores y elementos cortados o fuera de pantalla | Sin problemas |
| Navegación: barra, menú ☰, accesos, ver todo; animaciones en «Ninguna» | Capturas revisadas a mano | Bien |
| Título del inicio en 320 px | Encontrado encimado en Épico; arreglado (se achica y oculta el ícono) | Bien |
| APK en Android 14 emulado | `android/pruebas/probar.js` en GitHub: modos, menú, atrás, los 4 estilos | Ver abajo |
| Juego en línea con reglas seguras | `android/pruebas/enlinea.js` con el simulador de Firebase | Ver abajo |

## Pendiente

- Probar en el Moto G84 real: fluidez de cada estilo, sobre todo Celestial y Épico.
- Si algún estilo se siente lento, «Efectos visuales: Livianos» lo aliviana.
