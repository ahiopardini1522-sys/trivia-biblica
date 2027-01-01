# NTV (Nueva Traducción Viviente) por medio de API.Bible · versión 6.8.0

Contexto: el 22/12/2026 se pidió a Tyndale permiso para usar la NTV. El 29/12/2026 Tyndale contestó que la forma
preferida para dar la NTV en apps es **API.Bible** (de la American Bible Society). El usuario creó su cuenta gratis
(plan Starter, no comercial) y guardó la clave como secreto **`APIBIBLE_KEY`** en GitHub.

- **La clave nunca está en el código ni pasa por JavaScript.** El paso «Armar la APK» la recibe del secreto y la mete en
  `BuildConfig.NTV_KEY`. El lado Android (`MainActivity$Puente.ntvPedir`) hace los pedidos a `rest.api.bible` con la
  clave y le pasa a la página solo la respuesta (`__ntvRes`). Solo acepta rutas `/v1/bibles…`.
- `jsrc/r-ntv.js`: busca la NTV entre las Biblias en español de la clave, pide el pasaje de la cita (hasta 12
  versículos; capítulos enteros no) y lo muestra en la hoja de respuesta y en Batalla con «(NTV)» y el aviso de
  derechos que manda API.Bible. Avisa cada vez que se muestra (FUMS, anónimo).
- **Guardado en el celular:** cada versículo se guarda y se vuelve a pedir a los 14 días; lo que tiene más de 30 días
  se borra (API.Bible pide actualizar al menos cada 30). Así funciona sin conexión.
- **Límites:** el plan gratis tiene 5.000 consultas por mes para todos; cada celular pide como mucho 60 por día y, si
  API.Bible contesta 401/403/429, deja de pedir hasta el día siguiente.
- **Ajustes → «Versión de los versículos»:** NTV o Reina-Valera 1909, con el aviso de derechos de la NTV. Solo aparece
  en la APK con clave. La copia de seguridad guarda la elección (`set.vt`).
- Sin la APK, sin clave, sin internet (y sin nada guardado) o eligiendo la RV 1909: se ve la Reina-Valera 1909 como
  siempre. La versión web no tiene la clave (quedaría a la vista), así que sigue con la RV 1909.
- Completa el versículo, Encuentra el error, compartir como imagen y la «Palabra del día» siguen con la RV 1909.
- La prueba en el Android emulado informa si la clave está y si lee Juan 3:16 en NTV (no hace fallar la compilación).

---

# Respuestas en barras oscuras con borde dorado · versión 6.7.1

Pedido (con captura de la Ruleta de coronas): «No me gustan las tarjetas». Se le mostraron seis estilos en fotos
(como estaban antes, cartas oscuras, barras oscuras nuevas, colores, pergamino en barras y vidrio) y eligió
**barras oscuras nuevas: barras redondeadas con borde dorado que brilla**.

- Las respuestas de todos los juegos son barras redondeadas, una debajo de la otra, azul noche y violeta con
  borde dorado, un brillo dorado alrededor, una línea de luz arriba y la moneda dorada con la letra.
- Verdadero o Falso, Batalla, Carrera y Los 66 libros siguen con dos botones lado a lado, con los mismos
  colores (Batalla con la moneda del color de cada personaje; Carrera y Los 66 libros con una franja azul o
  naranja arriba).
- Acierto en verde, error en rojo, como antes. Memoria y Ordena la historia siguen con sus cartas.
- Se quitó `jsrc/p-cartas.js` (decidía dos columnas para las cartas; con barras ya no hace falta).
- **Cuelgue encontrado en la prueba del Android emulado (WebView Chrome 113):** con el fondo de dos capas
  (un brillo dorado a la izquierda encima del degradé) el WebView se colgaba al abrir la primera partida y el
  emulador dejaba de responder. Se aisló con ramas de prueba (`prueba-*`): con un solo degradé pasa todo. El
  fondo quedó de una sola capa; el brillo dorado alrededor, la línea de luz y la moneda siguen igual.

---

# Cartas en todos los juegos, más contenido y premios · versión 6.7.0

Pedido: «Quiero más» → eligió **cartas lindas en todos**, **más contenido bíblico** y **más premios**.

## 1 · Cartas en todos los juegos (`jsrc/p-cartas.js`, `juegos.css`)
- Las respuestas de todos los juegos son cartas de pergamino con borde dorado y una moneda con la letra
  (el estilo de Ordena y Memoria): Desafío, ¿Quién soy?, Completa, Verdadero o Falso, Batalla, Detective,
  Supervivencia, Tesoro, Viaje, Error, Puertas, Torneo, Torre, Carrera, Los 66 libros y el modo en línea.
- Si todas las respuestas son cortas van en 2 columnas (o 3 si son tres palabras); si alguna es larga, en una
  columna. Lo decide un MutationObserver antes de pintar la pantalla (no hay saltos). Con letra grande o
  pantalla angosta pasa antes a una columna.
- Verdadero o Falso: dos cartas grandes con moneda verde y roja. Batalla: cartas de personaje con el color
  de cada lado. Carrera y Los 66 libros: carta azul y carta naranja.
- Se reparten con una animación corta (sin animación si están apagadas). El modo para chicos no cambia.

## 2 · Más contenido bíblico
- **81 preguntas nuevas** en el banco (el banco pasa de 1.927 a 2.008): Jacob, Abraham, José, Saúl,
  David, Ester, Pedro y Pablo en Hechos. Cada una con su cita; los datos se revisaron uno por uno contra el
  texto de la Reina-Valera 1909 y se descartaron las repetidas. Cuando la cita no tiene el versículo en la
  app, se ve la referencia y el enlace para leerla, sin inventar texto.
- **Compatibilidad en línea:** lo que se juega con una semilla compartida (salas en línea, Carrera en línea,
  ruleta de coronas en línea, torneo en línea, retos por enlace y desafío del día) usa solo las 1.927 preguntas
  de siempre (`QSN`), así un celular con la 6.7.0 y otro con una versión anterior sacan las mismas preguntas.
  Las 81 nuevas se juegan en todo lo demás. (La prueba de CI «4.13 con 4.12.1: mismas preguntas» lo detectó.)
- **Modo historia: segundo camino «Grandes personajes»**, 12 capítulos con 3 etapas cada uno: Abraham; Jacob y
  José; Moisés; Josué y Caleb; Débora, Gedeón y Sansón; Rut y Noemí; Samuel y Saúl; David; Elías y Eliseo;
  Daniel, Ester y Nehemías; Pedro; Pablo. Cada capítulo usa solo preguntas de sus libros y capítulos
  (entre 21 y 99 por capítulo). Pestañas para cambiar de camino. Medallas nuevas «Siguiendo sus pasos» y
  «Nube de testigos». El progreso del primer camino no cambia (los capítulos nuevos usan claves 12-23) y la
  copia de seguridad acepta las claves nuevas.

## 3 · Más premios (`jsrc/q-coleccion.js`)
- **Mi colección**: 20 avatares y 10 marcos de perfil, con rareza (común, raro, épico, de evento).
  3 avatares vienen desde el principio; el resto sale en las ruletas, con logros (nivel 10, piso 5 de la
  Torre, 6 capítulos del Camino, 10 coronas, 25 partidas, un Torneo ganado, racha de 15, 3 capítulos de
  Grandes personajes) o en los eventos.
- El avatar y el marco se ven en el inicio, el perfil, el menú, el ranking semanal y el duelo en este celular.
  **No se tocó Firebase**: en línea los demás siguen viendo la foto o la inicial. Elegir una foto nueva
  vuelve a mostrar la foto.
- Ruletas: «Avatar sorpresa» en la diaria (peso 5) y en la de tesoros (peso 8), «Marco sorpresa» en la
  legendaria (peso 10). Las probabilidades se muestran tal cual. Si ya tienes todos: monedas.
- **Eventos**: Navidad «La estrella de Belén» (15 de diciembre al 6 de enero), Semana Santa y Pascua
  «La tumba vacía» (Domingo de Ramos a una semana después de Pascua; la fecha de Pascua se calcula),
  Pentecostés «Lenguas de fuego» y, el resto del año, un evento por mes. Cada partida terminada da fichas
  (+1, +1 con 2 estrellas, +1 con 3) y hay 4 premios: monedas, giro de tesoros, marco del evento y avatar
  del evento (en los del mes: avatar sorpresa y giro legendario). Tarjeta en el inicio y pantalla propia.
- Vitrina: trofeos nuevos «Grandes personajes» y «Colección». Todo entra en la copia de seguridad (`cos`, `ev`).

Probado: capturas de todos los juegos en 412 px oscuro y 360 px claro con letra grande; colección, evento,
reclamar premios, ruletas, logros, copia de seguridad, fechas de Pascua 2025-2027 y regresiones de juegos.

---

# Arreglo de la tarjeta «Partida a medias» · versión 6.6.1

Pedido (con capturas del Moto G84): «Repará esto, se ve feo».

**Causa:** dos cosas distintas tenían el mismo nombre de estilo. La tarjeta «Partida a medias» (`.jmed`) y la grilla
de medallas de la Vitrina (`.jmed`, de 4 columnas) chocaban: desde la 6.5.0 la tarjeta se armaba como una grilla de
4 columnas y el texto quedaba apretado en una columnita.

Se revisaron todos los nombres repetidos y se separaron los que chocaban:
| Antes | Ahora | Qué arregla |
|---|---|---|
| `.jmed` (grilla de la Vitrina) | `.jvmd` | La tarjeta «Partida a medias» vuelve a ocupar todo el ancho |
| `.jvc` (ícono de la Vitrina) | `.jvtc` | Las cartas del «VS» de Batalla ya no toman el tamaño del trofeo |
| `.jrx` (botón ✕ de la partida a medias) | `.jmedx` | No pisa el estilo de otra tarjeta del inicio |
| `.jwh` (título de la ruleta) | `.jwhd` | Separado del dibujo de la ruleta en la grilla de juegos |

Probado en 412 px oscuro, 412 px claro con letra muy grande y 360 px con letra grande.

---

# Cartas nuevas en Memoria y Ordena la historia · versión 6.6.0

Pedido (por voz, con capturas): que las cartas se vean mucho más lindas y ordenadas; en Ordena, que las opciones
salgan como cartas; y en vez de la cruz, una carta más bonita en cada lugar.

| Juego | Antes | Ahora |
|---|---|---|
| Memoria | Rectángulos azules con una cruz chica | Cartas con forma de naipe: dorso azul y morado con trama dorada, marco doble, estrellitas en las esquinas y un medallón dorado con una Biblia abierta y rayos de luz. El frente es de pergamino con el ícono de su tipo (👤 personaje, 📚 libro, 📍 lugar, 📖 versículo) y borde dorado o azul según su lado; la letra se ajusta al largo del texto. Las parejas encontradas se marcan con verde y ✓ |
| Ordena la historia | Renglones uno debajo del otro | Casilleros y opciones como cartas de pergamino en dos columnas. Cada casillero tiene su número en una medalla dorada; los vacíos muestran el número grande y «Toca una carta de abajo». Al comprobar, cada carta se pinta de verde ✓ o rojo ✗ |

Solo cambió la presentación (`jsrc/e-juegos.js` y `juegos.css`): las reglas, los puntos y las partidas a medias
siguen igual. Probado en 412 px oscuro, 390 px claro y 320 px.

---

# Sin 3D y seis mejoras nuevas · versión 6.5.0

Pedido: «Quiero todo menos lo de la firma (eso lo haremos después) y sacá la función 3D: dejá el juego en 2D».

## Se sacó el 3D
- Borrados `juegos-3d.js`, `vendor/three.module.js` y su licencia, `jsrc/h-3d.js`, los contenedores de `index.html`,
  los estilos 3D, el botón «Vista 3D», la copia en `preparar.py`, el control de la compilación y las pruebas 3D.
- Ruletas, coronas, Memoria, Ordena, Tesoro, Torre y la pregunta extra vuelven a su versión 2D de siempre.
- Se dejaron la aceleración por hardware y la compilación optimizada (también ayudan al 2D).

## Nuevo
| Mejora | Detalle |
|---|---|
| Retomar partidas | Ahora también Ordena, Batalla, Detective y Memoria. Si se cierra la app después de responder (con la explicación a la vista), al volver solo se avanza: ya no cuenta como fallada |
| Vitrina de trofeos | Pantalla con 6 trofeos (torneos, tribus, coronas, Torre, Camino de la Biblia, mejor racha) y todas las medallas, con fecha al tocarlas. Desde el perfil |
| Animación de medallas | Cada medalla nueva aparece con medalla dorada que gira, cinta, rayos y sonido (hasta 3 seguidas) |
| Música de fondo | Generada en la app, distinta en cada escenario (escala, acordes y ritmo propios). Interruptor «Música de fondo» en Configuración; respeta «Sonidos» y se calla en segundo plano |
| Giro diario protegido | La fecha la da Firebase: cambiar la fecha del celular no regala giros. Sin internet avisa y no gasta. El desafío gratis del día también; sin internet se puede usar un giro de desafíos guardado |
| Ranking semanal | XP ganada desde el lunes, publicada junto al estado «en línea» en el lugar propio de cada jugador (pr-<código>). Tabla con los amigos, semanas viejas cuentan 0. Desde el perfil y desde Amigos |
| Modo historia | «Camino de la Biblia»: 12 capítulos del Génesis al Apocalipsis, 3 etapas cada uno (Descubre, Profundiza, Jefe con reloj de 20 s), preguntas solo de los libros del capítulo, estrellas, monedas, giro de tesoros y 3 medallas nuevas |

**Reglas de Firebase: sin cambios.** El giro diario escribe un instante en `rooms/trivia-hora/<tu id>-hora`
(lugar que cada jugador ya puede usar) y lo borra enseguida. El ranking va en `pr-<tu código>`.

## Pruebas
| Qué | Resultado |
|---|---|
| No queda nada del 3D | Bien |
| Retomar Memoria (las parejas siguen funcionando), Detective (no cuenta doble), Batalla y Ordena | Bien |
| Vitrina, detalle de medalla y animación | Bien |
| Música: suena en Galilea, se apaga al salir, no suena con el interruptor apagado | Bien |
| Giro diario: sin internet avisa y no gasta; con fecha del servidor da el premio; el mismo día no da otro | Bien |
| Ranking: orden correcto, semanas viejas en 0, sin amigos ofrece agregarlos | Bien |
| Modo historia: solo preguntas del capítulo, las 3 etapas, se abre el capítulo 2 y se cobra el premio | Bien |
| 320 px y pruebas anteriores | Siguen pasando |
| Ranking entre dos jugadores y hora real de Firebase (simulado) | Ver la compilación |
| APK en Android: sin internet el giro avisa; con internet da el premio | Ver la compilación |

---

# Rediseño de las partidas: fantasía cristiana · versión 6.4.0

Pedido: «REDISEÑO PREMIUM DE TRIVIA BÍBLICA – Fantasía Cristiana», con auditoría primero.

## Auditoría (resumen)
- La app es HTML/CSS/JavaScript dentro de una app Android, no Flutter. El repositorio `-gran-trivia-biblica.`
  (el de Flutter) está vacío, así que el rediseño se hizo sobre este.
- Las partidas de preguntas usan un solo motor (`ask` → `pick` → `showSheet` en `app.js`).
- Las preguntas se agrupan en **6 bloques de la Biblia**. Las categorías del texto («Música, Arte y Cultura
  Cristiana», etc.) no existen en la app: por decisión del dueño se usan los 6 bloques reales.
- Ruleta de coronas, explicación con versículo RV 1909, sonidos y efectos configurables, Firebase y multijugador ya
  funcionaban: se conservaron sin cambios de lógica.

## Qué cambió (solo presentación)
| Parte | Detalle |
|---|---|
| Escenarios | 6 escenarios según el bloque de la pregunta: Pentateuco → Monte Sinaí · Históricos → Reino de Jerusalén · Poéticos → Jardines del Edén · Profetas → Reino de los profetas · Evangelios y Hechos → Mar de Galilea · Cartas y Apocalipsis → Ciudad celestial. Fondo vectorial, luz ambiental que se mueve, partículas y animaciones propias (nubes, árboles, olas, barca) |
| Pantalla de partida | Panel de pregunta morado y azul con borde dorado y adornos, letra más grande, nombre del bloque y del escenario, respuestas grandes con medallas doradas, entrada escalonada, brillo al acertar, sacudida al fallar, reloj dorado |
| Ruleta de coronas | Escenario celestial; el bloque que sale aparece con un destello |
| Corona | Animación especial a pantalla completa (rayos, corona dorada, confeti, sonido y vibración) |
| Tema | Durante la partida se usan los colores del tema oscuro para que todo se lea sobre el escenario; al salir vuelve el tema elegido |
| Rendimiento | Solo dibujos vectoriales y animaciones de transformación/opacidad. Con efectos apagados el fondo queda quieto y sin partículas; en modo liviano hay menos partículas y animaciones |

No se tocaron: preguntas, validación, puntos, comodines, el doble toque (ya estaba bloqueado y se probó),
la explicación bíblica, Firebase ni el juego en línea.

## Archivos
- `jsrc/k-fantasia.js` (nuevo) → `juegos.js`: escenarios y corona.
- `juegos.css`: estilos de la fantasía.
- `app.js`: 7 llamadas para pedir el escenario y la corona, y el tema oscuro durante la partida.
- `jsrc/g-juegos2.js`: las preguntas de los juegos nuevos también usan el escenario del bloque.

## Pruebas
| Qué | Resultado |
|---|---|
| Una pregunta de cada bloque: escenario correcto, etiqueta, tema oscuro | Bien |
| Doble toque en una respuesta: cuenta una sola | Bien |
| Al volver al inicio, vuelve el tema elegido (claro) | Bien |
| Ruleta de coronas y animación de corona (se va sola) | Bien |
| 320 px Épico oscuro, 390 px Combinado claro y Elegante claro: sin desbordes | Bien |
| Pruebas anteriores (juegos nuevos, ruletas, 3D, retomar partidas, motor de siempre) | Siguen pasando |
| APK en Android emulado y juego en línea | Ver la compilación |

---

# Más 3D, partidas a medias, más contenido y Carrera en línea · versión 6.3.0

Pedido: «Sigamos mejorando el juego» → elegido: más juegos en 3D, retomar partidas, más contenido bíblico y
jugar en línea los juegos nuevos.

## Retomar partidas (`jsrc/i-retomar.js`)

- Tesoro, Enigma, Viaje, Encuentra el error, Los 66 libros, Puertas y Torneo guardan su estado en puntos seguros
  (mapa, sala, etapa, versículo, llave del torneo). En el inicio aparece «⏸ Partida a medias» con continuar o descartar.
- Si se cierra la app **en medio de una pregunta**, al volver esa pregunta cuenta como fallada: así no se puede
  esquivar una pregunta difícil cerrando la app.
- Se borra al terminar la partida, al empezar otra o a los 14 días.
- La Carrera no se retoma porque es contra reloj.

## Más contenido (`jsrc/a-datos.js`), todo con cita de la Reina-Valera 1909

| | Antes | Ahora |
|---|---|---|
| Historias para ordenar | 16 | 24 (desierto, Jordán, Samuel, Ester, Nehemías, buen samaritano, hijo pródigo, Pedro en la cárcel) |
| Batallas | 12 | 18 (Ana/Elisabet, Josué/Caleb, Salomón/Roboam, Pablo/Bernabé, Isaac/Ismael, Rebeca/Raquel) |
| Casos de detective | 18 | 26 (Samuel, Bernabé, Josías, Felipe, Betania, Carmelo, la escalera de Jacob, Lázaro) |
| Parejas de memoria | 50 | 69 |

## Más 3D

- **Ordena la historia**: la línea del tiempo se arma con fichas 3D; tocar una ficha la saca; al comprobar se
  pintan de verde o rojo.
- **El tesoro escondido**: mapa de arena en 3D; los pozos se hunden y muestran 🔥 🌡️ ❄️ 💎.
- **Torre del Conocimiento**: torre de 10 pisos en 3D; los conquistados son dorados, el que toca brilla.
- Tocar en 3D hace lo mismo que en 2D. Si el 3D está apagado o no hay WebGL, todo sigue en 2D.

## Carrera contra el tiempo en línea (`jsrc/j-enlinea.js`)

- Nuevo modo de sala «🏃 Carrera» (y botón «Jugar en línea con amigos» en las portadas de Carrera y Torneo;
  el Torneo usa el torneo en línea de 3 rondas que ya existía).
- Todos reciben las mismas preguntas y las mismas dos opciones (salen de la semilla de la partida), ven a los
  demás corriendo en la pista y, al final, la clasificación.
- **No se tocaron las reglas de Firebase**: cada jugador sigue escribiendo solo su propia presencia.
- Se mantiene la compatibilidad con versiones anteriores en los modos de siempre; si alguien con la app vieja
  entra a una sala de Carrera, la sala lo avisa y no deja empezar.

## Pruebas

| Qué | Resultado |
|---|---|
| Retomar los 7 juegos recargando la app; tesoro en el mismo lugar; tribu conservada | Bien |
| Cerrar en medio de una pregunta cuenta como fallada (pala, provisión, llave, versículo, pregunta del torneo) | Bien |
| Descartar y terminar borran la partida a medias | Bien |
| Ordena, Tesoro y Torre en 3D: tocar una ficha, un pozo o un piso funciona | Bien |
| Al salir del 3D no quedan texturas en la memoria de video | Bien |
| Contenido nuevo: formato y citas completas | Bien |
| Carrera en línea con dos jugadores y Firebase simulado | Ver la compilación |
| APK en Android emulado | Ver la compilación |

---

# Vista 3D y blindaje de la APK · versión 6.2.0

Pedido: «actualización 3D, offline y de blindaje release» (núcleo 3D con Three.js local, ruleta, tarjeta y
tablero en 3D, vuelta a 2D, ajustes nativos y compilación optimizada).

## Qué se hizo

| Parte | Archivo | Detalle |
|---|---|---|
| Three.js local | `vendor/three.module.js` (r160) + `vendor/LICENSE-three.txt` (MIT) | Sin internet. `preparar.py` copia `vendor/` a la APK y falla si falta; la compilación vuelve a controlarlo |
| Núcleo 3D | `juegos-3d.js` (módulo) | `TriviaScene3D`: niebla, ACES, luces, pixelRatio ≤ 2, ajuste de tamaño, pérdida de WebGL, `dispose()`; rueda, tarjeta con grosor y vuelta, tablero memoria/línea de tiempo con toque por rayo |
| Uso en la app | `jsrc/h-3d.js` → `juegos.js` | Una sola escena. `abrirRuleta3D`, `mostrarPregunta3D`, `resolverPregunta3D`, `abrirTablero3D`, `window.triviaOnBack` |
| Dónde se ve | — | Las 4 ruletas de premios, la ruleta de coronas (sin conexión), Memoria bíblica y la pregunta extra |
| Vuelta a 2D | — | Sin WebGL, con `trivia_3d_lite = "1"`, en modo liviano (salvo que se elija 3D a mano) o si Android quita la GPU. Botón «Vista 3D» en la pantalla de ruletas |
| Android | `MainActivity.java`, `AndroidManifest.xml` | Aceleración por hardware, capa de hardware, sin contenido mixto, relojes en pausa en segundo plano, recuperación limpia si Android cierra la página, «atrás» cierra primero la ruleta 3D |
| Compilación | `build.gradle`, `proguard-rules.pro` | `minifyEnabled` y `shrinkResources` con reglas que conservan el puente `MainActivity$Puente` |

## Diferencias con el pedido (a propósito)

- **No se usó el `sw.js` propuesto**: con un nombre de caché fijo y «primero el caché», la web no recibiría nunca
  más una actualización. Se mantuvo el service worker con versión y se agregaron `juegos-3d.js` y Three.js.
  En la APK el service worker no se usa (los archivos vienen adentro).
- **No se fijó `versionCode 610`**: el número lo pone la compilación (crece solo). Uno fijo impediría instalar
  las versiones siguientes encima. La versión pasa a 6.2.0 porque el contenido cambió.
- **No hay `AndroidBridge.java` ni `window.Android`**: el puente real es `MainActivity$Puente`, expuesto como
  `window.AndroidTB`. Las reglas de ProGuard usan ese nombre.
- **El WebView no se destruye en `onPause`**: se pausa (si se destruyera, se perdería la partida al cambiar de app).
  Se libera en `onDestroy` y cuando Android cierra la página.
- **«Atrás»**: la app no usa AndroidX Activity, así que se mantiene `onBackPressed`, que ahora consulta
  `triviaOnBack()` antes del «atrás» de siempre.
- En línea, la ruleta de coronas sigue en 2D para que todos los jugadores vean lo mismo al mismo tiempo.

## Pruebas

| Qué | Resultado |
|---|---|
| Chrome con WebGL por software: Three.js r160 carga, `triviaOnBack` existe | Bien |
| Ruleta 3D: no cobra al abrir; al tocar Girar guarda el premio al instante; muestra el premio y se cierra | Bien |
| «Atrás» con la ruleta abierta sin girar: la cierra sin gastar el giro; durante el giro no hace nada | Bien |
| Memoria 3D: tocar una ficha la da vuelta; las parejas se marcan en 3D | Bien |
| Pregunta extra con tarjeta 3D; ruleta de coronas gira sola en 3D y sigue la partida | Bien |
| `trivia_3d_lite = "1"`: todo vuelve a 2D | Bien |
| Al salir, la escena queda en pausa y sin texturas en la memoria de video | Bien |
| Pruebas de la 6.1.0 (juegos nuevos, ruletas, comodines, respaldo) | Siguen pasando |
| APK en Android emulado | Ver la compilación |

---

# Expansión de Trivia Bíblica 2.0 · versión 6.1.0

Pedido: ocho juegos nuevos, renovación de la ruleta, cuatro ruletas de premios, inventario e historial.

## Auditoría (antes de tocar)

- La «Ruleta de coronas» es un juego por turnos (también en línea): la rueda elige un bloque de la Biblia, ya
  decidía el resultado antes de girar y no daba premios. Como el juego en línea depende de ella, **se conservó
  su mecánica** y se rediseñó la rueda (azul noche, aro dorado con luces, centro con corona y cruz).
- No había premios, inventario ni giros: se armaron desde cero en `jsrc/f-ruletas.js`.

## Ruletas de premios

| Ruleta | Se desbloquea | Cómo se gira | Premios |
|---|---|---|---|
| Diaria | Siempre | 1 gratis por día | Monedas, XP, comodines, cofre de madera, giro de tesoros, misterioso |
| De tesoros | Nivel 3 | Giros de tesoros: 1 cada 3 partidas terminadas | Monedas, XP, cofres de plata y oro, pregunta extra, comodines, ×2 monedas, giro legendario, misterioso |
| De desafíos | Nivel 5 | 1 gratis por día + 1 por cada cofre de misiones diarias | Un desafío de un juego; al cumplirlo, monedas y XP |
| Legendaria | Nivel 8 | Giros legendarios: pisos 5 y 10 de la Torre, cada 5 niveles, ruleta de tesoros o 300 monedas | 500 monedas, 1000 XP, cofre legendario, ×3, comodines, insignia legendaria única, 2 giros, misterioso |

Seguridad de los premios:
- El resultado se sortea con `crypto.getRandomValues` al tocar GIRAR, **antes** de la animación.
- Primero se descuenta el giro y se guarda el premio; recién después gira la rueda. Si se cierra la app a mitad
  del giro, el premio ya está en el inventario.
- El giro diario queda atado a la fecha; los cofres se descuentan antes de abrirse; la pregunta extra queda fija
  hasta responderla; las insignias legendarias no se repiten (si ya están las cuatro, se dan 300 monedas, y así
  lo dice la tabla de probabilidades).
- Cada ruleta muestra sus probabilidades. Nada se compra con dinero real.
- Límite conocido: como todo se guarda en el celular, quien cambie la fecha del teléfono puede repetir el giro
  diario. Sin servidor no hay forma segura de evitarlo.

## Inventario

Cofres (madera, plata, oro, legendario), giros de cada tipo, comodines extra (se usan solos en los juegos con
comodines cuando se acaban los de la partida; no en línea ni en retos), preguntas extra, multiplicador de
monedas e insignias. Historial de las últimas 40 recompensas.

## Los ocho juegos nuevos (`jsrc/g-juegos2.js`)

| Juego | Mecánica propia |
|---|---|
| El tesoro escondido | Mapa de 4×4 o 5×5, palas limitadas; cada pozo dice frío o caliente; gemas |
| El enigma de las Escrituras | Nombre escondido letra por letra con teclado; lámparas como vidas; pistas a cambio de lámparas |
| Viaje por la Biblia | Mapa de 12 etapas por los 6 bloques; camino del monte (difícil, avanza 2) o del valle (fácil, avanza 1); provisiones |
| Encuentra el error | Versículo RV 1909 con una palabra cambiada: tocarla y después elegir la correcta |
| Carrera contra el tiempo | 75 s, dos opciones, metas cada 5 aciertos que suman segundos, errores que restan, multiplicador por racha |
| Los 66 libros | 3 rondas: testamento, ordenar libros en el estante y qué libro sigue |
| Las puertas del conocimiento | Puertas de bronce, plata y oro; bolsa que crece con la racha; guardar o arriesgar; llaves |
| Torneo bíblico | Llave de 8 tribus: cuartos, semifinal y final; rivales manejados por la app con su porcentaje a la vista; muerte súbita |

Cada uno tiene portada, instrucciones, 3 dificultades, pausa, puntaje, estrellas, recompensas, resultados,
récord, historial y estadísticas. Las preguntas salen de los bancos que ya tenía la app (con su cita).

## Integración

Nivel, XP, monedas (con multiplicador), misiones diarias de los juegos nuevos, 5 misiones especiales nuevas,
13 medallas nuevas, récords en el perfil, botones de inventario y ruletas en el perfil, tarjeta de ruletas en el
inicio y copia de seguridad (todo lo nuevo se guarda y se valida al recuperar).

## Pruebas

| Qué | Resultado |
|---|---|
| Los 8 juegos de punta a punta en el navegador (390 px Combinado oscuro y 320 px Épico claro) | Llegan al resultado, sin desbordes ni errores |
| Ruleta diaria: guarda el premio antes de girar; no deja girar dos veces | Bien |
| Ruletas de tesoros, desafíos y legendaria | Giran, descuentan y entregan |
| Cofres de los 4 tipos, pregunta extra (no cambia al reabrir, se gasta) | Bien |
| Recargar la app | No se pierde nada |
| Copia de seguridad con inventario; datos falsos o inflados se corrigen | Bien |
| Comodines del inventario en El Desafío del Saber | Se muestran y se gastan |
| APK en Android emulado | Ver la compilación |

---

# Trivia Bíblica 2.0 · versión 6.0.0

Registro del pedido «Trivia Bíblica 2.0»: qué se hizo en cada etapa, cómo se probó y qué falta.
Referencia visual: la lámina de seis pantallas (azul noche y dorado, estilo cinematográfico). Se usó como guía:
cada pantalla está construida con elementos reales y botones que funcionan, no copiada como imagen.

## Etapa 1 · Auditoría y arquitectura

- La app es HTML, CSS y JavaScript sin frameworks dentro de un WebView de Android. `app.js` (motor de preguntas,
  modos, juego en línea, ajustes, respaldo) e `index.html` (estilos).
- El motor de preguntas (`startGame` → `ask` → `pick` → `endGame`) ya tenía reloj, comodines, rachas, puntos por
  velocidad, hoja con el versículo y resultados. Se reutiliza para los juegos de preguntas.
- Encontrado y corregido: al recuperar una copia de seguridad se perdían las preferencias de estilo de la 5.0.
- Decisión: los juegos nuevos van en archivos aparte (`juegos.js`, `juegos.css`) que se cargan antes que
  `app.js`. Todos sus nombres empiezan con `j` o `J`, así no chocan con los de `app.js`.

## Etapas 2 a 9 · Lo que se construyó

| Parte | Qué hay |
|---|---|
| Inicio | Perfil con nivel, experiencia y monedas; portada con la Biblia y luz; misiones diarias; desafío recomendado del día; continuar (Torre o última partida); los 10 juegos en tarjetas ilustradas; más formas de jugar; últimos logros; versículo del día |
| Portada de cada juego | Ilustración y escenario propios, cómo se juega, dificultad (Fácil / Intermedio / Difícil), modo o categoría cuando corresponde, récord, favorito y «Comenzar juego» |
| Resultados | Estrellas, puntaje, correctas, incorrectas, tiempo, mejor racha, XP, monedas, nivel nuevo, récord, medallas y misiones cumplidas; volver a jugar y compartir |
| Progresión | Nivel = puntos de siempre (nivel n necesita 150·(n−1)·n). Monedas por partida y misiones (solo de la app, no se compran). Se gastan en una vida extra en Supervivencia o en «mirar todas» en Memoria |
| Misiones | 3 diarias (las mismas todo el día, cofre de 50 monedas al completarlas) y 8 especiales permanentes |
| Perfil | Foto, nombre, nivel, monedas, insignias, récords por juego, favoritos, historial de las últimas 30 partidas y las estadísticas de siempre |
| Medallas nuevas | Primera victoria, Maestro del Pentateuco, Conocedor de los Evangelios, Superviviente bíblico, Maestro de los 66 libros, Historiador, Sabio en batalla, Investigador, Memoria privilegiada y las de la Torre |
| Respaldo | El código guarda también monedas, torre, récords, historial, favoritos, misiones especiales y el estilo |

## Los diez juegos

| Juego | Cómo funciona | Motor |
|---|---|---|
| El Desafío del Saber | 10 preguntas por dificultad y tema, puntos por velocidad, rachas, comodines | El de siempre |
| ¿Quién soy en la Biblia? | Pistas de a una; menos pistas, más puntos; dificultad elegible | El de siempre |
| Completa el versículo | Clásico (30, 20 o 12 s) o Contrarreloj de 60 s | El de siempre |
| ¿Verdadero o Falso? | 10 afirmaciones de la dificultad elegida, 5 y 5 | El de siempre |
| Ordena la historia | 3 historias; tocar tarjetas para ubicarlas; 16 historias con cita en cada hecho | Nuevo |
| Batalla de personajes | 3 batallas de 4 preguntas «¿de quién se habla?»; 12 parejas de personajes | Nuevo |
| Detective bíblico | 5 casos (personaje, lugar o acontecimiento), pistas de a una; 18 casos | Nuevo |
| Torre del Conocimiento | 10 pisos, jefes en el 5 y el 10, estrellas, recompensas, avance guardado | El de siempre |
| Supervivencia bíblica | Preguntas sin fin, 3 vidas (4 con monedas), tabla de las 10 mejores marcas | El de siempre |
| Memoria bíblica | 6, 8 o 10 parejas; personajes, libros, lugares, versículos o mezcla; sin textos repetidos | Nuevo |

Se conservan la ruleta de coronas, el duelo, el juego en línea, los retos, el modo niños, el mapa, la escalera,
la partida rápida, el contrarreloj, Arma el versículo y el repaso de errores.

## Contenido bíblico

- El banco de 1927 preguntas no se tocó. Ya trae dificultad, categoría, libro, capítulo y versículo; la
  explicación es el versículo de la Reina-Valera 1909 que muestra la hoja de respuesta.
- Contenido nuevo (historias, batallas, casos y parejas de memoria): cada dato lleva su cita y está redactado con
  palabras propias a partir de la Reina-Valera 1909.
- En Memoria, las autorías que no dice el propio libro (Génesis, Lamentaciones, Hechos, Mateo) se muestran como
  «según la tradición».
- **No se usó el texto de la RVR1960**: tiene derechos de autor y la app no puede copiarlo sin permiso.

## Pruebas

| Qué | Resultado |
|---|---|
| Los 10 juegos jugados de punta a punta en el navegador (respuestas buenas y malas, resultados, volver a jugar) | Sin errores |
| Torre: conquistar el piso 1, fallar un jefe | Bien |
| Supervivencia: pierde vidas y termina; tabla de marcas | Bien |
| Contrarreloj de Completa: no pisa el récord del Contrarreloj normal | Bien |
| Copia de seguridad: guardar y recuperar todo lo nuevo; códigos cortados o falsos | Bien |
| Pantallas en Combinado oscuro (390 px) y Épico claro (320 px) | Sin desbordes |
| APK en Android emulado y juego en línea con el simulador de Firebase | Ver la compilación |

## Pendiente

- Probar en el Moto G84 real.
- Firma de la APK con GitHub Secrets: ver la nota en la respuesta de esta etapa.

---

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

## 6.11.0 — Diseño nuevo: más lindo, más ordenado y con aire de juego
Pedido del usuario: «algo bonito agradable y bien acomodado»; lo de antes «se ve antigua» y tenía «poco de juego».
Después de ver la foto y el video del inicio nuevo dijo «Sigue mejorando»: el mismo diseño pasó al resto.
- **Letras nuevas** (OFL, incrustadas en `juegos.css`, recortadas a los caracteres del español): Fredoka en títulos y
  botones, Nunito en el texto. Los versículos siguen en Lora.
- **Inicio nuevo** (`jsrc/u-inicio.js`): saludo según la hora, botón grande «JUGAR» (partida rápida del Desafío del
  Saber), el desafío del día, cuatro accesos redondos (Ruletas, Misiones, Historia, Reunión) con globito, y los juegos
  en fichas con relieve y pestañas Todos / Clásicos / Nuevos. Todo lo del inicio anterior sigue a un toque (mismos
  botones e ids). El inicio anterior quedó como `jHomeV6` (se usa solo si `set.hv==="v6"`).
- **Pantalla Jugar**: las mismas pestañas, filas con relieve y el ícono en una burbuja; «¡Nuevo!» en los que todavía
  no jugaste y 🏆 en el récord.
- **En toda la app**: cada pantalla entra con un movimiento suave, los botones se hunden al tocarlos, el botón de
  comenzar de cada portada late, y el botón elegido de la barra de abajo da un saltito.
- Sin animaciones con «Efectos visuales: Livianos» ni con «reducir movimiento» del celular.
- No cambió nada de datos, preguntas, Firebase ni la firma.

## 6.10.0 — Más preguntas, progreso por libro y cuatro estilos nuevos
### Más preguntas (2191 en total)
- 183 preguntas nuevas al final del banco (las 1927 compartidas en línea no cambian):
  - 170 de «¿En qué libro está este versículo?», con el texto de la RV 1909 de los versículos más conocidos (los del versículo del día). Se saltó el que nombra su propio libro.
  - 13 escritas a mano sobre historias conocidas que no tenían pregunta (se descartaron 105 borradores porque ya existían).
- Todas con su versículo en la RV 1909 y cita válida para la NTV (t22).
### Progreso por libro (Mapa de la Biblia)
- Cada libro muestra una barra con cuánto del libro ya acertaste.
- Resumen por Testamento (Antiguo y Nuevo) en la tarjeta de arriba.
- «Para practicar»: hasta 4 libros, primero los que tienen errores para repasar o poca precisión, después los empezados con menos avance; si faltan, libros sin empezar (cambian cada día).
- Nueva cuenta `D.lb` (aciertos e intentos por libro), en la copia de seguridad y validada.
### Estilos nuevos (Ajustes → Estilo visual)
- Cristal (vidrio y aurora), Pergamino (papel antiguo y oro, claro), Aurora (colores vivos, tarjetas blancas, cada respuesta con su color) y Cielo (claro y celeste).
- Cada uno pone su propio tema claro u oscuro (`STHEME`). El fondo del juego se tiñe con el color del estilo y la tarjeta de la pregunta cambia para que se lea.

## 6.9.2 — Todas las preguntas con su versículo (RV 1909 y NTV)
- Revisión de todas las preguntas: 2008 del banco, 484 de Verdadero o Falso, 68 de «¿Quién soy?» y 106 de Batalla. Ahora todas muestran el texto del versículo en la RV 1909 y tienen una cita válida para la NTV.
- Fuente de la RV 1909: BibleAquifer/ReinaValera1909 (dominio público, CC0), comparada versículo por versículo con los 1389 que ya había: coincidían todos salvo 11 de formato.
- 566 versículos nuevos (528 del banco, 49 de Batalla, 6 de Verdadero o Falso, sin repetir). Se comprobó en cada uno que hable de la respuesta; 86 se revisaron a mano.
- 12 preguntas pasan a un rango para que el versículo muestre la respuesta (p. ej. Lucas 1:39-40, Hechos 21:10-11, Salmos 117:1-2, 2 Reyes 9:5-6).
- Numeración: la RV 1909 numera distinto Jonás 1–2, Números 12–13, 1 Samuel 23–24, 2 Crónicas 33 y Job 39–40. Las citas siguen la numeración de la NTV y el texto de la RV 1909 es el que corresponde (Jonás 2:1, 2:9 y 2:10, Números 13:2 y 13:30, 1 Samuel 24:4 y 24:5, 2 Crónicas 33:12).
- Correcciones: mayúsculas del comienzo de capítulo (Athalía, Coré, Josué, Jehová, «De ocho años»…), palabras partidas («viéndolo», «hacedlo», «díjole», «veréislo»…), y cuatro citas de capítulo que ahora muestran el versículo con la respuesta (Hechos 2:1, Daniel 2:1, Daniel 3:12, Rut 1:2).
- Prueba: todas las preguntas tienen texto y cita de NTV (t22); las preguntas compartidas en línea siguen siendo 1927 con los mismos códigos.

## 6.9.1 — Firma nueva en uso
- El 30/12/2026 se corrió «Crear la firma nueva» con el secreto FIRMA_CLAVE: `firma-nueva.p12` y `firma-linaje.bin` (SHA-256 del certificado nuevo 16f03a8b…fa31; el de siempre es e7f4c22a…a547).
- Desde la 6.9.1 la APK va firmada con las dos y el linaje. La prueba en el emulador instala la 6.9.0 (firma vieja), guarda un dato, instala la 6.9.1 encima y comprueba que el dato sigue.
- La prueba de actualización pasó al final de la prueba del emulador (después de desinstalar, el WebView del emulador a veces no contestaba) y el proceso ya no termina «bien» si el WebView deja de contestar.

## 6.9.0 — Modo reunión, versículo del día y firma segura
### Modo reunión (`jsrc/s-reunion.js`)
- De 2 a 6 equipos con nombre y color; 3, 5, 8 o 10 preguntas por equipo; dificultad; tema (toda la Biblia, AT, NT o un bloque); reloj opcional (20/30/45 s); rebote (si falla, otro equipo puede responder por +5); pantalla «Celular» o «Tele».
- Quien dirige toca la respuesta que dice cada equipo; botón para leer la pregunta en voz alta. Después de cada respuesta, el versículo (NTV si está).
- Marcador siempre a la vista (en filas si son más de 3 equipos), podio con empates, compartir el resultado.
- Se guarda en `D.reu`: si se cierra la app sigue en la misma pregunta (también en medio de un rebote). Tarjeta «Reunión a medias» en el inicio.
- «Tele»: en la APK pone el celular de costado (`AndroidTB.girar`) mientras dure y lo vuelve a poner derecho al salir; de costado todo entra sin bajar y la hoja de la respuesta va a la izquierda.
- Las preguntas no se repiten entre reuniones hasta que se acaban las del tema (`D.reuSeen`). No da monedas ni puntos personales. Medallas «Anfitrión» (1 reunión) y «Guía del grupo» (10).
- Botón «atrás»: pausa (Salir guarda, Terminar ya muestra los ganadores, Seguir).
### Versículo del día (`jsrc/t-versiculo.js`, `app.js`)
- Ahora está arriba en el inicio. 171 versículos conocidos (todos con su texto de la RV 1909 ya verificado), en un orden mezclado fijo: el mismo para todos el mismo día.
- En la APK con NTV se ve en NTV con el aviso de Tyndale (una consulta por día, guardada 14 días). «Escuchar» lee lo que se ve; «Compartir» arma la imagen con la RV 1909.
- «Lo leí»: una vez por día, +5 monedas y racha (`D.vdl`). Medallas «Lector fiel» (7 días) y «La Palabra cada día» (30).
- La copia de seguridad guarda `vdl`, `reuN` y `reuCfg` (validados).
### Firma segura (`.github/workflows/firma.yml`, `apk.yml`)
- La firma de siempre está en el repositorio público. `firma.yml` (se corre UNA vez, a mano) crea `firma-nueva.p12` protegida con el secreto `FIRMA_CLAVE` y `firma-linaje.bin` (la firma vieja autoriza a la nueva).
- Desde ahí `apk.yml` firma con `apksigner` las dos firmas y el linaje (`--rotation-min-sdk-version 28`): Android 9+ usa la nueva y no acepta actualizaciones firmadas solo con la vieja; Android 7 y 8 siguen con la vieja. Si está la firma nueva y falta el secreto, la compilación falla (no se publica una APK que no se instale encima).
- La prueba en el emulador instala la última APK publicada, guarda un dato, instala la nueva encima y comprueba que el dato sigue.
- Importante: si se pierde `FIRMA_CLAVE`, la APK ya no se puede actualizar sin desinstalar. Hay que guardarla en papel.

## 6.8.1 — NTV: diagnóstico y menos llamadas
- La clave de API.Bible funciona (contesta 200), pero la app de API.Bible todavía no tiene la NTV agregada: hoy ve BES, PdDpt, RVR09 y VBL. Hay que agregarla en API.Bible (Dashboard → Plan → Edit Plan). La APK no hace falta rehacerla: la lista de Biblias se consulta en el celular.
- Mientras la NTV no esté, la app vuelve a mirar cada media hora (antes miraba en cada versículo). Se sigue mostrando la Reina-Valera 1909.
- La compilación comprueba desde GitHub qué Biblias en español ve la clave (nunca muestra la clave).
- En el emulador de prueba de GitHub, Java no resuelve rest.api.bible (UnknownHostException); desde el servidor de GitHub sí contesta. Falta confirmarlo en un celular real.

