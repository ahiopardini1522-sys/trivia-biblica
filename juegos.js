/* ============================================================
   TRIVIA BÍBLICA 2.0 · juegos nuevos, progresión y pantallas
   Se carga ANTES que app.js: acá hay solo datos y funciones. Todo lo que usa de app.js (D, QS, view, ico…)
   se lee recién cuando la función se llama. Todos los nombres de primer nivel empiezan con J o j para no chocar.
   ============================================================ */
"use strict";

/* ---------- contenido de los juegos nuevos ----------
   Cada dato lleva su cita. Los textos están redactados con palabras propias a partir de la Reina-Valera 1909
   (la versión que trae la app); no se copia la RVR1960, que tiene derechos de autor. */

/* ORDENA LA HISTORIA: título | cita general | acontecimientos en orden (texto @ cita) */
const J_ORD=`La creación|Génesis 1|Dios hace la luz@Génesis 1:3|Dios separa las aguas con la expansión de los cielos@Génesis 1:7|Aparece lo seco y brota la hierba@Génesis 1:11|Dios pone el sol, la luna y las estrellas@Génesis 1:16|Dios crea los peces y las aves@Génesis 1:21|Dios crea los animales de la tierra y al hombre@Génesis 1:27
El diluvio|Génesis 6-9|Dios le manda a Noé hacer un arca@Génesis 6:14|Noé entra al arca con su familia y los animales@Génesis 7:7|Llueve cuarenta días y cuarenta noches@Génesis 7:12|El arca reposa sobre los montes de Ararat@Génesis 8:4|La paloma vuelve con una hoja de olivo@Génesis 8:11|Dios pone el arco en las nubes como señal del pacto@Génesis 9:13
La historia de José|Génesis 37-45|José cuenta sus sueños a sus hermanos@Génesis 37:5|Sus hermanos lo venden a unos ismaelitas@Génesis 37:28|José sirve en la casa de Potifar@Génesis 39:1|En la cárcel interpreta los sueños del copero y del panadero@Génesis 40:8|Interpreta los sueños de Faraón@Génesis 41:25|Faraón lo pone sobre toda la tierra de Egipto@Génesis 41:41|José se da a conocer a sus hermanos@Génesis 45:3
La salida de Egipto|Éxodo 3-20|Dios llama a Moisés desde la zarza que ardía@Éxodo 3:2|Moisés le pide a Faraón que deje ir al pueblo@Éxodo 5:1|Las plagas caen sobre Egipto@Éxodo 7:20|Israel celebra la primera Pascua@Éxodo 12:21|El pueblo cruza el mar por lo seco@Éxodo 14:22|Dios da los Diez Mandamientos en el Sinaí@Éxodo 20:1
La caída de Jericó|Josué 2-6|Josué envía dos espías y Rahab los esconde@Josué 2:4|El pueblo cruza el Jordán en seco@Josué 3:17|Rodean la ciudad una vez por día durante seis días@Josué 6:14|El séptimo día dan siete vueltas@Josué 6:15|Tocan las bocinas, gritan y el muro cae@Josué 6:20
La vida de David|1 Samuel 16 - 2 Samuel 5|Samuel unge a David entre sus hermanos@1 Samuel 16:13|David toca el arpa para Saúl@1 Samuel 16:23|David vence a Goliat con una honda@1 Samuel 17:50|Jonatán hace un pacto de amistad con David@1 Samuel 18:3|David es ungido rey de Judá en Hebrón@2 Samuel 2:4|David es ungido rey sobre todo Israel@2 Samuel 5:3
Elías en el Carmelo|1 Reyes 18|Elías reúne al pueblo y a los profetas de Baal en el Carmelo@1 Reyes 18:20|Los profetas de Baal claman todo el día sin respuesta@1 Reyes 18:26|Elías manda echar agua sobre el holocausto@1 Reyes 18:34|Cae fuego de Jehová y consume el holocausto@1 Reyes 18:38|Viene una gran lluvia@1 Reyes 18:45
Jonás|Jonás 1-3|Dios manda a Jonás a Nínive@Jonás 1:2|Jonás huye en un barco hacia Tarsis@Jonás 1:3|Los marineros lo echan al mar en la tempestad@Jonás 1:15|Un gran pez se traga a Jonás@Jonás 1:17|Jonás predica en Nínive@Jonás 3:4|Los ninivitas creen a Dios y ayunan@Jonás 3:5
Daniel y los leones|Daniel 6|El rey firma un decreto contra quien ore a otro que no sea él@Daniel 6:9|Daniel sigue orando tres veces al día@Daniel 6:10|Echan a Daniel en el foso de los leones@Daniel 6:16|Dios envía su ángel y cierra la boca de los leones@Daniel 6:22|Darío manda que todos teman al Dios de Daniel@Daniel 6:26
El nacimiento de Jesús|Lucas 1-2; Mateo 2|El ángel Gabriel le anuncia a María que tendrá un hijo@Lucas 1:31|José y María suben a Belén por el empadronamiento@Lucas 2:4|Jesús nace y es acostado en un pesebre@Lucas 2:7|Un ángel anuncia el nacimiento a los pastores@Lucas 2:10|Los magos adoran al niño y le dan presentes@Mateo 2:11|José huye con el niño y su madre a Egipto@Mateo 2:14
Muerte y resurrección de Jesús|Mateo 21-28; Hechos 1|Jesús entra en Jerusalén entre hosannas@Mateo 21:9|Jesús celebra la cena con sus discípulos@Mateo 26:26|Jesús ora en Getsemaní@Mateo 26:39|Judas lo entrega y lo prenden@Mateo 26:50|Jesús es crucificado@Mateo 27:35|Las mujeres hallan el sepulcro vacío@Mateo 28:6|Jesús es alzado al cielo ante sus discípulos@Hechos 1:9
El apóstol Pablo|Hechos 8-28|Saulo persigue a la iglesia@Hechos 8:3|Una luz del cielo lo rodea camino a Damasco@Hechos 9:3|Ananías le pone las manos y recobra la vista@Hechos 9:18|Pablo y Bernabé son enviados por el Espíritu Santo@Hechos 13:4|En la cárcel de Filipos, un terremoto abre las puertas@Hechos 16:26|Naufragan y llegan a la isla de Melita@Hechos 28:1|Pablo vive dos años en Roma en una casa alquilada@Hechos 28:30
El niño Moisés|Éxodo 1-2|Faraón manda echar al río a los niños varones@Éxodo 1:22|Su madre lo pone en una arquilla de juncos@Éxodo 2:3|La hija de Faraón lo halla en el río@Éxodo 2:6|Moisés huye a la tierra de Madián@Éxodo 2:15|Moisés se casa con Séfora@Éxodo 2:21
Gedeón|Jueces 6-7|El ángel de Jehová llama a Gedeón@Jueces 6:12|Gedeón pide la señal del vellón@Jueces 6:37|Dios deja solo trescientos hombres@Jueces 7:7|Tocan las trompetas y quiebran los cántaros@Jueces 7:20|Los madianitas huyen@Jueces 7:21
Rut|Rut 1-4|Noemí queda viuda y sin sus hijos@Rut 1:5|Rut decide quedarse con Noemí@Rut 1:16|Rut espiga en el campo de Booz@Rut 2:3|Booz redime la heredad y toma por mujer a Rut@Rut 4:10|Nace Obed, abuelo de David@Rut 4:17
Abraham|Génesis 12-22|Dios llama a Abram a salir de su tierra@Génesis 12:1|Abram y Lot se separan@Génesis 13:11|Dios le cambia el nombre a Abraham@Génesis 17:5|Nace Isaac@Génesis 21:2|Dios prueba a Abraham en el monte Moriah@Génesis 22:2`;

/* BATALLA DE PERSONAJES: no es una pelea: es saber a cuál de los dos se refiere cada dato.
   persona A | persona B | colores | preguntas: texto @ respuesta (A o B) @ cita */
const J_BAT=`David|Goliat|#2f6fe0|#8a4b2a|¿Quién era de Gat?@B@1 Samuel 17:4|¿Quién apacentaba las ovejas de su padre?@A@1 Samuel 17:15|¿Quién medía seis codos y un palmo?@B@1 Samuel 17:4|¿Quién era hijo de Isaí?@A@1 Samuel 17:12|¿Quién llevaba un casco de bronce y una cota de malla?@B@1 Samuel 17:5|¿Quién tomó cinco piedras lisas del arroyo?@A@1 Samuel 17:40
Moisés|Faraón|#1f8a5a|#b0782a|¿Quién fue hallado en una arquilla de juncos?@A@Éxodo 2:5|¿Quién preguntó: «¿Quién es Jehová, para que yo oiga su voz?»@B@Éxodo 5:2|¿Quién vio la zarza que ardía y no se consumía?@A@Éxodo 3:2|¿Quién endureció su corazón y no dejó ir al pueblo?@B@Éxodo 8:15|¿Quién extendió su mano sobre el mar para dividirlo?@A@Éxodo 14:21|¿Quién salió con sus carros detrás de los israelitas?@B@Éxodo 14:6
Pedro|Pablo|#2f6fe0|#8b47d9|¿Quién era pescador y hermano de Andrés?@A@Mateo 4:18|¿Quién era de Tarso?@B@Hechos 9:11|¿Quién negó a Jesús tres veces?@A@Mateo 26:75|¿Quién antes se llamaba Saulo?@B@Hechos 13:9|¿Quién caminó sobre el agua hacia Jesús?@A@Mateo 14:29|¿Quién naufragó y llegó a la isla de Melita?@B@Hechos 28:1
Elías|Eliseo|#d4531a|#127850|¿Quién fue alimentado por cuervos junto al arroyo de Querit?@A@1 Reyes 17:6|¿Quién araba con doce yuntas cuando fue llamado?@B@1 Reyes 19:19|¿Quién subió al cielo en un torbellino?@A@2 Reyes 2:11|¿Quién pidió una doble porción del espíritu del otro?@B@2 Reyes 2:9|¿Quién mandó a Naamán a lavarse siete veces en el Jordán?@B@2 Reyes 5:10|¿Quién desafió a los profetas de Baal en el Carmelo?@A@1 Reyes 18:19
Abraham|Lot|#b7791f|#5a6890|¿Quién era hijo del hermano del otro?@B@Génesis 12:5|¿Quién escogió la llanura del Jordán?@B@Génesis 13:11|¿A quién llamó Dios a salir de su tierra y de su parentela?@A@Génesis 12:1|¿Quién estaba sentado a la puerta de Sodoma cuando llegaron los ángeles?@B@Génesis 19:1|¿A quién le cambió Dios el nombre?@A@Génesis 17:5|¿La mujer de quién se volvió estatua de sal?@B@Génesis 19:26
Jacob|Esaú|#2f6fe0|#bf521a|¿Quién salió primero y era rubio y velludo?@B@Génesis 25:25|¿Quién era diestro en la caza?@B@Génesis 25:27|¿Quién vendió su primogenitura por un guiso?@B@Génesis 25:33|¿Quién soñó con una escala que llegaba al cielo?@A@Génesis 28:12|¿Quién sirvió siete años por Raquel?@A@Génesis 29:20|¿A quién le dijeron que su nombre sería Israel?@A@Génesis 32:28
Sansón|Gedeón|#c2308f|#127850|¿Quién despedazó un león con sus manos?@A@Jueces 14:6|¿Quién pidió la señal del vellón de lana?@B@Jueces 6:37|¿Quién venció con trescientos hombres?@B@Jueces 7:7|¿Quién mató a mil hombres con una quijada de asno?@A@Jueces 15:15|¿Quién era nazareo desde el vientre de su madre?@A@Jueces 13:5|¿Quién sacudía el trigo en el lagar cuando lo llamó el ángel?@B@Jueces 6:11
Rut|Ester|#b7791f|#8b47d9|¿Quién era moabita?@A@Rut 1:4|¿Quién fue criada por su primo Mardoqueo?@B@Ester 2:7|¿Quién espigaba en el campo de Booz?@A@Rut 2:3|¿Quién fue hecha reina en lugar de Vasti?@B@Ester 2:17|¿Quién dijo: «Tu pueblo será mi pueblo, y tu Dios mi Dios»?@A@Rut 1:16|¿Quién dijo: «Y si perezco, que perezca»?@B@Ester 4:16
Daniel|José|#d93a40|#e49b12|¿A quién echaron en el foso de los leones?@A@Daniel 6:16|¿A quién vendieron sus hermanos?@B@Génesis 37:28|¿Quién interpretó los sueños de Faraón?@B@Génesis 41:25|¿Quién oraba tres veces al día con las ventanas abiertas hacia Jerusalén?@A@Daniel 6:10|¿A quién pusieron sobre toda la tierra de Egipto?@B@Génesis 41:41|¿Quién no quiso contaminarse con la comida del rey?@A@Daniel 1:8
Saúl|David|#5a6890|#2f6fe0|¿Quién era más alto que todo el pueblo de los hombros arriba?@A@1 Samuel 9:2|¿Quién era de la tribu de Benjamín?@A@1 Samuel 9:21|¿Quién era el menor de los hijos de su padre?@B@1 Samuel 16:11|¿Quién cortó la orilla del manto del otro en una cueva?@B@1 Samuel 24:4|¿A quién ungió Samuel primero como rey de Israel?@A@1 Samuel 10:1|¿Quién tocaba el arpa para calmar al otro?@B@1 Samuel 16:23
María|Marta|#2f6fe0|#bf521a|¿Quién se sentó a los pies de Jesús a oír su palabra?@A@Lucas 10:39|¿Quién se preocupaba con muchos quehaceres?@B@Lucas 10:40|¿Quién salió a encontrar a Jesús cuando llegó a Betania?@B@Juan 11:20|¿Quién ungió los pies de Jesús con nardo?@A@Juan 12:3|¿Quién servía en la cena que le hicieron a Jesús?@B@Juan 12:2
Juan el Bautista|Jesús|#127850|#b7791f|¿Quién comía langostas y miel silvestre?@A@Mateo 3:4|¿Quién fue bautizado en el Jordán por el otro?@B@Mateo 3:13|¿Quién dijo: «Arrepentíos, que el reino de los cielos se ha acercado»?@A@Mateo 3:2|¿Quién convirtió el agua en vino en Caná?@B@Juan 2:9|¿Quién vestía de pelos de camellos?@A@Mateo 3:4`;

/* DETECTIVE BÍBLICO: tipo | respuesta | 3 opciones falsas | caso (presentación) | 5 pistas, de la más difícil a la más fácil (texto @ cita) */
const J_DET=`Lugar|Belén|Nazaret;Jerusalén;Hebrón|Una pequeña ciudad de Judá aparece en historias muy distintas, separadas por siglos. ¿Cuál es?|Raquel fue sepultada en el camino hacia aquí@Génesis 35:19|Booz tenía sus campos cerca de esta ciudad@Rut 2:4|Un profeta anunció que de aquí saldría el que señorearía en Israel@Miqueas 5:2|Es la ciudad de David@Lucas 2:4|Aquí nació Jesús@Mateo 2:1
Lugar|Jericó|Hai;Gilgal;Jope|Unos espías, una mujer valiente y, siglos después, un hombre pequeño trepado a un árbol. ¿Dónde pasó?|La llamaban «la ciudad de las palmas»@Deuteronomio 34:3|Rahab escondió a los espías en esta ciudad@Josué 2:1|Zaqueo subió a un sicómoro al pasar Jesús por aquí@Lucas 19:4|Bartimeo, el ciego, pedía junto al camino al salir de esta ciudad@Marcos 10:46|Sus muros cayeron al sonar las bocinas@Josué 6:20
Lugar|Nínive|Babilonia;Tarsis;Damasco|Una ciudad enorme recibió un mensaje inesperado y su rey se vistió de cilicio. ¿Cuál era?|Nahúm escribió una profecía contra ella@Nahúm 1:1|Era tan grande que hacían falta tres días para recorrerla@Jonás 3:3|Su rey se cubrió de cilicio y se sentó sobre ceniza@Jonás 3:6|Sus habitantes creyeron a Dios y ayunaron@Jonás 3:5|Jonás fue enviado a predicar allí@Jonás 1:2
Lugar|Monte Sinaí|Monte Carmelo;Monte Sion;Monte Tabor|El pueblo acampó delante de un monte que humeaba y temblaba. ¿Cuál era?|Israel llegó allí al tercer mes de salir de Egipto@Éxodo 19:1|Jehová descendió sobre él en fuego@Éxodo 19:18|Todo el monte temblaba en gran manera@Éxodo 19:18|Moisés subió a la cumbre@Éxodo 19:20|Allí Dios dio las tablas del testimonio@Éxodo 31:18
Lugar|Getsemaní|Gólgota;Betania;Emaús|Una noche, en un huerto, unos discípulos se durmieron mientras su Maestro oraba. ¿Dónde fue?|Estaba en el monte de los Olivos@Lucas 22:39|Jesús llevó consigo a Pedro y a los dos hijos de Zebedeo@Mateo 26:37|Jesús oró: «Pase de mí este vaso»@Mateo 26:39|Halló a los discípulos durmiendo@Mateo 26:40|Allí llegó Judas con gente armada con espadas y palos@Mateo 26:47
Lugar|Babel|Ur;Harán;Sodoma|Todos hablaban una misma lengua y quisieron hacerse un nombre. ¿Dónde fue?|Estaba en la tierra de Sinar@Génesis 11:2|Usaron ladrillo en lugar de piedra@Génesis 11:3|Quisieron edificar una torre cuya cúspide llegara al cielo@Génesis 11:4|Dios confundió allí su lengua@Génesis 11:7|Desde allí Dios los esparció por toda la tierra@Génesis 11:8
Acontecimiento|Pentecostés|La ascensión;La transfiguración;La Pascua|Los discípulos estaban reunidos y de repente ocurrió algo que se oyó en toda la ciudad. ¿Qué pasó?|Estaban todos unánimes juntos@Hechos 2:1|Vino del cielo un estruendo como de un viento recio@Hechos 2:2|Se les aparecieron lenguas repartidas, como de fuego@Hechos 2:3|Comenzaron a hablar en otras lenguas@Hechos 2:4|Se añadieron aquel día como tres mil personas@Hechos 2:41
Acontecimiento|La transfiguración|El bautismo de Jesús;La ascensión;El sermón del monte|Tres discípulos subieron a un monte alto y vieron algo que nunca olvidaron. ¿Qué fue?|Subieron Pedro, Jacobo y Juan@Mateo 17:1|El rostro de Jesús resplandeció como el sol@Mateo 17:2|Aparecieron Moisés y Elías hablando con él@Mateo 17:3|Pedro quiso hacer tres pabellones@Mateo 17:4|Una voz dijo desde la nube: «Este es mi Hijo amado»@Mateo 17:5
Acontecimiento|La multiplicación de los panes|Las bodas de Caná;La pesca milagrosa;La última cena|Una multitud tenía hambre y solo había muy poca comida. ¿Qué pasó?|Felipe calculó que doscientos denarios de pan no alcanzaban@Juan 6:7|Un muchacho tenía cinco panes de cebada y dos pececillos@Juan 6:9|Hicieron recostar a la gente sobre la hierba@Juan 6:10|Comieron como cinco mil varones@Juan 6:10|Llenaron doce cestas con los pedazos que sobraron@Juan 6:13
Acontecimiento|Las bodas de Caná|La multiplicación de los panes;La última cena;La pesca milagrosa|En una fiesta en Galilea se acabó algo importante. ¿Qué acontecimiento es?|La madre de Jesús estaba allí@Juan 2:1|Faltó el vino@Juan 2:3|Había seis tinajuelas de piedra@Juan 2:6|Jesús mandó llenarlas de agua@Juan 2:7|Fue el principio de las señales de Jesús@Juan 2:11
Acontecimiento|El paso del mar Rojo|El paso del Jordán;El diluvio;La caída de Jericó|Un pueblo entero estaba atrapado entre un ejército y el agua. ¿Qué pasó?|La columna de nube se puso detrás de ellos@Éxodo 14:19|Un fuerte viento oriental sopló toda la noche@Éxodo 14:21|Las aguas eran como un muro a la derecha y a la izquierda@Éxodo 14:22|Los egipcios entraron detrás de ellos@Éxodo 14:23|Las aguas volvieron y cubrieron los carros@Éxodo 14:28
Acontecimiento|La conversión de Saulo|Pentecostés;Pedro librado de la cárcel;La muerte de Esteban|Un hombre viajaba con cartas para llevar presos y llegó de una manera muy distinta. ¿Qué pasó?|Llevaba cartas para las sinagogas de Damasco@Hechos 9:2|Lo rodeó un resplandor de luz del cielo@Hechos 9:3|Oyó una voz: «¿Por qué me persigues?»@Hechos 9:4|Estuvo tres días sin ver@Hechos 9:9|Ananías le puso las manos y recobró la vista@Hechos 9:17
Personaje|Nehemías|Esdras;Zorobabel;Mardoqueo|Un servidor del rey de Persia lloró al oír noticias de Jerusalén. ¿Quién era?|Era copero del rey@Nehemías 1:11|Lloró al saber que el muro de Jerusalén estaba derribado@Nehemías 1:3|Le pidió al rey Artajerjes ir a reedificar la ciudad@Nehemías 2:5|Sanbalat se burlaba de su obra@Nehemías 4:1|El muro se terminó en cincuenta y dos días@Nehemías 6:15
Personaje|Zaqueo|Mateo;Nicodemo;Bartimeo|Un hombre rico de Jericó tenía muchas ganas de ver a Jesús. ¿Quién era?|Era jefe de los publicanos@Lucas 19:2|Era pequeño de estatura@Lucas 19:3|Subió a un sicómoro para ver a Jesús@Lucas 19:4|Jesús le dijo: «Hoy es necesario que pose en tu casa»@Lucas 19:5|Prometió dar la mitad de sus bienes a los pobres@Lucas 19:8
Personaje|Nicodemo|José de Arimatea;Gamaliel;Zaqueo|Un maestro de Israel fue a ver a Jesús de noche. ¿Quién era?|Era fariseo y principal entre los judíos@Juan 3:1|Fue a Jesús de noche@Juan 3:2|Jesús le dijo que era necesario nacer otra vez@Juan 3:7|Defendió a Jesús ante los fariseos@Juan 7:50|Llevó un compuesto de mirra y de áloes para sepultar a Jesús@Juan 19:39
Personaje|Débora|Jael;Ana;María, la hermana de Moisés|Israel estaba oprimido y una mujer juzgaba al pueblo. ¿Quién era?|Era profetisa@Jueces 4:4|Juzgaba a Israel debajo de una palmera@Jueces 4:5|Llamó a Barac para pelear contra Sísara@Jueces 4:6|Fue con Barac a la batalla@Jueces 4:9|Cantó un cántico después de la victoria@Jueces 5:1
Personaje|Lidia|Priscila;Dorcas;Febe|En Filipos, junto a un río, una mujer escuchó a Pablo. ¿Quién era?|Vendía púrpura@Hechos 16:14|Era de la ciudad de Tiatira@Hechos 16:14|Se reunía con otras mujeres junto al río@Hechos 16:13|El Señor abrió su corazón para estar atenta a lo que Pablo decía@Hechos 16:14|Fue bautizada con su familia y hospedó a Pablo@Hechos 16:15
Personaje|Esteban|Felipe;Santiago;Bernabé|Uno de los siete elegidos para servir en la iglesia de Jerusalén. ¿Quién era?|Fue elegido entre siete varones para servir@Hechos 6:5|Era lleno de fe y de Espíritu Santo@Hechos 6:5|Su rostro parecía el de un ángel@Hechos 6:15|Vio los cielos abiertos@Hechos 7:56|Lo apedrearon, y Saulo guardaba las ropas@Hechos 7:58`;

/* MEMORIA BÍBLICA: categoría | lado A | lado B | cita | nota (t = atribución tradicional, no se presenta como certeza) */
const J_MEM=`p|Noé|El arca|Génesis 6:14
p|Moisés|Las tablas de la ley|Éxodo 31:18
p|David|Goliat|1 Samuel 17:50
p|Daniel|El foso de los leones|Daniel 6:16
p|Jonás|El gran pez|Jonás 1:17
p|Josué|Los muros de Jericó|Josué 6:20
p|Elías|Fuego en el Carmelo|1 Reyes 18:38
p|Pedro|Caminó sobre el agua|Mateo 14:29
p|Zaqueo|El sicómoro|Lucas 19:4
p|Saulo|El camino a Damasco|Hechos 9:3
p|Sansón|El león despedazado|Jueces 14:6
p|Gedeón|El vellón de lana|Jueces 6:37
p|José|La ropa de colores|Génesis 37:3
p|Rut|Los campos de Booz|Rut 2:3
p|Ester|Reina en lugar de Vasti|Ester 2:17
l|Romanos|Pablo|Romanos 1:1
l|Apocalipsis|Juan|Apocalipsis 1:1
l|Santiago|Santiago|Santiago 1:1
l|1 Pedro|Pedro|1 Pedro 1:1
l|Proverbios|Salomón (en su mayor parte)|Proverbios 1:1
l|Nehemías|Nehemías|Nehemías 1:1
l|Gálatas|Pablo|Gálatas 1:1
l|Génesis|Moisés|Génesis 1:1|t
l|Lamentaciones|Jeremías|Lamentaciones 1:1|t
l|Hechos|Lucas|Hechos 1:1|t
l|Mateo|Mateo, el publicano|Mateo 9:9|t
g|Belén|Nacimiento de Jesús|Mateo 2:1
g|Caná|El agua hecha vino|Juan 2:9
g|Babel|La torre|Génesis 11:4
g|Sinaí|Los Diez Mandamientos|Éxodo 19:20
g|Getsemaní|Oración antes del arresto|Mateo 26:36
g|Patmos|Las visiones de Juan|Apocalipsis 1:9
g|Ararat|Reposó el arca|Génesis 8:4
g|Nínive|Predicación de Jonás|Jonás 3:4
g|Carmelo|Elías y los profetas de Baal|1 Reyes 18:20
g|Jordán|Bautismo de Jesús|Mateo 3:13
g|Jericó|Rahab esconde a los espías|Josué 2:4
g|Betania|Lázaro resucitado|Juan 11:1
v|Juan 3:16|«De tal manera amó Dios al mundo…»|Juan 3:16
v|Salmos 23:1|«Jehová es mi pastor; nada me faltará»|Salmos 23:1
v|Génesis 1:1|«En el principio crió Dios los cielos y la tierra»|Génesis 1:1
v|Filipenses 4:13|«Todo lo puedo en Cristo que me fortalece»|Filipenses 4:13
v|Proverbios 3:5|«Fíate de Jehová de todo tu corazón…»|Proverbios 3:5
v|Juan 11:35|«Y lloró Jesús»|Juan 11:35
v|Salmos 119:105|«Lámpara es a mis pies tu palabra…»|Salmos 119:105
v|Mateo 5:14|«Vosotros sois la luz del mundo…»|Mateo 5:14
v|Juan 14:6|«Yo soy el camino, y la verdad, y la vida…»|Juan 14:6
v|1 Juan 4:8|«Dios es amor»|1 Juan 4:8
v|Hebreos 11:1|«Es pues la fe la sustancia de las cosas que se esperan…»|Hebreos 11:1
v|Romanos 6:23|«La paga del pecado es muerte…»|Romanos 6:23`;

/* ---------- los diez juegos ---------- */
const J_G=[
  {id:"saber",t:"El Desafío del Saber",s:"Concurso bíblico",d:"Responde contra el reloj, suma por velocidad y precisión, y usa tus comodines.",c:"#e8a817",c2:"#7a4a00",art:"trophy",
    how:["10 preguntas con 4 respuestas","Más rápido, más puntos; las rachas suman extra","Comodines: 50/50, +10 segundos y cambiar","Ves el versículo después de cada respuesta"],lv:["Preguntas básicas","Para quien conoce la Biblia","Para expertos"]},
  {id:"quien",t:"¿Quién soy en la Biblia?",s:"Pistas de personajes",d:"Un personaje se describe a sí mismo. Mientras menos pistas uses, más puntos.",c:"#8b47d9",c2:"#3b1a7a",art:"who",
    how:["10 personajes","Ves una pista; pide otra si la necesitas","Con la 1.ª pista: 160 puntos; con la 5.ª: 40","Elige entre 4 nombres"],lv:["Personajes conocidos","Personajes intermedios","Personajes difíciles"]},
  {id:"completa",t:"Completa el versículo",s:"La palabra que falta",d:"Versículos de la Reina-Valera 1909 con una palabra tapada.",c:"#2f6fe0",c2:"#163a8a",art:"book",
    how:["Elige la palabra que falta entre 4","Ves la cita y el versículo completo al responder","Clásico: 10 versículos","Contrarreloj: todos los que puedas en 60 segundos"],lv:["30 segundos por versículo","20 segundos por versículo","12 segundos por versículo"],modes:["Clásico","Contrarreloj"]},
  {id:"vf",t:"¿Verdadero o Falso?",s:"Decide y aprende",d:"Afirmaciones bíblicas con su explicación y su cita.",c:"#c2308f",c2:"#5e0f45",art:"tf",
    how:["10 afirmaciones: 5 verdaderas y 5 falsas","Cada falsa tiene un solo dato cambiado","Después de responder ves la explicación"],lv:["Afirmaciones fáciles","Afirmaciones intermedias","Afirmaciones difíciles"]},
  {id:"ordena",t:"Ordena la historia",s:"Línea del tiempo",d:"Pon los acontecimientos en el orden en que pasaron.",c:"#e0732f",c2:"#6b2a08",art:"order",
    how:["3 historias por partida","Toca las tarjetas en orden para ubicarlas","Toca una ya ubicada para devolverla","100 puntos por cada tarjeta en su lugar"],lv:["4 tarjetas por historia","5 tarjetas por historia","6 tarjetas por historia"]},
  {id:"batalla",t:"Batalla de personajes",s:"¿De quién se habla?",d:"Dos personajes frente a frente: elige a cuál se refiere cada dato.",c:"#d93a40",c2:"#6a1015",art:"battle",
    how:["3 batallas de 4 preguntas","Elige a cuál de los dos se refiere el dato","No son peleas: es saber quién hizo qué","Ganas la batalla con 3 de 4"],lv:["15 segundos por pregunta","10 segundos por pregunta","6 segundos por pregunta"]},
  {id:"detective",t:"Detective bíblico",s:"Resuelve el caso",d:"Personajes, lugares y acontecimientos escondidos detrás de pistas.",c:"#127850",c2:"#073b27",art:"detective",
    how:["5 casos por partida","Cada caso es un personaje, un lugar o un acontecimiento","Pide pistas de a una; menos pistas, más puntos","Si fallas, el caso se cierra"],lv:["Empiezas con 2 pistas","Empiezas con 1 pista","1 pista y 60 segundos por caso"]},
  {id:"torre",t:"Torre del Conocimiento",s:"10 pisos por conquistar",d:"Sube piso por piso. En los pisos 5 y 10 te espera un jefe.",c:"#b7791f",c2:"#4a2c05",art:"tower",
    how:["Cada piso tiene 6 preguntas; los jefes, 8","Para subir: 5 de 6 (y 7 de 8 en los jefes)","Recompensas e insignias al conquistar pisos","Tu avance se guarda solo"]},
  {id:"superv",t:"Supervivencia bíblica",s:"¿Cuánto aguantas?",d:"Preguntas sin fin, cada vez más difíciles. Cada error te quita una vida.",c:"#0f8a8a",c2:"#053d3d",art:"heart",
    how:["Empiezas con 3 vidas","Cada error o pregunta sin responder quita una","Las preguntas se ponen cada vez más difíciles","Tus mejores marcas quedan en la tabla"]},
  {id:"memoria",t:"Memoria bíblica",s:"Encuentra las parejas",d:"Da vuelta las tarjetas y une cada personaje, libro, lugar o versículo con su pareja.",c:"#4c7bff",c2:"#1a2d75",art:"memory",
    how:["Da vuelta 2 tarjetas: si van juntas, quedan","Menos movimientos y menos tiempo: más puntos","Elige la categoría o juega a la mezcla"],lv:["6 parejas","8 parejas","10 parejas"],cats:[["mix","Mezcla"],["p","Personajes"],["l","Libros"],["g","Lugares"],["v","Versículos"]]}];
const jG=id=>J_G.find(g=>g.id===id);
const J_LV=["Fácil","Intermedio","Difícil"],J_LVC=["#1f9d55","#2f6fe0","#d93a40"];

/* ---------- datos ya preparados (se arman la primera vez que se usan) ---------- */
let J_C=null;
function jData(){
  if(J_C)return J_C;
  const ref=s=>{const[t,r]=s.split("@");return{t,r}};
  const ord=J_ORD.trim().split("\n").map((l,i)=>{const p=l.split("|");return{id:"o"+i,t:p[0],r:p[1],ev:p.slice(2).map(ref)}});
  const bat=J_BAT.trim().split("\n").map((l,i)=>{const p=l.split("|");return{id:"b"+i,a:p[0],b:p[1],ca:p[2],cb:p[3],qs:p.slice(4).map(x=>{const[q,w,r]=x.split("@");return{q,w,r}})}});
  const det=J_DET.trim().split("\n").map((l,i)=>{const p=l.split("|");return{id:"d"+i,k:p[0],a:p[1],d:p[2].split(";"),intro:p[3],cl:p.slice(4).map(ref)}});
  const mem=J_MEM.trim().split("\n").map((l,i)=>{const p=l.split("|");return{id:"m"+i,c:p[0],a:p[1],b:p[2],r:p[3],t:p[4]==="t"}});
  return J_C={ord,bat,det,mem}}

/* ---------- progreso: nivel, monedas, misiones, historial, récords ----------
   XP = los mismos puntos de siempre (D.pts). Nivel n necesita 150·(n−1)·n puntos. */
const jXpFor=n=>150*(n-1)*n;
function jLevel(p){p=p===undefined?D.pts:p;let n=1;while(jXpFor(n+1)<=p&&n<99)n++;const a=jXpFor(n),b=jXpFor(n+1);return{n,cur:p-a,need:b-a,pct:Math.min(100,Math.round(100*(p-a)/(b-a)))}}
function jProg(){ /* campos nuevos: se arman si faltan (también al venir de una versión vieja) */
  if(!Number.isFinite(+D.coins))D.coins=0;
  if(!Array.isArray(D.hist))D.hist=[];
  if(!D.rec||typeof D.rec!=="object"||Array.isArray(D.rec))D.rec={};
  if(!Array.isArray(D.fav))D.fav=[];
  if(!D.jst||typeof D.jst!=="object"||Array.isArray(D.jst))D.jst={};
  if(!D.msp||typeof D.msp!=="object"||Array.isArray(D.msp))D.msp={};
  if(!Array.isArray(D.sv))D.sv=[];
  if(!D.tw||typeof D.tw!=="object"||Array.isArray(D.tw))D.tw={};
  D.tower=Number.isFinite(+D.tower)?Math.max(0,Math.min(10,Math.floor(+D.tower))):0;
  jMisToday();return D}
const jSt=g=>D.jst[g]||(D.jst[g]={n:0,best:0,ok:0,perf:0,win:0});

/* misiones diarias: 3 por día, las mismas todo el día (se eligen con la fecha) */
const J_MP=[
  {k:"play",n:2,t:"Juega 2 partidas",c:30},{k:"play",n:3,t:"Juega 3 partidas",c:40},
  {k:"ok",n:15,t:"Acierta 15 respuestas",c:35},{k:"ok",n:25,t:"Acierta 25 respuestas",c:50},
  {k:"streak",n:5,t:"Consigue una racha de 5 aciertos",c:40},{k:"stars",n:3,t:"Consigue 3 estrellas en un juego",c:50},
  {k:"var",n:3,t:"Juega 3 juegos distintos",c:45},
  ...["ordena","batalla","detective","memoria","torre","superv","quien","completa","vf","saber"].map(g=>({k:"g:"+g,n:1,t:"Juega a «"+(jG(g)?jG(g).t:g)+"»",c:30}))];
function jMisToday(){
  const t=todayS();if(D.mis&&D.mis.day===t&&Array.isArray(D.mis.l))return D.mis;
  const r=rng(hstr("mis"+t)),pick=[],kinds=new Set();
  for(const m of shuffle(J_MP,r)){const kk=m.k.startsWith("g:")?"g":m.k;if(kinds.has(kk))continue;kinds.add(kk);pick.push(m);if(pick.length===3)break}
  D.mis={day:t,l:pick.map(m=>({k:m.k,n:m.n,t:m.t,c:m.c,p:0,cl:0})),g:[],all:0};return D.mis}
/* misiones especiales: para siempre, una vez cada una */
const J_ESP=[
  {id:"diez",t:"Prueba los 10 juegos",c:150,p:()=>J_G.filter(g=>jSt(g.id).n>0).length,n:10},
  {id:"torre5",t:"Conquista el piso 5 de la Torre",c:120,p:()=>Math.min(5,D.tower),n:5},
  {id:"torre10",t:"Llega a la cima de la Torre",c:300,p:()=>D.tower,n:10},
  {id:"sv20",t:"Responde bien 20 seguidas en Supervivencia",c:150,p:()=>Math.min(20,jSt("superv").best),n:20},
  {id:"ord10",t:"Ordena 10 historias sin errores",c:150,p:()=>Math.min(10,jSt("ordena").perf),n:10},
  {id:"bat5",t:"Gana 5 batallas de personajes",c:120,p:()=>Math.min(5,jSt("batalla").win),n:5},
  {id:"det10",t:"Resuelve 10 casos de detective",c:120,p:()=>Math.min(10,jSt("detective").ok),n:10},
  {id:"mem",t:"Completa Memoria en difícil",c:150,p:()=>Math.min(1,D.memD||0),n:1}];

/* Se llama al terminar CUALQUIER partida. o = {g, score, ok, bad, secs, best, stars, noPts, noGames}
   Devuelve lo ganado para mostrarlo. Las recompensas son solo de la app: no se compran ni se venden. */
function jAward(o){
  jProg();const lv0=jLevel().n,s=jSt(o.g),sc=Math.max(0,Math.round(o.score||0));
  if(!o.noPts)D.pts+=sc;if(!o.noGames)D.games++;
  s.n++;s.ok+=o.ok||0;s.win+=o.win||0;s.perf+=o.perf||0;
  const recNew=sc>(D.rec[o.g]||0)&&sc>0;if(recNew)D.rec[o.g]=sc;
  if(o.bestRun)s.best=Math.max(s.best,o.bestRun);
  const coins=Math.round(sc/25)+(o.stars||0)*5;D.coins+=coins;
  D.hist.unshift({g:o.g,ts:Date.now(),s:sc,ok:o.ok||0,bad:o.bad||0,t:Math.round(o.secs||0),st:o.stars||0});D.hist=D.hist.slice(0,30);
  /* misiones del día */
  const M=jMisToday(),done=[];if(!M.g.includes(o.g))M.g.push(o.g);
  M.l.forEach(m=>{if(m.p>=m.n)return;
    if(m.k==="play")m.p++;else if(m.k==="ok")m.p=Math.min(m.n,m.p+(o.ok||0));else if(m.k==="streak")m.p=Math.max(m.p,Math.min(m.n,o.best||0));
    else if(m.k==="stars"){if((o.stars||0)>=3)m.p=m.n}else if(m.k==="var")m.p=Math.min(m.n,M.g.length);else if(m.k==="g:"+o.g)m.p=1;
    if(m.p>=m.n)done.push(m)});
  const meds=checkMedals();sv();
  return{xp:o.noPts?0:sc,coins,lvUp:jLevel().n>lv0?jLevel().n:0,meds,done,recNew}}
function jClaim(m){if(m.cl||m.p<m.n)return 0;m.cl=1;D.coins+=m.c;D.pts+=50;
  const M=D.mis;let extra=0;if(!M.all&&M.l.every(x=>x.cl)){M.all=1;extra=50;D.coins+=extra}sv();return m.c+extra}

/* medallas nuevas (se suman a las de siempre) */
function J_MEDALS(){const bk=i=>(D.bk&&D.bk[i])||[0,0];return[
  {id:"j1win",e:"🏅",t:"Primera victoria",d:"Termina un juego con 3 estrellas",ok:()=>(D.hist||[]).some(h=>h.st>=3)},
  {id:"jpent",e:"📜",t:"Maestro del Pentateuco",d:"60 aciertos en el Pentateuco",ok:()=>bk(0)[0]>=60},
  {id:"jevan",e:"✝️",t:"Conocedor de los Evangelios",d:"60 aciertos en Evangelios y Hechos",ok:()=>bk(4)[0]>=60},
  {id:"jsurv",e:"❤️",t:"Superviviente bíblico",d:"25 aciertos en una partida de Supervivencia",ok:()=>D.jst&&D.jst.superv&&D.jst.superv.best>=25},
  {id:"j66",e:"👑",t:"Maestro de los 66 libros",d:"Al menos 2 estrellas en los 66 libros del mapa",ok:()=>{try{return Object.keys(BQS).every(k=>bkStars(k)>=2)}catch(e){return false}}},
  {id:"jord",e:"🧭",t:"Historiador",d:"Ordena 5 historias sin errores",ok:()=>D.jst&&D.jst.ordena&&D.jst.ordena.perf>=5},
  {id:"jbat",e:"🛡️",t:"Sabio en batalla",d:"Gana 10 batallas de personajes",ok:()=>D.jst&&D.jst.batalla&&D.jst.batalla.win>=10},
  {id:"jdet",e:"🔎",t:"Investigador",d:"Resuelve 15 casos de detective",ok:()=>D.jst&&D.jst.detective&&D.jst.detective.ok>=15},
  {id:"jmem",e:"🧠",t:"Memoria privilegiada",d:"Completa Memoria en difícil",ok:()=>(D.memD||0)>=1},
  {id:"jtw5",e:"🏰",t:"Vencedor del primer jefe",d:"Conquista el piso 5 de la Torre",ok:()=>(D.tower||0)>=5},
  {id:"jtw10",e:"🗼",t:"En la cima de la Torre",d:"Conquista los 10 pisos de la Torre",ok:()=>(D.tower||0)>=10},
  {id:"jall",e:"🎮",t:"Jugador completo",d:"Juega los 10 juegos",ok:()=>D.jst&&J_G.every(g=>D.jst[g.id]&&D.jst[g.id].n>0)}]}

/* copia de seguridad: campos nuevos (se validan al recuperar) */
const J_BK=["coins","hist","rec","fav","jst","msp","sv","tw","tower","memD"];
function jBkClean(o,R){
  const n=(v,max=1e8)=>Number.isFinite(+v)?Math.max(0,Math.min(max,Math.floor(+v))):0,gid=new Set(J_G.map(g=>g.id));
  R.coins=n(o.coins);R.tower=Math.min(10,n(o.tower));R.memD=n(o.memD,1e4);
  R.hist=Array.isArray(o.hist)?o.hist.filter(h=>h&&typeof h==="object"&&typeof h.g==="string"&&h.g.length<12).slice(0,30).map(h=>({g:h.g.replace(/[^a-z0-9]/gi,""),ts:n(h.ts,4e12),s:n(h.s,1e7),ok:n(h.ok,1e4),bad:n(h.bad,1e4),t:n(h.t,1e6),st:Math.min(3,n(h.st))})):[];
  R.rec={};if(o.rec&&typeof o.rec==="object")Object.keys(o.rec).filter(k=>k.length<12&&/^[a-z0-9]+$/i.test(k)).forEach(k=>R.rec[k]=n(o.rec[k],1e7));
  R.fav=Array.isArray(o.fav)?[...new Set(o.fav.filter(x=>gid.has(x)))]:[];
  R.jst={};if(o.jst&&typeof o.jst==="object")Object.keys(o.jst).filter(k=>k.length<12&&/^[a-z0-9]+$/i.test(k)).forEach(k=>{const s=o.jst[k]||{};R.jst[k]={n:n(s.n,1e6),best:n(s.best,1e4),ok:n(s.ok,1e7),perf:n(s.perf,1e6),win:n(s.win,1e6)}});
  R.msp={};if(o.msp&&typeof o.msp==="object")J_ESP.forEach(m=>{if(o.msp[m.id])R.msp[m.id]=1});
  R.sv=Array.isArray(o.sv)?o.sv.filter(x=>x&&typeof x==="object").slice(0,10).map(x=>({n:String(x.n||"").replace(/[\u0000-\u001f<>]/g,"").slice(0,14),ok:n(x.ok,1e4),s:n(x.s,1e7),d:/^\d{4}-\d{2}-\d{2}$/.test(x.d)?x.d:""})):[];
  R.tw={};if(o.tw&&typeof o.tw==="object")for(let f=1;f<=10;f++)if(o.tw[f])R.tw[f]=Math.min(3,n(o.tw[f]))}

/* ---------- ilustraciones (SVG dibujado acá: no hay imágenes que descargar) ---------- */
let J_ID=0;
const jU=()=>"j"+(++J_ID);
function jArt(k,cls=""){
  const u=jU(),g=(id,a,b,v)=>`<linearGradient id="${u+id}" x1="0" y1="0" x2="${v?0:1}" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const gold=g("g","#fff1b0","#d99a17",1)+g("h","#ffd75e","#a86d07",1),glow=`<radialGradient id="${u}r"><stop offset="0" stop-color="#fff6d2" stop-opacity=".9"/><stop offset="1" stop-color="#ffd877" stop-opacity="0"/></radialGradient>`;
  const S=(d,b)=>`<svg class="jart ${cls}" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><defs>${gold}${glow}${d}</defs><circle cx="60" cy="58" r="54" fill="url(#${u}r)" opacity=".55"/>${b}</svg>`;
  const G=`url(#${u}g)`,H=`url(#${u}h)`;
  switch(k){
  case"trophy":return S("",`<path d="M34 26h52v14c0 18-10 32-26 34-16-2-26-16-26-34z" fill="${G}" stroke="#7a4a00" stroke-width="3"/><path d="M34 32H20c0 14 8 22 18 22M86 32h14c0 14-8 22-18 22" fill="none" stroke="#c48a12" stroke-width="5" stroke-linecap="round"/><path d="M54 74h12v14H54z" fill="${H}"/><path d="M38 88h44l4 12H34z" fill="${G}" stroke="#7a4a00" stroke-width="3" stroke-linejoin="round"/><path d="M60 36l4 9 10 1-7.5 6.5 2.3 9.8L60 57l-8.8 5.3 2.3-9.8L46 46l10-1z" fill="#fff8de"/><path d="M40 30c2 14 6 22 12 28" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  case"who":return S(g("p","#3b2a8c","#140c40",1),`<path d="M24 104c2-22 16-34 36-34s34 12 36 34z" fill="url(#${u}p)" stroke="#d2bbff" stroke-width="2"/><circle cx="60" cy="46" r="22" fill="url(#${u}p)" stroke="#d2bbff" stroke-width="2"/><path d="M51 38c0-7 4-11 9.5-11S70 31 70 37c0 7-9 8-9 15" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round"/><circle cx="61" cy="60" r="3.8" fill="#ffd75e"/>`);
  case"book":return S("",`<path d="M60 40c-12-8-28-10-44-6v56c16-4 32-2 44 6z" fill="#fffaf0" stroke="#a86d07" stroke-width="3" stroke-linejoin="round"/><path d="M60 40c12-8 28-10 44-6v56c-16-4-32-2-44 6z" fill="#f6e7b8" stroke="#a86d07" stroke-width="3" stroke-linejoin="round"/><path d="M24 46c10-2 20 0 28 4M24 56c10-2 20 0 28 4M24 66c10-2 20 0 28 4M96 46c-10-2-20 0-28 4M96 56c-10-2-20 0-28 4" stroke="#b9a37a" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="66" y="64" width="26" height="9" rx="3" fill="#2f6fe0"/><path d="M60 40v56" stroke="#a86d07" stroke-width="3"/><path d="M60 8v20M50 18h20" stroke="${G}" stroke-width="6" stroke-linecap="round"/>`);
  case"tf":return S("",`<circle cx="42" cy="56" r="26" fill="#21a86a" stroke="#0b5a37" stroke-width="3"/><path d="M30 56l9 9 16-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="66" r="26" fill="#d93a40" stroke="#7d1b20" stroke-width="3"/><path d="M70 56l20 20M90 56L70 76" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`);
  case"order":return S("",[[-12,34,30,"#2f6fe0","1"],[2,50,44,"#e0732f","2"],[14,66,58,"#127850","3"]].map(([r,x,y,c,n])=>`<g transform="rotate(${r} ${x+16} ${y+20})"><rect x="${x-6}" y="${y-8}" width="44" height="52" rx="7" fill="#fffaf0" stroke="${c}" stroke-width="3"/><rect x="${x-6}" y="${y-8}" width="44" height="14" rx="7" fill="${c}"/><text x="${x+16}" y="${y+30}" font-size="22" font-weight="800" text-anchor="middle" fill="${c}" font-family="Poppins,TBPoppins,sans-serif">${n}</text></g>`).join(""));
  case"battle":return S(g("a","#4f8bff","#1a3f9e",1)+g("b","#ff7a6b","#9a1f28",1),`<path d="M18 28l30-8 4 40c-2 20-14 32-30 38-6-14-6-40-4-70z" fill="url(#${u}a)" stroke="#fff" stroke-width="2.5"/><path d="M102 28l-30-8-4 40c2 20 14 32 30 38 6-14 6-40 4-70z" fill="url(#${u}b)" stroke="#fff" stroke-width="2.5"/><circle cx="60" cy="60" r="19" fill="${G}" stroke="#7a4a00" stroke-width="3"/><text x="60" y="67" font-size="18" font-weight="900" text-anchor="middle" fill="#5a3600" font-family="Poppins,TBPoppins,sans-serif">VS</text>`);
  case"detective":return S("",`<path d="M22 22h56l10 10v66H22z" fill="#fbf0d4" stroke="#a86d07" stroke-width="3" stroke-linejoin="round"/><path d="M32 40h40M32 50h40M32 60h26M32 70h32" stroke="#c4a56a" stroke-width="3" stroke-linecap="round"/><circle cx="74" cy="70" r="19" fill="#d8ecff" fill-opacity=".55" stroke="#2c3e66" stroke-width="7"/><path d="M88 84l16 16" stroke="#2c3e66" stroke-width="10" stroke-linecap="round"/><path d="M66 62c3-4 8-5 12-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  case"tower":return S(g("s","#c9b48c","#7c6744",1),`<path d="M36 104l6-60h36l6 60z" fill="url(#${u}s)" stroke="#4a3a20" stroke-width="3" stroke-linejoin="round"/><path d="M34 44h52l-3-10H37z" fill="#a8946a" stroke="#4a3a20" stroke-width="3" stroke-linejoin="round"/><path d="M40 34V24h8v6h8v-6h8v6h8v-6h8v10" fill="#b9a47a" stroke="#4a3a20" stroke-width="3" stroke-linejoin="round"/><path d="M54 104V86a6 6 0 0112 0v18" fill="#3a2a12"/><circle cx="60" cy="62" r="7" fill="#ffd75e" stroke="#7a4a00" stroke-width="2"/><path d="M44 58h-4M80 58h-4M46 76h-4M78 76h-4" stroke="#4a3a20" stroke-width="3"/><path d="M48 22l6-12 6 9 6-9 6 12z" fill="${G}" stroke="#7a4a00" stroke-width="2.5" stroke-linejoin="round"/>`);
  case"heart":return S(g("k","#ff6b7a","#b3142a",1),`<path d="M60 100C30 80 16 64 16 44c0-12 9-22 21-22 10 0 17 6 23 14 6-8 13-14 23-14 12 0 21 10 21 22 0 20-14 36-44 56z" fill="url(#${u}k)" stroke="#6e0b18" stroke-width="3"/><path d="M28 42c0-6 4-11 10-11" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 46v28M46 60h28" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`);
  case"memory":return S(g("c","#4c7bff","#1a2d75",1),`<g transform="rotate(-10 42 60)"><rect x="18" y="28" width="46" height="62" rx="8" fill="url(#${u}c)" stroke="#fff" stroke-width="3"/><text x="41" y="70" font-size="30" font-weight="900" text-anchor="middle" fill="#ffd75e" font-family="Poppins,TBPoppins,sans-serif">?</text></g><g transform="rotate(10 78 60)"><rect x="56" y="28" width="46" height="62" rx="8" fill="#fffaf0" stroke="#a86d07" stroke-width="3"/><path d="M79 42v32M69 52h20" stroke="${G}" stroke-width="6" stroke-linecap="round"/></g>`);
  case"coin":return`<svg class="jcn" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><defs>${gold}</defs><circle cx="16" cy="16" r="14" fill="${G}" stroke="#7a4a00" stroke-width="2"/><circle cx="16" cy="16" r="9.5" fill="none" stroke="#a86d07" stroke-width="1.6"/><path d="M16 10v12M11.5 14.5h9" stroke="#7a4a00" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  default:return""}}

/* escenario de fondo: cielo, rayos de luz, estrellas y montañas, con los colores del juego */
function jScene(c,c2,h=220){
  const u=jU(),st=[[22,22],[58,40],[96,14],[140,34],[188,18],[232,42],[276,16],[318,36],[344,12],[40,70],[300,66]].map(([x,y],i)=>`<circle class="${i%3?"":"tw"}" cx="${x}" cy="${y}" r="${i%4?1:1.6}" fill="#fff" opacity=".85"/>`).join("");
  let ry="";for(let i=0;i<14;i++){const a=(-90+(i-6.5)*13)*Math.PI/180,b=a+.07;ry+=`M180 ${h*.72}L${(180+400*Math.cos(a)).toFixed(0)} ${(h*.72+400*Math.sin(a)).toFixed(0)}L${(180+400*Math.cos(b)).toFixed(0)} ${(h*.72+400*Math.sin(b)).toFixed(0)}Z`}
  return`<svg class="jsc" viewBox="0 0 360 ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c}"/></linearGradient><radialGradient id="${u}b"><stop offset="0" stop-color="#fff6d2" stop-opacity=".95"/><stop offset=".45" stop-color="#ffd877" stop-opacity=".35"/><stop offset="1" stop-color="#ffd877" stop-opacity="0"/></radialGradient></defs>
<rect width="360" height="${h}" fill="url(#${u}a)"/><g class="jst">${st}</g><path class="jry" d="${ry}" fill="#fff3c4" opacity=".13"/><circle cx="180" cy="${h*.72}" r="120" fill="url(#${u}b)"/>
<path d="M0 ${h*.78}l40-26 30 14 44-34 40 30 26-14 44 34 34-22 30 18 40-30 32 24V${h}H0z" fill="#000" opacity=".28"/><path d="M0 ${h*.88}c60-18 120-14 180-2s120 8 180-10V${h}H0z" fill="#000" opacity=".35"/></svg>`}

/* ---------- piezas comunes ---------- */
const jCoins=()=>`<span class="jcoins" role="img" aria-label="${(D.coins||0).toLocaleString("es")} monedas">${jArt("coin")}<b>${(D.coins||0).toLocaleString("es")}</b></span>`;
const jFmt=s=>{s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const jBack=(t,act="")=>`<header class="jbk"><button type="button" class="ibtn" id="jbk" aria-label="Volver">${ico("back")}</button><b>${t}</b>${act}</header>`;
function jBindBack(fn){const b=$("#jbk");if(b)b.onclick=fn||(()=>history.back())}
const jStars=n=>`<span class="jstars" role="img" aria-label="${n} de 3 estrellas">${[0,1,2].map(i=>`<i class="${i<n?"on":""}">★</i>`).join("")}</span>`;
/* juegos extra que se conservan (los de siempre que no tienen reemplazo) */
const J_MORE=["daily","rl","onl","duel","rt","kd","lib","esc","rush","az","rev","mix"];

/* ---------- inicio ---------- */
function jHome(){
  stopAll();jProg();
  const me=D.name||"Jugador",L=jLevel(),M=jMisToday(),md=M.l.filter(m=>m.p>=m.n).length,toClaim=M.l.filter(m=>m.p>=m.n&&!m.cl).length;
  const rec=J_G[(hstr("rec"+todayS())>>>0)%J_G.length],vr=verseOfDay(),vt=vr.t.replace(/^\(\d+:\d+\)\s*/,"");
  const last=(D.hist||[])[0],lg=last&&jG(last.g);
  const cont=D.tower>0&&D.tower<10?{t:"Torre del Conocimiento",s:"Sigue en el piso "+(D.tower+1)+(D.tower+1===5||D.tower+1===10?" · ¡jefe!":""),g:"torre"}:lg&&lg.id!==rec.id?{t:lg.t,s:"Tu última partida: "+last.s.toLocaleString("es")+" puntos",g:lg.id}:null;
  const meds=MEDALS.filter(m=>D.medals[m.id]).sort((a,b)=>String(D.medals[b.id]).localeCompare(String(D.medals[a.id]))).slice(0,3);
  view(`<header class="jtop"><button class="ibtn mnu" id="mnu" aria-label="Abrir el menú">${ico("menu")}</button>
    <button type="button" class="jme" id="jme" aria-label="Mi perfil: ${esc(me)}, nivel ${L.n}"><span class="${avCls(D.pic)}" style="--avc:${avc(me)}">${avIn(me,D.pic)}</span><span class="jmn"><b>${esc(me)}</b><small>Nivel ${L.n}</small><span class="jxp"><i style="width:${L.pct}%"></i></span><small class="jxt">${L.cur.toLocaleString("es")} / ${L.need.toLocaleString("es")}</small></span></button>
    ${jCoins()}<button class="ibtn" id="pers" aria-label="Configuración">${ico("gear")}</button></header>
  <section class="jhero">${jScene("#1b2c76","#070d2e",200)}<div class="jhi">${jArt("book","jhb")}<h1 class="jtt"><span>Trivia</span> <span>Bíblica</span></h1><p class="jrib">Aprende · Juega · Crece en la fe</p></div></section>
  <button type="button" class="jmis" id="jmis"><span class="jmi" aria-hidden="true">📅</span><span><b>Misiones diarias</b><small>${toClaim?`¡${toClaim} recompensa${toClaim>1?"s":""} para reclamar!`:md+" de 3 completadas"}</small></span><span class="jpr" aria-hidden="true"><i style="width:${Math.round(md/3*100)}%"></i></span><span class="jchev" aria-hidden="true">›</span></button>
  <section class="jrec" style="--gc:${rec.c};--gc2:${rec.c2}">${jScene(rec.c,rec.c2,150)}${jArt(rec.art,"jra")}<div class="jrt"><small>Desafío recomendado</small><b>${rec.t}</b><button type="button" class="btn gold sm" id="jrp">Jugar ahora ${ico("play")}</button></div></section>
  ${cont?`<button type="button" class="jcont" id="jcont" style="--gc:${jG(cont.g).c};--gc2:${jG(cont.g).c2}">${jArt(jG(cont.g).art,"jca")}<span><small>Continuar</small><b>${cont.t}</b><small>${cont.s}</small></span><span class="jchev" aria-hidden="true">›</span></button>`:""}
  <h2 class="h2">Nuestros juegos <button type="button" class="lnk" id="allg">Ver todos</button></h2>
  <div class="jgrid">${J_G.map(g=>`<button type="button" class="jcard" data-g="${g.id}" style="--gc:${g.c};--gc2:${g.c2}">${jArt(g.art)}<b>${g.t}</b></button>`).join("")}
    <button type="button" class="jcard" data-m="rl" style="--gc:#c2308f;--gc2:#4a0d35"><span class="jart jwh">${miniWheel()}</span><b>Ruleta de coronas</b></button>
    <button type="button" class="jcard" data-m="onl" style="--gc:#127850;--gc2:#06301f"><span class="jart jgl">${ico("globe")}</span><b>Con amigos en línea</b></button></div>
  <h2 class="h2">Más formas de jugar</h2>
  <div class="jmore">${J_MORE.filter(id=>!["rl","onl"].includes(id)).map(qItem).filter(Boolean).map(m=>`<button type="button" class="jch" data-m="${m.id}" style="--tc:${m.c}"><span class="qi">${ico(m.i)}</span><span>${m.s}</span></button>`).join("")}</div>
  ${meds.length?`<h2 class="h2">Últimos logros <button type="button" class="lnk" id="allmed">Ver todos</button></h2><div class="jlog">${meds.map(m=>`<div class="jlg"><i aria-hidden="true">${m.e}</i><b>${m.t}</b></div>`).join("")}</div>`:""}
  <section class="vod jvod"><small>Versículo del día</small><p>«${esc(vt)}»</p><div class="vr"><span class="vref">${esc(vr.r)} · RV 1909</span><span class="vact">${Tts.ok?'<button id="vsp" type="button" aria-label="Escuchar el versículo">🔊</button>':""}<button id="vsh" type="button" aria-label="Compartir versículo como imagen">Compartir</button></span></div></section>
  <p class="hlp"><button type="button" id="hlp" class="lnk">❓ Cómo jugar</button></p>`,"home");
  $("#mnu").onclick=drawer;$("#pers").onclick=()=>{Snd.play("click");settings("ap")};$("#jme").onclick=()=>{Snd.play("click");stats()};
  $("#jmis").onclick=()=>{Snd.play("click");jMissions()};$("#jrp").onclick=()=>{Snd.play("click");jCover(rec.id)};
  if($("#jcont"))$("#jcont").onclick=()=>{Snd.play("click");cont.g==="torre"?jTower():jCover(cont.g)};
  $("#allg").onclick=()=>{Snd.play("click");modos()};if($("#allmed"))$("#allmed").onclick=()=>{Snd.play("click");stats()};
  $$(".jcard[data-g]").forEach(b=>b.onclick=()=>{Snd.play("click");jCover(b.dataset.g)});
  $$("[data-m]").forEach(b=>b.onclick=()=>{const m=qItem(b.dataset.m);if(m)m.go()});
  $("#hlp").onclick=help;$("#vsh").onclick=()=>shareVerse(vr.r,vt);
  if($("#vsp"))$("#vsp").onclick=()=>Tts.toggle(ttsVerse(vr.r,vt),$("#vsp"))}

/* ---------- pantalla «Jugar»: los diez juegos y las otras formas de jugar ---------- */
function jGames(){
  if(VIEW!=="modes")pushView();jProg();
  const fav=D.fav||[],list=[...J_G.filter(g=>fav.includes(g.id)),...J_G.filter(g=>!fav.includes(g.id))];
  view(`<h1 class="h1">Juegos</h1><p class="sub">Diez formas de recorrer la Biblia${fav.length?" · tus favoritos primero":""}</p>
  <div class="jlist">${list.map(g=>{const r=D.rec[g.id]||0,n=jSt(g.id).n;return`<button type="button" class="jrow" data-g="${g.id}" style="--gc:${g.c};--gc2:${g.c2}"><span class="jrb">${jArt(g.art)}</span><span class="jrx"><b>${fav.includes(g.id)?"♥ ":""}${g.t}</b><small>${g.s}</small><small class="jrr">${r?"Récord: "+r.toLocaleString("es")+" pts":n?"Jugado "+n+" vez"+(n>1?"es":""):"¡Nuevo!"}</small></span><span class="jchev" aria-hidden="true">›</span></button>`}).join("")}</div>
  <h2 class="h2">Más formas de jugar</h2><div class="tiles">${J_MORE.map(id=>MODES.find(m=>m.id===id)).filter(Boolean).map(modeTile).join("")}</div>`,"modes");
  tintTiles();bindModes(A);$$(".jrow").forEach(b=>b.onclick=()=>{Snd.play("click");jCover(b.dataset.g)});frPaint()}

/* ---------- portada de cada juego: cómo se juega, dificultad y comenzar ---------- */
let J_SEL={lv:0,md:0,cat:"mix"};
function jCover(id){
  const g=jG(id);if(!g)return;if(id==="torre"){jTower();return}
  if(VIEW!=="cover")pushView();jProg();
  const fav=D.fav.includes(id),r=D.rec[id]||0,sel=J_SEL;if(sel.g!==id){sel.g=id;sel.lv=0;sel.md=0}
  const lv=g.lv?`<h2 class="h2">Dificultad</h2><div class="jlvs" role="group" aria-label="Dificultad">${g.lv.map((d,i)=>`<button type="button" class="jlv${sel.lv===i?" on":""}" data-lv="${i}" aria-pressed="${sel.lv===i}" style="--lc:${J_LVC[i]}"><b>${J_LV[i]}</b><small>${d}</small></button>`).join("")}</div>`:"";
  const md=g.modes?`<h2 class="h2">Modo</h2><div class="seg" role="group" aria-label="Modo">${g.modes.map((m,i)=>`<button type="button" data-md="${i}" class="${sel.md===i?"on":""}" aria-pressed="${sel.md===i}">${m}</button>`).join("")}</div>`:"";
  const cat=g.cats?`<h2 class="h2">Categoría</h2><div class="pills jcats" role="group" aria-label="Categoría">${g.cats.map(([v,t])=>`<button type="button" class="pill${sel.cat===v?" on":""}" data-cat="${v}">${t}</button>`).join("")}</div>`:"";
  const tema=id==="saber"?`<h2 class="h2">Tema</h2><div class="pills" role="group" aria-label="Bloque de la Biblia"><button class="pill ${F<0?"on":""}" data-f="-1">📖 Toda la Biblia</button>${BLK.map((b,i)=>`<button class="pill ${F===i?"on":""}" data-f="${i}">${b.e} ${b.s}</button>`).join("")}</div>`:"";
  const extra=id==="superv"?`<div class="card jsvx"><label class="jck"><input type="checkbox" id="jx1" ${D.coins>=30?"":"disabled"}><span>Empezar con <b>4 vidas</b> por 30 monedas${D.coins>=30?"":" (te faltan "+(30-D.coins)+")"}</span></label></div>${jSvTable()}`:"";
  view(`${jBack(g.t,`<button type="button" class="ibtn jfav${fav?" on":""}" id="jfav" aria-pressed="${fav}" aria-label="${fav?"Quitar de favoritos":"Agregar a favoritos"}">${fav?"♥":"♡"}</button>`)}
  <section class="jcov" style="--gc:${g.c};--gc2:${g.c2}">${jScene(g.c,g.c2,230)}<div class="jcvi">${jArt(g.art,"jcva")}<h1 class="jcvt">${g.t}</h1><p class="jrib">${g.d}</p></div></section>
  <section class="card jhow"><h2>Cómo se juega</h2><ul>${g.how.map(h=>`<li>${h}</li>`).join("")}</ul>${r?`<p class="jbest">🏆 Tu récord: <b>${r.toLocaleString("es")}</b> puntos</p>`:""}</section>
  ${md}${lv}${cat}${tema}${extra}
  <button type="button" class="btn gold jgo" id="jgo">Comenzar juego ${ico("play")}</button>`,"cover");
  jBindBack(()=>{if(history.state&&history.state.tb)history.back();else goHome()});
  $("#jfav").onclick=()=>{const i=D.fav.indexOf(id);if(i<0)D.fav.push(id);else D.fav.splice(i,1);sv();Snd.play("click");toast(i<0?"Agregado a favoritos ♥":"Quitado de favoritos");jCover(id)};
  $$("[data-lv]").forEach(b=>b.onclick=()=>{sel.lv=+b.dataset.lv;Snd.play("click");jCover(id)});
  $$("[data-md]").forEach(b=>b.onclick=()=>{sel.md=+b.dataset.md;Snd.play("click");jCover(id)});
  $$("[data-cat]").forEach(b=>b.onclick=()=>{sel.cat=b.dataset.cat;Snd.play("click");jCover(id)});
  $$(".pill[data-f]").forEach(b=>b.onclick=()=>{F=+b.dataset.f;Snd.play("click");jCover(id)});
  $("#jgo").onclick=()=>{Snd.play("click");jStart(id)}}
function jStart(id){
  const s=J_SEL,lv=s.lv;
  if(id==="saber")startGame(pool(lv),String(lv),{jg:"saber",t0:Date.now()});
  else if(id==="quien")jWho(lv);
  else if(id==="completa")jCompleta(s.md,lv);
  else if(id==="vf")jTF(lv);
  else if(id==="ordena")jOrd(lv);
  else if(id==="batalla")jBat(lv);
  else if(id==="detective")jDet(lv);
  else if(id==="memoria")jMem(lv,s.cat);
  else if(id==="superv"){const x=$("#jx1"),four=!!(x&&x.checked&&D.coins>=30);if(four){D.coins-=30;sv()}jSurv(four?4:3)}}

/* ---------- resultados (para los juegos nuevos) ---------- */
function jRewards(a){
  return`<div class="jrw">${a.xp?`<span class="chip new">✨ +${a.xp.toLocaleString("es")} XP</span>`:""}<span class="chip new">${jArt("coin")} +${a.coins} monedas</span>${a.lvUp?`<span class="chip new">⬆️ ¡Subiste al nivel ${a.lvUp}!</span>`:""}${a.recNew?'<span class="chip new">🏆 ¡Nuevo récord!</span>':""}${a.meds.map(m=>`<span class="chip new">${m.e} ${m.t}</span>`).join("")}${a.done.map(m=>`<span class="chip new">📅 Misión cumplida: ${m.t}</span>`).join("")}</div>`}
function jResult(o){
  const a=jAward(o),g=jG(o.g),st=o.stars||0,ttl=st>=3?"¡Excelente!":st===2?"¡Muy bien!":st===1?"¡Buen intento!":"¡Sigue practicando!";
  view(`<div class="jres" style="--gc:${g.c};--gc2:${g.c2}">${jScene(g.c,g.c2,240)}
  <div class="jrb2"><h1 class="jban">${ttl}</h1><div class="stars" aria-label="${st} de 3 estrellas">${[0,1,2].map(i=>`<span class="${i<st?"on":""}" style="animation-delay:${.3+i*.2}s">${starArt()}</span>`).join("")}</div>
  <p class="jsl">Tu puntaje</p><div class="score" id="scn">0</div>${o.msg?`<p class="msg">${o.msg}</p>`:""}</div></div>
  <section class="card jsum"><div><span>✅ Correctas</span><b>${o.ok||0}</b></div><div><span>❌ Incorrectas</span><b>${o.bad||0}</b></div><div><span>⏱️ Tiempo</span><b>${jFmt(o.secs)}</b></div><div><span>🔥 Mejor racha</span><b>${o.best||0}</b></div>${o.rows||""}</section>
  ${jRewards(a)}${o.extra||""}
  <div class="two jrbt"><button class="btn gold" id="again">${ico("refresh")}Volver a jugar</button><button class="btn green" id="shr">📣 Compartir</button></div>
  <button class="btn ghost" id="hm">Inicio</button>`,"result");
  countUp($("#scn"),Math.round(o.score||0));
  if(st>=2){confetti();Snd.play("win")}else Snd.play(st?"ok":"lose");
  $("#again").onclick=()=>{Snd.play("click");o.again()};
  $("#shr").onclick=()=>shareTxt(`✝️ Trivia Bíblica · ${g.t}\n${"⭐".repeat(st)}${"☆".repeat(3-st)} ${Math.round(o.score||0)} puntos · ${o.ok||0} correctas\n${APPURL}`);
  $("#hm").onclick=goHome}

/* el motor de siempre terminó una partida: se suman nivel, monedas y misiones, y se muestran en su pantalla */
const J_MODEG={"0":"saber","1":"saber","2":"saber",who:"quien",cloze:"completa",tf:"vf",tower:"torre",surv:"superv"};
function tb2End(g,x){
  try{
    jProg();const n=g.mode==="rush"||g.mode==="surv"?g.res.length:g.n,id=g.czr?"completa":J_MODEG[g.mode]||g.mode,secs=g.t0?(Date.now()-g.t0)/1000:0;
    let extra="",tw=null;
    if(g.mode==="tower")tw=jTowerEnd(g);
    if(g.mode==="surv")extra+=jSurvEnd(g);
    const a=jAward({g:id,score:g.pts,ok:g.ok,bad:n-g.ok,secs,best:g.best,stars:x.stars,noPts:1,noGames:1,bestRun:g.mode==="surv"?g.ok:0});
    const box=$(".res");if(!box)return;
    box.insertAdjacentHTML("beforeend",`${tw?tw.html:""}${extra}<div class="card jsum jsm"><div><span>⏱️ Tiempo</span><b>${jFmt(secs)}</b></div><div><span>❌ Incorrectas</span><b>${n-g.ok}</b></div></div>${jRewards(a)}`);
    if(tw){const ag=$("#again");if(ag){ag.textContent=tw.next?"Subir al piso "+tw.next:"Reintentar el piso";ag.onclick=()=>jFloor(tw.next||g.tw)}
      const b=document.createElement("button");b.className="btn ghost";b.textContent="🏰 Ver la torre";b.onclick=()=>jTower();$("#hm").before(b)}
  }catch(e){console.error(e)}}
/* «jugar de nuevo» de los modos nuevos que usan el motor de siempre */
function tb2Again(m,g){
  if(g.czr){jCompleta(1,g.czl||0);return true}
  if(g.jg==="quien"){jWho(g.lv||0);return true}
  if(g.jg==="vf"){jTF(g.lv||0);return true}
  if(m==="cloze"&&g.jg){jCompleta(0,g.lv||0);return true}
  if(m==="tower"){jFloor(g.tw);return true}
  if(m==="surv"){jCover("superv");return true}
  return false}

/* ---------- misiones ---------- */
function jMissions(){
  if(VIEW!=="mis")pushView();jProg();const M=jMisToday();
  const row=(m,i)=>{const ok=m.p>=m.n;return`<div class="jm${ok?" ok":""}"><div class="jmt"><b>${m.t}</b><small>${Math.min(m.p,m.n)} / ${m.n}</small><span class="jpr"><i style="width:${Math.round(Math.min(1,m.p/m.n)*100)}%"></i></span></div>${m.cl?'<span class="chip">✓ Reclamada</span>':`<button type="button" class="btn ${ok?"gold":"ghost"} sm" data-cl="${i}" ${ok?"":"disabled"}>${jArt("coin")} ${m.c}</button>`}</div>`};
  view(`${jBack("Misiones")}<p class="sub">Se renuevan cada día. Completa las tres y te llevas un cofre de 50 monedas.</p>
  <section class="card jms"><h2 class="h2" style="margin-top:0">Misiones de hoy</h2>${M.l.map(row).join("")}${M.all?'<p class="note">🎁 ¡Cofre del día reclamado!</p>':""}</section>
  <section class="card jms"><h2 class="h2" style="margin-top:0">Misiones especiales</h2>${J_ESP.map(m=>{const p=Math.min(m.n,m.p()),ok=p>=m.n,cl=!!D.msp[m.id];return`<div class="jm${ok?" ok":""}"><div class="jmt"><b>${m.t}</b><small>${p} / ${m.n}</small><span class="jpr"><i style="width:${Math.round(p/m.n*100)}%"></i></span></div>${cl?'<span class="chip">✓ Reclamada</span>':`<button type="button" class="btn ${ok?"gold":"ghost"} sm" data-sp="${m.id}" ${ok?"":"disabled"}>${jArt("coin")} ${m.c}</button>`}</div>`}).join("")}</section>
  <p class="sub">Tienes ${jCoins()}</p>`,"mis");
  jBindBack();
  $$("[data-cl]").forEach(b=>b.onclick=()=>{const c=jClaim(M.l[+b.dataset.cl]);if(c){Snd.play("win");toast(`+${c} monedas`);jMissions()}});
  $$("[data-sp]").forEach(b=>b.onclick=()=>{const m=J_ESP.find(x=>x.id===b.dataset.sp);if(!m||D.msp[m.id]||m.p()<m.n)return;D.msp[m.id]=1;D.coins+=m.c;sv();Snd.play("win");toast(`+${m.c} monedas`);jMissions()})}

/* ---------- perfil (pestaña Logros) ---------- */
function jProfileHTML(){
  jProg();const me=D.name||"Jugador",L=jLevel(),rk=rank(),got=MEDALS.filter(m=>D.medals[m.id]).length,acc=D.tot?Math.round(100*D.ok/D.tot):0;
  const fav=D.fav.map(jG).filter(Boolean),hist=(D.hist||[]).slice(0,10);
  return`<section class="card jpf"><button type="button" class="${avCls(D.pic)} jpa" id="jpav" style="--avc:${avc(me)}" aria-label="Cambiar mi foto">${avIn(me,D.pic)}</button>
    <div class="jpn"><b>${esc(me)}</b><small>${rk.e} ${rk.n}</small><small>Nivel <b>${L.n}</b> · ${L.cur.toLocaleString("es")} / ${L.need.toLocaleString("es")} XP</small><span class="jxp"><i style="width:${L.pct}%"></i></span></div></section>
  <div class="stats3"><div class="st3"><b>${jArt("coin")} ${D.coins.toLocaleString("es")}</b><span>Monedas</span></div><div class="st3"><b>🏅 ${got}</b><span>Insignias</span></div><div class="st3"><b>${acc}%</b><span>Precisión</span></div></div>
  <h2 class="h2">Récords</h2><div class="card jrecs">${J_G.map(g=>`<div><span class="jri" style="--gc:${g.c}">${jArt(g.art)}</span><span>${g.t}</span><b>${D.rec[g.id]?D.rec[g.id].toLocaleString("es"):"—"}</b></div>`).join("")}</div>
  ${fav.length?`<h2 class="h2">Juegos favoritos</h2><div class="jmore">${fav.map(g=>`<button type="button" class="jch" data-fg="${g.id}" style="--tc:${g.c}"><span class="qi jqa">${jArt(g.art)}</span><span>${g.t}</span></button>`).join("")}</div>`:""}
  <h2 class="h2">Historial <small>últimas partidas</small></h2>${hist.length?`<div class="card jhis">${hist.map(h=>{const g=jG(h.g),nm=g?g.t:(MODEN[h.g]||h.g).replace(/^\S+\s/,"");return`<div><span>${nm}<small>${new Date(h.ts).toLocaleDateString("es",{day:"numeric",month:"short"})} · ${h.ok} correctas${h.t?" · "+jFmt(h.t):""}</small></span><b>${h.s.toLocaleString("es")}</b></div>`}).join("")}</div>`:'<p class="note">Todavía no jugaste ninguna partida con esta versión.</p>'}
  <h2 class="h2" style="margin-top:1.6rem">Estadísticas y logros</h2>`}

/* ============================================================
   LOS JUEGOS
   ============================================================ */

/* Juegos que usan el motor de preguntas de siempre (pantalla de pregunta, comodines, hoja con el versículo) */
function jWho(lv){
  const seen=Array.isArray(D.wsn)?D.wsn:[],p=WHO.filter(w=>w.l===lv),o=WHO.filter(w=>w.l!==lv);
  const qs=[...shuffle(p.filter(w=>!seen.includes(w.id))),...shuffle(p.filter(w=>seen.includes(w.id))),...shuffle(o)].slice(0,MAXQ);
  D.wsn=[...seen,...qs.map(q=>q.id)].slice(-40);
  startGame(qs.map(w=>Object.assign({},w)),"who",{tl:D.set.time?Math.max(D.set.time,30):0,jg:"quien",lv,t0:Date.now()})}
function jTF(lv){
  const all=tfAll(),seen=new Set(Array.isArray(D.tsn)?D.tsn:[]),take=(ans,n)=>{const p=all.filter(q=>q.l===lv&&q.a===ans);return[...shuffle(p.filter(q=>!seen.has(q.id))),...shuffle(p.filter(q=>seen.has(q.id)))].slice(0,n)};
  let qs=shuffle([...take("Verdadero",5),...take("Falso",5)]);
  if(qs.length<MAXQ){startTF();return}
  for(let i=0;i<30&&tfRun(qs)>3;i++)qs=shuffle(qs);
  const ids=new Set(qs.map(q=>q.id));D.tsn=[...(Array.isArray(D.tsn)?D.tsn:[]).filter(id=>!ids.has(id)),...ids].slice(-250);
  startGame(qs.map(q=>Object.assign({},q)),"tf",{tl:D.set.time?Math.max(D.set.time,20):0,jg:"vf",lv,t0:Date.now()})}
function jCompleta(md,lv){
  if(md===1){const qs=czPool(70);if(qs.length<20){toast("No se pudo armar la partida, intenta de nuevo");return}startGame(qs,"rush",{czr:1,czl:lv,t0:Date.now()});return}
  const qs=czPool(MAXQ+3);if(qs.length<MAXQ){toast("No se pudo armar la partida, intenta de nuevo");return}
  startGame(qs,"cloze",{tl:[30,20,12][lv],jg:"completa",lv,t0:Date.now()})}

/* ---------- Torre del Conocimiento ---------- */
const J_FL=f=>({n:f===5||f===10?8:6,need:f===5||f===10?7:5,l:f<=3?0:f<=7?1:2,boss:f===5||f===10});
function jTower(){
  if(VIEW!=="tower")pushView();jProg();const top=D.tower,g=jG("torre"),stars=Object.values(D.tw).reduce((a,b)=>a+b,0);
  const fl=[];for(let f=10;f>=1;f--){const F=J_FL(f),done=f<=top,open=f===top+1,lock=f>top+1;
    fl.push(`<li class="jfl${done?" done":""}${open?" open":""}${lock?" lock":""}${F.boss?" boss":""}" style="--x:${[0,-34,30,-22,36,-30,26,-36,20,-14,0][f]}px"><button type="button" data-f="${f}" ${lock?"disabled":""} aria-label="Piso ${f}${F.boss?", jefe":""}${done?", conquistado":lock?", bloqueado":""}"><span class="jfn">${lock?ico("lock"):F.boss?"👑":f}</span></button><span class="jfl2"><b>${F.boss?"Jefe · ":""}Piso ${f}</b>${done?jStars(D.tw[f]||0):open?"<small>¡Te toca!</small>":""}</span></li>`)}
  view(`${jBack(g.t)}
  <section class="jtw" style="--gc:${g.c};--gc2:${g.c2}">${jScene("#3a6fb0","#0b1a45",520)}
    <div class="jtws"><div><b>⭐ ${stars}/30</b><small>Estrellas</small></div><div><b>${jArt("coin")} ${D.coins}</b><small>Monedas</small></div><div><b>🏅 ${["jtw5","jtw10"].filter(k=>D.medals[k]).length}</b><small>Insignias</small></div></div>
    <ol class="jtwl" reversed>${fl.join("")}</ol></section>
  <section class="card jhow"><h2>Cómo se sube</h2><ul>${g.how.map(h=>`<li>${h}</li>`).join("")}</ul></section>
  ${top<10?`<button type="button" class="btn gold jgo" id="jgo">${top?"Subir al piso "+(top+1):"Empezar en el piso 1"} ${ico("play")}</button>`:'<p class="msg">🗼 ¡Conquistaste la torre! Puedes volver a jugar cualquier piso para mejorar tus estrellas.</p>'}`,"tower");
  jBindBack(()=>{if(history.state&&history.state.tb)history.back();else goHome()});
  $$(".jfl button").forEach(b=>b.onclick=()=>{Snd.play("click");jFloor(+b.dataset.f)});
  if($("#jgo"))$("#jgo").onclick=()=>{Snd.play("click");jFloor(top+1)}}
function jFloor(f){
  f=Math.max(1,Math.min(10,f|0));if(f>D.tower+1)f=D.tower+1;const F=J_FL(f);
  const go=()=>{const base=shuffle(inF().length>=40?inF():QS),qs=[...base.filter(q=>q.l===F.l),...base.filter(q=>q.l!==F.l)];
    startGame(qs,"tower",{max:F.n,tw:f,t0:Date.now()})};
  modal(`<h3>${F.boss?"👑 Jefe del conocimiento":"🏰 Piso "+f}</h3><p>${F.n} preguntas ${["fáciles","intermedias","difíciles"][F.l]}. Para conquistarlo necesitas <b>${F.need} correctas</b>.</p>${F.boss?"<p>Es un piso de jefe: las preguntas no perdonan. ¡Concéntrate!</p>":""}<p>Recompensa: <b>${f*20} monedas</b> la primera vez.</p>`,
    [{t:"Volver",cls:"ghost"},{t:"¡A subir!",cls:"gold",fn:go}])}
function jTowerEnd(g){
  const f=g.tw,F=J_FL(f),ok=g.ok,pass=ok>=F.need,first=pass&&f>D.tower,st=ok===F.n?3:ok>=F.need+1||(F.n===6&&ok>=6)?2:pass?1:0;
  if(pass){D.tw[f]=Math.max(D.tw[f]||0,st);if(first){D.tower=f;D.coins+=f*20}}
  const msg=pass?(first?`🏰 ¡Conquistaste el piso ${f}! +${f*20} monedas`:`🏰 Piso ${f} superado otra vez`):`Te faltaron ${F.need-ok} para conquistar el piso ${f}`;
  if(pass&&f===10)setTimeout(confetti,600);
  return{html:`<p class="msg jtwm">${msg}</p>`,next:pass&&f<10?f+1:0}}

/* ---------- Supervivencia ---------- */
function jSurv(lives){
  const pl=[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,2],pools=[0,1,2].map(l=>shuffle(QS.filter(q=>q.l===l))),idx=[0,0,0],qs=[];
  for(let i=0;i<240;i++){const l=i<8?0:i<20?pl[i%pl.length]:i<45?(i%3?1:2):2,p=pools[l];qs.push(p[idx[l]++%p.length])}
  startGame(qs,"surv",{max:240,lives,lives0:lives,t0:Date.now(),tl:15})}
function jSvTable(){const t=(D.sv||[]);if(!t.length)return"";
  return`<h2 class="h2">Tus mejores marcas</h2><div class="card jhis">${t.map((x,i)=>`<div><span>${i+1}. ${esc(x.n||"Jugador")}<small>${x.d}</small></span><b>${x.ok} ✅</b></div>`).join("")}</div>`}
function jSurvEnd(g){
  const e={n:(D.name||"Jugador").slice(0,14),ok:g.ok,s:g.pts,d:todayS()};D.sv=[...(D.sv||[]),e].sort((a,b)=>b.ok-a.ok||b.s-a.s).slice(0,10);
  const pos=D.sv.indexOf(e);sv();
  return`<p class="msg">${pos===0&&D.sv.length>1?"🏆 ¡Nueva mejor marca!":pos>=0?"Puesto "+(pos+1)+" en tu tabla":""}</p>`}

/* ---------- Ordena la historia ---------- */
let J_O=null;
function jOrd(lv){
  const k=[4,5,6][lv],all=jData().ord.filter(s=>s.ev.length>=k),seen=Array.isArray(D.osn)?D.osn:[];
  const picks=[...shuffle(all.filter(s=>!seen.includes(s.id))),...shuffle(all.filter(s=>seen.includes(s.id)))].slice(0,3);
  D.osn=[...seen.filter(x=>!picks.some(p=>p.id===x)),...picks.map(p=>p.id)].slice(-12);sv();
  const rounds=picks.map(s=>{let ix=[...s.ev.keys()];ix=shuffle(ix).slice(0,k).sort((a,b)=>a-b);const ev=ix.map(i=>s.ev[i]);let sh;do sh=shuffle(ev.map((_,i)=>i));while(sh.every((v,i)=>v===i));return{s,ev,sh}});
  J_O={lv,k,rounds,i:0,pts:0,ok:0,bad:0,best:0,run:0,perf:0,t0:Date.now(),pause:0};pushView();jOrdRound()}
function jOrdRound(){
  const O=J_O,R=O.rounds[O.i];R.pl=[];R.t0=Date.now();
  const paint=()=>{
    const done=R.pl.length===O.k;
    $("#oslots").innerHTML=R.ev.map((_,j)=>{const e=R.pl[j];return`<li class="oslot${e!==undefined?" fill":""}"><span class="onum">${j+1}</span>${e!==undefined?`<button type="button" class="ocard" data-back="${j}"><span>${esc(R.ev[e].t)}</span></button>`:'<span class="oempty">Toca una tarjeta</span>'}</li>`}).join("");
    $("#opool").innerHTML=R.sh.map(e=>R.pl.includes(e)?"":`<button type="button" class="ocard" data-e="${e}"><span>${esc(R.ev[e].t)}</span></button>`).join("");
    $("#ochk").disabled=!done;
    $$("#opool [data-e]").forEach(b=>b.onclick=()=>{R.pl.push(+b.dataset.e);Snd.play("click");paint()});
    $$("#oslots [data-back]").forEach(b=>b.onclick=()=>{R.pl.splice(+b.dataset.back,1);Snd.play("click");paint()})};
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Pausa">${ico("close")}</button><div class="dots" role="img" aria-label="Historia ${O.i+1} de 3">${O.rounds.map((_,j)=>`<i class="${j<O.i?"ok":j===O.i?"cur":""}"></i>`).join("")}</div><div class="sc" id="sc">⭐ ${O.pts}</div></div>
  <section class="jord" style="--gc:#e0732f;--gc2:#6b2a08"><small>Historia ${O.i+1} de 3 · ${esc(R.s.r)}</small><h2>${esc(R.s.t)}</h2><p>Pon los acontecimientos en orden: del primero al último.</p></section>
  <ol class="oslots" id="oslots" aria-label="Orden"></ol><div class="opool" id="opool" role="group" aria-label="Tarjetas para ubicar"></div>
  <div class="two"><button class="btn ghost" id="oclr">Empezar de nuevo</button><button class="btn gold" id="ochk" disabled>Comprobar</button></div>`,"play");
  $("#ex").onclick=()=>jPause(()=>jOrdRound(),"ordena");
  $("#oclr").onclick=()=>{R.pl=[];paint()};
  $("#ochk").onclick=()=>jOrdCheck();paint()}
function jOrdCheck(){
  const O=J_O,R=O.rounds[O.i];let good=0;
  R.pl.forEach((e,j)=>{if(e===j){good++;O.run++;O.best=Math.max(O.best,O.run)}else O.run=0});
  const perf=good===O.k,secs=(Date.now()-R.t0)/1000,tb=Math.round(Math.max(0,1-secs/(O.k*15))*100),gain=good*100+(perf?150+tb:0);
  O.pts+=gain;O.ok+=good;O.bad+=O.k-good;if(perf)O.perf++;
  $$("#oslots .oslot").forEach((li,j)=>{li.classList.add(R.pl[j]===j?"ok":"bad");const b=$("button",li);if(b)b.disabled=true});
  $$("#opool button,#oclr,#ochk").forEach(b=>b.disabled=true);
  Snd.play(perf?"win":good?"ok":"bad");vib(perf?40:[60,40,60]);if(perf)burstAt($("#oslots"));
  const last=O.i+1>=O.rounds.length;
  showSheet({good:perf,title:perf?`¡Orden perfecto! <b>+${gain}</b>`:`${good} de ${O.k} en su lugar <b>+${gain}</b>`,
    note:`<b>El orden correcto:</b><ol class="olist">${R.ev.map(e=>`<li>${esc(e.t)} <small>${esc(e.r)}</small></li>`).join("")}</ol>`,auto:false,
    btn:last?"Ver resultado":"Siguiente historia",btnCls:perf?"green":"blue",next:()=>{O.i++;if(O.i<O.rounds.length)jOrdRound();else jOrdEnd()}})}
function jOrdEnd(){
  const O=J_O,tot=O.k*O.rounds.length,r=O.ok/tot,st=r===1?3:r>=.75?2:r>=.45?1:0;
  jResult({g:"ordena",score:O.pts,ok:O.ok,bad:O.bad,secs:(Date.now()-O.t0)/1000,best:O.best,stars:st,perf:O.perf,
    msg:O.perf===3?"¡Tres historias perfectas! Conoces bien la línea del tiempo.":O.perf?`${O.perf} historia${O.perf>1?"s":""} en orden perfecto.`:"Cada historia te ayuda a ubicar mejor los hechos.",
    rows:`<div><span>📜 Historias perfectas</span><b>${O.perf} de 3</b></div>`,again:()=>jOrd(O.lv)})}

/* ---------- Batalla de personajes ---------- */
let J_B=null;
function jBat(lv){
  const all=jData().bat,seen=Array.isArray(D.bsn)?D.bsn:[];
  const picks=[...shuffle(all.filter(b=>!seen.includes(b.id))),...shuffle(all.filter(b=>seen.includes(b.id)))].slice(0,3);
  D.bsn=[...seen.filter(x=>!picks.some(p=>p.id===x)),...picks.map(p=>p.id)].slice(-8);sv();
  J_B={lv,tl:[15,10,6][lv],bs:picks.map(b=>({b,qs:shuffle(b.qs).slice(0,4),w:0})),i:0,j:0,pts:0,ok:0,bad:0,best:0,run:0,win:0,t0:Date.now()};pushView();jBatIntro()}
function jBatIntro(){
  const B=J_B,R=B.bs[B.i],b=R.b;
  view(`<div class="jvs" style="--ca:${b.ca};--cb:${b.cb}">${jScene("#3b1a4a","#12061c",300)}<p class="jvsr">Batalla ${B.i+1} de 3</p>
  <div class="jvsp"><div class="jvc a"><span class="jsh">${esc(b.a[0])}</span><b>${esc(b.a)}</b></div><span class="jvx">VS</span><div class="jvc b"><span class="jsh">${esc(b.b[0])}</span><b>${esc(b.b)}</b></div></div>
  <p class="jvsn">No es una pelea: es saber a cuál de los dos se refiere cada dato.</p></div>
  <button class="btn gold" id="jbgo">¡Que empiece! ${ico("play")}</button><button class="btn ghost" id="ex">Pausa</button>`,"play");
  Snd.play("click");$("#jbgo").onclick=()=>{B.j=0;jBatQ()};$("#ex").onclick=()=>jPause(jBatIntro,"batalla")}
function jBatQ(){
  const B=J_B,R=B.bs[B.i],b=R.b,q=R.qs[B.j];
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Pausa">${ico("close")}</button><div class="dots" role="img" aria-label="Pregunta ${B.j+1} de 4">${R.qs.map((_,k)=>`<i class="${k<B.j?(R.r&&R.r[k]?"ok":"bad"):k===B.j?"cur":""}"></i>`).join("")}</div><div class="sc" id="sc">⭐ ${B.pts}</div></div>
  <div class="jbh" style="--ca:${b.ca};--cb:${b.cb}"><span class="jsh sm a">${esc(b.a[0])}</span><b>${esc(b.a)}</b><span class="jvx sm">VS</span><b>${esc(b.b)}</b><span class="jsh sm b">${esc(b.b[0])}</span></div>
  <div class="qcard jbq"><div class="qhead"><div><span class="qn">Batalla ${B.i+1} · pregunta ${B.j+1} de 4</span>¿De quién se habla?</div><div class="ring" id="ring" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="16"/><circle class="pg" id="pg" cx="20" cy="20" r="16"/></svg><b id="rn">${B.tl}</b></div></div><p class="q">${esc(q.q)}</p></div>
  <div class="jbo" style="--ca:${b.ca};--cb:${b.cb}"><button type="button" class="opt jba" data-w="A"><span class="ltr">${esc(b.a[0])}</span><span>${esc(b.a)}</span></button><button type="button" class="opt jbb" data-w="B"><span class="ltr">${esc(b.b[0])}</span><span>${esc(b.b)}</span></button></div>`,"play");
  $("#ex").onclick=()=>{Tm.stop();jPause(jBatQ,"batalla")};
  $$(".jbo .opt").forEach(o=>o.onclick=()=>jBatPick(o.dataset.w));
  Tm.start(B.tl,ringTick,()=>jBatPick(""))}
function jBatPick(w){
  const B=J_B,R=B.bs[B.i],b=R.b,q=R.qs[B.j];if(R.lock===B.j)return;R.lock=B.j;Tm.stop();
  const good=w===q.w,tb=Math.round(Math.min(1,Tm.left/B.tl)*50);R.r=R.r||[];R.r[B.j]=good;
  $$(".jbo .opt").forEach(o=>{o.disabled=true;if(o.dataset.w===q.w)o.classList.add("ok");else if(o.dataset.w===w)o.classList.add("bad")});
  let gain=0;if(good){B.run++;B.best=Math.max(B.best,B.run);gain=100+tb+Math.min(5,B.run-1)*10;B.pts+=gain;B.ok++;R.w++;Snd.play("ok");vib(30);burstAt($(".opt.ok"))}else{B.run=0;B.bad++;Snd.play("bad");vib([60,40,60])}
  const name=q.w==="A"?b.a:b.b,vi=verseInfo({r:q.r}),lastQ=B.j+1>=R.qs.length,last=lastQ&&B.i+1>=B.bs.length;
  showSheet({good,title:good?`¡Correcto! <b>+${gain}</b>`:w?"Era "+esc(name):"¡Se acabó el tiempo!",
    note:`<b>${esc(name)}</b> · ${esc(q.r)}${vi.text?`<i class="jvt">«${esc(vi.text)}» <small>(RV 1909)</small></i>`:""}`,auto:false,
    btn:last?"Ver resultado":lastQ?"Terminar la batalla":"Siguiente",btnCls:good?"green":"blue",
    next:()=>{if(!lastQ){B.j++;jBatQ();return}const won=R.w>=3;if(won)B.win++;
      modal(`<h3>${won?"🛡️ ¡Ganaste la batalla!":"Batalla perdida"}</h3><p>${esc(b.a)} vs ${esc(b.b)}: acertaste <b>${R.w} de 4</b>.</p>`,[{t:last?"Ver resultado":"Siguiente batalla",cls:"gold",fn:()=>{if(last)jBatEnd();else{B.i++;jBatIntro()}}}]);if(won)Snd.play("win")}})}
function jBatEnd(){
  const B=J_B,r=B.ok/12,st=B.win===3&&r>=.9?3:B.win>=2?2:B.win?1:0;
  jResult({g:"batalla",score:B.pts,ok:B.ok,bad:B.bad,secs:(Date.now()-B.t0)/1000,best:B.best,stars:st,win:B.win,
    msg:B.win===3?"¡Ganaste las tres batallas!":B.win?`Ganaste ${B.win} de 3 batallas.`:"Esta vez no ganaste ninguna: ¡revancha!",
    rows:`<div><span>🛡️ Batallas ganadas</span><b>${B.win} de 3</b></div>`,again:()=>jBat(B.lv)})}

/* ---------- Detective bíblico ---------- */
let J_D=null;const J_DP=[200,160,120,80,40];
function jDet(lv){
  const all=jData().det,seen=Array.isArray(D.dsn)?D.dsn:[],kinds=shuffle(["Personaje","Lugar","Acontecimiento"]);
  const pool=[...shuffle(all.filter(c=>!seen.includes(c.id))),...shuffle(all.filter(c=>seen.includes(c.id)))],cs=[];
  for(let i=0;cs.length<5&&i<200;i++){const k=kinds[cs.length%3],c=pool.find(x=>x.k===k&&!cs.includes(x))||pool.find(x=>!cs.includes(x));if(c)cs.push(c);else break}
  D.dsn=[...seen.filter(x=>!cs.some(c=>c.id===x)),...cs.map(c=>c.id)].slice(-12);sv();
  J_D={lv,cs:cs.map(c=>({c,o:shuffle([c.a,...c.d])})),i:0,n:lv===0?2:1,pts:0,ok:0,bad:0,best:0,run:0,t0:Date.now()};pushView();jDetCase()}
function jDetCase(){
  const Dd=J_D,C=Dd.cs[Dd.i],c=C.c,n=Dd.n,timed=Dd.lv===2;
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Pausa">${ico("close")}</button><div class="dots" role="img" aria-label="Caso ${Dd.i+1} de 5">${Dd.cs.map((_,k)=>`<i class="${k<Dd.i?(Dd.cs[k].r?"ok":"bad"):k===Dd.i?"cur":""}"></i>`).join("")}</div>${timed?`<div class="ring" id="ring" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="16"/><circle class="pg" id="pg" cx="20" cy="20" r="16"/></svg><b id="rn">60</b></div>`:`<div class="sc" id="sc">⭐ ${Dd.pts}</div>`}</div>
  <section class="jdet"><div class="jdh"><span class="jdk">${c.k==="Lugar"?"📍":c.k==="Acontecimiento"?"⚡":"👤"} ${c.k}</span><span>Caso ${Dd.i+1} de 5 · vale ${J_DP[n-1]} pts</span></div>
  <p class="jdi">${esc(c.intro)}</p><ol class="jdc">${c.cl.slice(0,n).map((x,k)=>`<li class="${k===n-1?"new":""}"><span>Pista ${k+1}</span>${esc(x.t)}</li>`).join("")}</ol>
  ${n<5?`<button type="button" class="btn ghost sm" id="jdm">🔍 Otra pista (${J_DP[n]} pts)</button>`:""}</section>
  <div class="opts" role="group" aria-label="¿Quién o qué es?">${C.o.map((o,i)=>`<button class="opt" data-i="${i}"><span class="ltr">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>`,"play");
  $("#ex").onclick=()=>{Tm.stop();jPause(jDetCase,"detective")};
  const m=$("#jdm");if(m)m.onclick=()=>{Dd.n++;Snd.play("click");Tm.stop();jDetCase()};
  $$(".opts .opt").forEach(o=>o.onclick=()=>jDetPick(+o.dataset.i));
  if(timed){if(!C.tl)C.tl=Date.now();const left=Math.max(1,60-(Date.now()-C.tl)/1000);Tm.start(left,ringTick,()=>jDetPick(-1))}}
function jDetPick(i){
  const Dd=J_D,C=Dd.cs[Dd.i],c=C.c;if(C.done)return;C.done=1;Tm.stop();
  const good=i>=0&&C.o[i]===c.a,gain=good?J_DP[Dd.n-1]*(Dd.lv===2?1.5:1):0;C.r=good;
  $$(".opts .opt").forEach((o,x)=>{o.disabled=true;if(C.o[x]===c.a)o.classList.add("ok");else if(x===i)o.classList.add("bad");else o.classList.add("dim")});
  if(good){Dd.pts+=gain;Dd.ok++;Dd.run++;Dd.best=Math.max(Dd.best,Dd.run);Snd.play("ok");vib(30);burstAt($(".opt.ok"))}else{Dd.bad++;Dd.run=0;Snd.play("bad");vib([60,40,60])}
  const last=Dd.i+1>=Dd.cs.length;
  showSheet({good,title:good?`¡Caso resuelto! <b>+${gain}</b>`:i<0?"Se acabó el tiempo":"Caso sin resolver",
    note:`Era <b>${esc(c.a)}</b>. Todas las pistas:<ol class="olist">${c.cl.map(x=>`<li>${esc(x.t)} <small>${esc(x.r)}</small></li>`).join("")}</ol>`,auto:false,
    btn:last?"Ver resultado":"Siguiente caso",btnCls:good?"green":"blue",next:()=>{Dd.i++;Dd.n=Dd.lv===0?2:1;if(Dd.i<Dd.cs.length)jDetCase();else jDetEnd()}})}
function jDetEnd(){
  const Dd=J_D,st=Dd.ok===5?3:Dd.ok>=4?2:Dd.ok>=2?1:0;
  jResult({g:"detective",score:Dd.pts,ok:Dd.ok,bad:Dd.bad,secs:(Date.now()-Dd.t0)/1000,best:Dd.best,stars:st,
    msg:Dd.ok===5?"¡Resolviste todos los casos!":`Resolviste ${Dd.ok} de 5 casos.`,rows:`<div><span>🔎 Casos resueltos</span><b>${Dd.ok} de 5</b></div>`,again:()=>jDet(Dd.lv)})}

/* ---------- Memoria bíblica ---------- */
let J_M=null;
function jMem(lv,cat){
  const np=[6,8,10][lv],all=jData().mem,src=cat==="mix"?all.filter(m=>m.c!=="g"):all.filter(m=>m.c===cat);
  const seen=new Set(),pairs=[];for(const m of shuffle(src)){const ka=czNorm(m.a),kb=czNorm(m.b);if(seen.has(ka)||seen.has(kb)||ka===kb&&m.c!=="l")continue;seen.add(ka);seen.add(kb);pairs.push(m);if(pairs.length===np)break} /* sin textos repetidos: así ninguna tarjeta tiene dos parejas posibles */
  const cards=shuffle(pairs.flatMap(p=>[{p,s:"a"},{p,s:"b"}])).map((c,i)=>({...c,i,up:0,ok:0}));
  J_M={lv,cat,np:pairs.length,cards,open:[],mv:0,found:0,run:0,best:0,bad:0,t0:Date.now(),lock:0,peek:0};pushView();jMemPaint()}
function jMemPaint(){
  const M=J_M,cols=M.cards.length<=12?3:4,catN={p:"Personajes y hechos",l:"Libros y autores",g:"Lugares y hechos",v:"Versículos y citas",mix:"Mezcla"}[M.cat];
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Pausa">${ico("close")}</button><div class="ttl">Memoria · ${catN}</div><div class="sc" id="sc">🔁 <span id="jmv">${M.mv}</span></div></div>
  <p class="sub jmh">Une cada tarjeta <b class="ta">dorada</b> con su pareja <b class="tb">azul</b>. Parejas: <b id="jmf">${M.found}</b> de ${M.np}</p>
  <div class="jmg" style="--cols:${cols}" role="grid" aria-label="Tarjetas">${M.cards.map(c=>`<button type="button" class="jmc s${c.s}${c.up||c.ok?" up":""}${c.ok?" ok":""}" data-c="${c.i}" aria-label="${c.up||c.ok?esc(c.s==="a"?c.p.a:c.p.b):"Tarjeta boca abajo"}"><span class="jmb" aria-hidden="true">✝</span><span class="jmf2">${esc(c.s==="a"?c.p.a:c.p.b)}${c.s==="b"&&c.p.t?'<small>según la tradición</small>':""}</span></button>`).join("")}</div>
  <button type="button" class="btn ghost sm" id="jpk" ${M.peek||D.coins<20?"disabled":""}>👀 Mirar todas 2 segundos (20 monedas)</button>`,"play");
  $("#ex").onclick=()=>jPause(jMemPaint,"memoria");
  $$(".jmc").forEach(b=>b.onclick=()=>jMemFlip(+b.dataset.c));
  $("#jpk").onclick=()=>{if(M.peek||D.coins<20)return;M.peek=1;D.coins-=20;sv();M.lock=1;$$(".jmc").forEach(b=>b.classList.add("up"));setTimeout(()=>{M.lock=0;M.cards.forEach(c=>c.up=0);jMemPaint()},2000)}}
function jMemFlip(i){
  const M=J_M,c=M.cards[i];if(M.lock||c.up||c.ok)return;c.up=1;M.open.push(c);Snd.play("click");
  const el=$(`.jmc[data-c="${i}"]`);if(el){el.classList.add("up");el.setAttribute("aria-label",c.s==="a"?c.p.a:c.p.b)}
  if(M.open.length<2)return;M.mv++;$("#jmv").textContent=M.mv;
  const[x,y]=M.open;M.open=[];
  if(x.p===y.p){x.ok=y.ok=1;M.found++;M.run++;M.best=Math.max(M.best,M.run);$("#jmf").textContent=M.found;
    [x,y].forEach(k=>{const e=$(`.jmc[data-c="${k.i}"]`);if(e)e.classList.add("ok")});Snd.play("ok");vib(30);burstAt($(`.jmc[data-c="${y.i}"]`),10);
    toast(`${x.p.a} → ${x.p.b} · ${x.p.r}`,{ms:2200});
    if(M.found===M.np)setTimeout(jMemEnd,700)}
  else{M.run=0;M.bad++;M.lock=1;Snd.play("bad");setTimeout(()=>{x.up=y.up=0;[x,y].forEach(k=>{const e=$(`.jmc[data-c="${k.i}"]`);if(e){e.classList.remove("up");e.setAttribute("aria-label","Tarjeta boca abajo")}});M.lock=0},900)}}
function jMemEnd(){
  const M=J_M,secs=(Date.now()-M.t0)/1000,st=M.mv<=M.np*1.5?3:M.mv<=M.np*2.2?2:1,score=Math.max(100,M.np*120-Math.max(0,M.mv-M.np)*15-Math.round(secs)+M.lv*150);
  if(M.lv===2)D.memD=(D.memD||0)+1;
  jResult({g:"memoria",score,ok:M.found,bad:M.bad,secs,best:M.best,stars:st,msg:`Encontraste las ${M.np} parejas en ${M.mv} movimientos.`,
    rows:`<div><span>🔁 Movimientos</span><b>${M.mv}</b></div>`,again:()=>jMem(M.lv,M.cat)})}

/* ---------- pausa de los juegos nuevos ---------- */
function jPause(resume,g){
  modal(`<h3>⏸ Pausa</h3><p>El juego está detenido. ¿Seguimos?</p>`,[{t:"Salir",cls:"ghost",fn:()=>{Tm.stop();goHome()}},{t:"Continuar",cls:"gold",fn:resume}])}
