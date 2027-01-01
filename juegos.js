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
Abraham|Génesis 12-22|Dios llama a Abram a salir de su tierra@Génesis 12:1|Abram y Lot se separan@Génesis 13:11|Dios le cambia el nombre a Abraham@Génesis 17:5|Nace Isaac@Génesis 21:2|Dios prueba a Abraham en el monte Moriah@Génesis 22:2
El pueblo en el desierto|Éxodo 15-32|Las aguas amargas de Mara se vuelven dulces@Éxodo 15:25|Dios hace llover maná del cielo@Éxodo 16:4|Moisés golpea la peña en Horeb y sale agua@Éxodo 17:6|El pueblo llega al desierto de Sinaí@Éxodo 19:1|Dios habla todas las palabras de la ley@Éxodo 20:1|Aarón hace un becerro de oro@Éxodo 32:4
El cruce del Jordán|Josué 3-4|Los sacerdotes llevan el arca delante del pueblo@Josué 3:6|Los pies de los sacerdotes se mojan en la orilla del agua@Josué 3:15|Las aguas se detienen y el pueblo pasa frente a Jericó@Josué 3:16|Sacan doce piedras del medio del Jordán@Josué 4:8|Josué levanta las doce piedras en Gilgal@Josué 4:20
El niño Samuel|1 Samuel 1-3|Ana ora llorando en Silo y pide un hijo@1 Samuel 1:10|Nace Samuel@1 Samuel 1:20|Ana lleva al niño a la casa de Jehová en Silo@1 Samuel 1:24|Jehová llama a Samuel de noche@1 Samuel 3:4|Samuel responde: «Habla, que tu siervo oye»@1 Samuel 3:10
Ester salva a su pueblo|Ester 2-9|Ester es hecha reina@Ester 2:17|Mardoqueo descubre una conspiración contra el rey@Ester 2:22|Amán consigue un decreto contra los judíos@Ester 3:13|Ester se presenta ante el rey sin ser llamada@Ester 5:1|Amán es colgado en la horca que había preparado@Ester 7:10|Los judíos celebran los días de Purim@Ester 9:26
Los muros de Jerusalén|Nehemías 1-6|Nehemías llora al saber que el muro está derribado@Nehemías 1:4|El rey le da permiso para ir a Jerusalén@Nehemías 2:6|Nehemías recorre el muro de noche@Nehemías 2:15|Edifican con una mano y en la otra tienen la espada@Nehemías 4:17|El muro se termina en cincuenta y dos días@Nehemías 6:15
El buen samaritano|Lucas 10:30-35|Un hombre cae en manos de ladrones@Lucas 10:30|Un sacerdote lo ve y pasa de largo@Lucas 10:31|Un levita también pasa de largo@Lucas 10:32|Un samaritano se mueve a misericordia@Lucas 10:33|Le venda las heridas echándole aceite y vino@Lucas 10:34|Deja dos denarios al mesonero@Lucas 10:35
El hijo pródigo|Lucas 15:11-24|El hijo menor pide su parte de la hacienda@Lucas 15:12|Desperdicia sus bienes viviendo perdidamente@Lucas 15:13|Desea llenarse con las algarrobas de los cerdos@Lucas 15:16|Vuelve en sí y decide ir a su padre@Lucas 15:18|El padre corre, lo abraza y lo besa@Lucas 15:20|Hacen fiesta: estaba perdido y es hallado@Lucas 15:24
Pedro sale de la cárcel|Hechos 12|Herodes pone a Pedro en la cárcel@Hechos 12:4|La iglesia ora sin cesar por él@Hechos 12:5|Un ángel lo despierta y caen las cadenas@Hechos 12:7|La puerta de hierro se abre por sí misma@Hechos 12:10|Rode reconoce la voz de Pedro en la puerta@Hechos 12:14
`;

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
Juan el Bautista|Jesús|#127850|#b7791f|¿Quién comía langostas y miel silvestre?@A@Mateo 3:4|¿Quién fue bautizado en el Jordán por el otro?@B@Mateo 3:13|¿Quién dijo: «Arrepentíos, que el reino de los cielos se ha acercado»?@A@Mateo 3:2|¿Quién convirtió el agua en vino en Caná?@B@Juan 2:9|¿Quién vestía de pelos de camellos?@A@Mateo 3:4
Ana|Elisabet|#c2308f|#2f8fd0|¿Quién oró en Silo pidiendo un hijo varón?@A@1 Samuel 1:11|¿Quién era mujer del sacerdote Zacarías?@B@Lucas 1:5|¿Quién cantó: «Mi corazón se regocija en Jehová»?@A@1 Samuel 2:1|¿A quién fue a visitar María?@B@Lucas 1:40|¿Quién prometió dar su hijo a Jehová todos los días de su vida?@A@1 Samuel 1:11|¿Quién fue llena del Espíritu Santo al oír la salutación de María?@B@Lucas 1:41
Josué|Caleb|#2f6fe0|#c06a1f|¿Quién era hijo de Nun?@A@Josué 1:1|¿Quién era hijo de Jefone?@B@Josué 14:6|¿Quién guió al pueblo después de la muerte de Moisés?@A@Josué 1:2|¿Quién tenía ochenta y cinco años y pidió un monte?@B@Josué 14:10|¿Quién dijo: «Sol, detente en Gabaón»?@A@Josué 10:12|¿Quién dio a su hija Acsa por mujer a Otoniel?@B@Josué 15:17
Salomón|Roboam|#d4a017|#6a3fb5|¿Quién pidió a Dios un corazón entendido para juzgar?@A@1 Reyes 3:9|¿Quién siguió el consejo de los jóvenes?@B@1 Reyes 12:14|¿Quién edificó la casa de Jehová?@A@1 Reyes 6:14|¿Quién respondió al pueblo duramente?@B@1 Reyes 12:13|¿A quién visitó la reina de Sabá?@A@1 Reyes 10:1|¿De quién era madre Naama, amonita?@B@1 Reyes 14:21
Pablo|Bernabé|#127850|#b0782a|¿Quién era de Tarso?@A@Hechos 9:11|¿Quién era levita, natural de Chipre?@B@Hechos 4:36|¿Quién estuvo tres días sin ver en Damasco?@A@Hechos 9:9|¿Quién vendió una heredad y trajo el precio a los apóstoles?@B@Hechos 4:37|¿Quién escribió a los santos de Filipos?@A@Filipenses 1:1|¿Quién llevó a Saulo ante los apóstoles?@B@Hechos 9:27
Isaac|Ismael|#2a9d8f|#a0522d|¿Quién era hijo de Agar?@B@Génesis 16:15|¿Quién nació cuando Abraham tenía cien años?@A@Génesis 21:5|¿De quién se dijo que sería hombre fiero?@B@Génesis 16:12|¿A quién llevó Abraham a tierra de Moriah?@A@Génesis 22:2|¿Quién habitó en el desierto de Parán?@B@Génesis 21:21|¿Quién tomó por mujer a Rebeca?@A@Génesis 24:67
Rebeca|Raquel|#c2308f|#3a7bd5|¿Quién dio de beber a los camellos del siervo de Abraham?@A@Génesis 24:19|¿Quién venía con las ovejas de su padre al pozo?@B@Génesis 29:9|¿Quién era hermana de Labán y se fue a Canaán?@A@Génesis 24:29|¿Por quién sirvió Jacob siete años más?@B@Génesis 29:30|¿Quién concibió mellizos después de que Isaac oró?@A@Génesis 25:21|¿Quién fue madre de José?@B@Génesis 30:24
`;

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
Personaje|Esteban|Felipe;Santiago;Bernabé|Uno de los siete elegidos para servir en la iglesia de Jerusalén. ¿Quién era?|Fue elegido entre siete varones para servir@Hechos 6:5|Era lleno de fe y de Espíritu Santo@Hechos 6:5|Su rostro parecía el de un ángel@Hechos 6:15|Vio los cielos abiertos@Hechos 7:56|Lo apedrearon, y Saulo guardaba las ropas@Hechos 7:58
Personaje|Samuel|Elí;Natán;Gad|Un niño que oyó una voz en la noche y, ya grande, ungió a dos reyes. ¿Quién es?|Su madre Ana lo pidió a Jehová@1 Samuel 1:20|Ministraba a Jehová delante de Elí@1 Samuel 3:1|Respondió: «Habla, que tu siervo oye»@1 Samuel 3:10|Ungió a Saúl por capitán sobre Israel@1 Samuel 10:1|Ungió a David en medio de sus hermanos@1 Samuel 16:13
Personaje|Bernabé|Silas;Timoteo;Apolos|Un hombre generoso que acompañó a Pablo en sus viajes. ¿Quién es?|Era levita, natural de Chipre@Hechos 4:36|Vendió una heredad y trajo el precio a los apóstoles@Hechos 4:37|Llevó a Saulo ante los apóstoles@Hechos 9:27|Fue enviado a Antioquía y exhortaba a todos@Hechos 11:22|Los apóstoles le pusieron un nombre que significa «hijo de consolación»@Hechos 4:36
Personaje|Josías|Ezequías;Jehú;Asa|Un rey muy joven que, al escuchar la ley, cambió todo el reino. ¿Quién es?|Comenzó a reinar a los ocho años@2 Reyes 22:1|Mandó reparar la casa de Jehová@2 Reyes 22:5|El sacerdote Hilcías halló el libro de la ley@2 Reyes 22:8|Al oír las palabras de la ley, rasgó sus vestidos@2 Reyes 22:11|Celebró una pascua como no se había hecho desde los jueces@2 Reyes 23:22
Personaje|Felipe|Esteban;Matías;Cornelio|Uno de los siete escogidos para servir, que después predicó en Samaria. ¿Quién es?|Fue uno de los siete varones escogidos@Hechos 6:5|Predicó a Cristo en la ciudad de Samaria@Hechos 8:5|Un ángel lo envió al camino de Jerusalén a Gaza@Hechos 8:26|Explicó el libro de Isaías a un eunuco etíope@Hechos 8:35|Bautizó al eunuco en el agua@Hechos 8:38
Lugar|Betania|Betel;Betsaida;Belén|Una aldea cerca de Jerusalén donde vivían amigos de Jesús. ¿Cuál es?|Estaba como a quince estadios de Jerusalén@Juan 11:18|Era la aldea de María y de Marta@Juan 11:1|Allí Jesús llamó a Lázaro fuera del sepulcro@Juan 11:43|Allí María ungió los pies de Jesús@Juan 12:3|Jesús sacó a sus discípulos hasta allí antes de subir al cielo@Lucas 24:50
Lugar|Monte Carmelo|Monte Sinaí;Monte de los Olivos;Monte Moriah|Un monte donde se reunió todo Israel para ver quién era el Dios verdadero. ¿Cuál es?|Acab juntó allí a los profetas@1 Reyes 18:20|Los profetas de Baal clamaron desde la mañana hasta el mediodía@1 Reyes 18:26|Elías reparó el altar de Jehová que estaba arruinado@1 Reyes 18:30|Cayó fuego de Jehová y consumió el holocausto@1 Reyes 18:38|Elías subió a su cumbre y se postró en tierra@1 Reyes 18:42
Acontecimiento|La escalera de Jacob|La lucha de Jacob con el ángel;La bendición de Isaac;El encuentro en el pozo|Un hombre que dormía al aire libre con una piedra por cabecera. ¿Qué pasó?|Jacob salió de Beerseba hacia Harán@Génesis 28:10|Puso una piedra de cabecera y se acostó@Génesis 28:11|Soñó con una escala que llegaba al cielo@Génesis 28:12|Los ángeles de Dios subían y descendían por ella@Génesis 28:12|Llamó a aquel lugar Betel@Génesis 28:19
Acontecimiento|La resurrección de Lázaro|La hija de Jairo;El hijo de la viuda de Naín;Dorcas|Un amigo de Jesús que hacía cuatro días estaba en el sepulcro. ¿Qué pasó?|Su hermana dijo: «Señor, si hubieses estado aquí, mi hermano no fuera muerto»@Juan 11:21|Jesús lloró@Juan 11:35|Jesús mandó quitar la piedra@Juan 11:39|Jesús clamó a gran voz: «Lázaro, ven fuera»@Juan 11:43|Salió atadas las manos y los pies con vendas@Juan 11:44
`;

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
v|Romanos 6:23|«La paga del pecado es muerte…»|Romanos 6:23
p|Samuel|«Habla, que tu siervo oye»|1 Samuel 3:10
p|Abraham|Padre de muchedumbre de gentes|Génesis 17:5
p|Eliseo|Una doble porción del espíritu|2 Reyes 2:9
p|Esteban|Vio los cielos abiertos|Hechos 7:56
p|Bartimeo|El ciego junto al camino|Marcos 10:46
p|Felipe|El eunuco etíope|Hechos 8:38
l|Filemón|Pablo|Filemón 1:1
l|Judas|Judas, hermano de Jacobo|Judas 1:1
l|Eclesiastés|El Predicador, hijo de David|Eclesiastés 1:1
g|Silo|Ana pide un hijo|1 Samuel 1:9
g|Gilgal|Las doce piedras del Jordán|Josué 4:20
g|Betel|La escala de Jacob|Génesis 28:19
g|Emaús|Dos discípulos van a la aldea|Lucas 24:13
v|Mateo 6:33|«Buscad primeramente el reino de Dios y su justicia»|Mateo 6:33
v|Salmos 46:1|«Dios es nuestro amparo y fortaleza»|Salmos 46:1
v|Isaías 40:31|«Los que esperan a Jehová tendrán nuevas fuerzas»|Isaías 40:31
v|Romanos 8:28|«A los que a Dios aman, todas las cosas les ayudan a bien»|Romanos 8:28
v|Juan 1:1|«En el principio era el Verbo»|Juan 1:1
v|Mateo 28:20|«Yo estoy con vosotros todos los días»|Mateo 28:20
`;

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
    how:["Da vuelta 2 tarjetas: si van juntas, quedan","Menos movimientos y menos tiempo: más puntos","Elige la categoría o juega a la mezcla"],lv:["6 parejas","8 parejas","10 parejas"],cats:[["mix","Mezcla"],["p","Personajes"],["l","Libros"],["g","Lugares"],["v","Versículos"]]}  ,{id:"tesoro",t:"El tesoro escondido",s:"Cava y encuéntralo",d:"Un mapa, pocas palas y un cofre escondido. Cada respuesta correcta te dice si estás frío o caliente.",c:"#b8860b",c2:"#2e1c00",art:"chest",
    how:["Toca un lugar del mapa para cavar","Antes de cavar respondes una pregunta: si aciertas, la pala entra","Cada pozo te dice si el tesoro está cerca 🔥, a 2 pasos 🌡️ o lejos ❄️","Encuéntralo con palas de sobra para sumar más"],lv:["Mapa de 4×4 y 8 palas","Mapa de 5×5 y 9 palas","5×5, 8 palas y 14 s por pregunta"]},
  {id:"enigma",t:"El enigma de las Escrituras",s:"Descifra el nombre",d:"Un personaje escondido letra por letra. Tienes lámparas: cada letra equivocada apaga una.",c:"#6a3fb5",c2:"#1d0d45",art:"scroll",
    how:["4 enigmas por partida","Toca letras para descubrir el nombre","Cada letra que no está apaga una lámpara 🪔","Puedes pedir otra pista a cambio de una lámpara"],lv:["7 lámparas","6 lámparas","5 lámparas"]},
  {id:"viaje",t:"Viaje por la Biblia",s:"Del Génesis al Apocalipsis",d:"Recorre un mapa de 12 etapas por los seis bloques de la Biblia eligiendo tu camino.",c:"#2a9d8f",c2:"#0b3832",art:"map",
    how:["En cada etapa eliges camino","🏔️ Monte: pregunta difícil, avanzas 2","🌾 Valle: pregunta fácil, avanzas 1","Si fallas, gastas una provisión 🍞"],lv:["4 provisiones","3 provisiones","2 provisiones y 18 s por pregunta"]},
  {id:"error",t:"Encuentra el error",s:"Una palabra cambiada",d:"Versículos de la Reina-Valera 1909 con una palabra que no corresponde. Encuéntrala y corrígela.",c:"#e04e5a",c2:"#5c0d16",art:"error",
    how:["8 versículos por partida","Toca la palabra que está cambiada","Después elige la palabra correcta","Más rápido, más puntos"],lv:["40 s y 2 intentos","25 s y 1 intento","15 s y 1 intento"]},
  {id:"carrera",t:"Carrera contra el tiempo",s:"Dos opciones, a toda velocidad",d:"75 segundos, dos respuestas por pregunta y metas que te regalan tiempo.",c:"#ff8c1a",c2:"#5a2600",art:"race",
    how:["Cada acierto te hace avanzar","Cada 5 aciertos llegas a una meta y ganas segundos","Un error te quita 3 segundos","Las rachas multiplican los puntos ×2 y ×3"],lv:["Metas de +10 s","Metas de +8 s","Metas de +6 s y preguntas difíciles"]},
  {id:"libros",t:"Los 66 libros",s:"Conoce tu Biblia",d:"Testamentos, orden de los libros y qué libro viene después: tres rondas.",c:"#3a7bd5",c2:"#0d2559",art:"shelf",
    how:["Ronda 1: ¿Antiguo o Nuevo Testamento?","Ronda 2: ordena los libros como están en la Biblia","Ronda 3: ¿qué libro viene después?","50 puntos por acierto"],lv:["Libros seguidos y sin reloj","Más libros y con reloj","Libros salteados y reloj rápido"]},
  {id:"puertas",t:"Las puertas del conocimiento",s:"¿Arriesgas o guardas?",d:"Elige entre puertas de bronce, plata y oro. Llena tu bolsa y decide cuándo guardarla.",c:"#9b59b6",c2:"#2e0f3d",art:"doors",
    how:["Bronce: fácil (100) · Plata: media (200) · Oro: difícil (400)","Las rachas aumentan lo que ganas","Si fallas, pierdes una llave 🗝️ y la bolsa","Guarda la bolsa cuando quieras para no perderla"],lv:["6 salas","8 salas","10 salas y 16 s por pregunta"]},
  {id:"torneo",t:"Torneo bíblico",s:"Llave de 8 tribus",d:"Representa a una tribu de Israel y gana cuartos, semifinal y final.",c:"#c9a227",c2:"#3d2c00",art:"laurel",
    how:["Eliges tu tribu; las otras las maneja la app","Cada partido: 5 preguntas","Si empatan, muerte súbita","Antes de cada partido ves qué tan bien juega la app"],lv:["Rivales de 55 % a 75 %","Rivales de 63 % a 83 %","Rivales de 71 % a 91 %"]}];
const J_N10=10; /* los diez juegos de la 2.0; desde J_N10 en adelante, la expansión */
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
  jWk(); /* ranking semanal: empieza a contar desde el lunes */
  if(D.set&&D.set.mus===undefined)D.set.mus=1; /* música de fondo: activada para quien venía de antes */
  jInv();jMisToday();return D}
const jSt=g=>D.jst[g]||(D.jst[g]={n:0,best:0,ok:0,perf:0,win:0});

/* misiones diarias: 3 por día, las mismas todo el día (se eligen con la fecha) */
const J_MP=[
  {k:"play",n:2,t:"Juega 2 partidas",c:30},{k:"play",n:3,t:"Juega 3 partidas",c:40},
  {k:"ok",n:15,t:"Acierta 15 respuestas",c:35},{k:"ok",n:25,t:"Acierta 25 respuestas",c:50},
  {k:"streak",n:5,t:"Consigue una racha de 5 aciertos",c:40},{k:"stars",n:3,t:"Consigue 3 estrellas en un juego",c:50},
  {k:"var",n:3,t:"Juega 3 juegos distintos",c:45},
  ...["ordena","batalla","detective","memoria","torre","superv","quien","completa","vf","saber","tesoro","enigma","viaje","error","carrera","libros","puertas","torneo"].map(g=>({k:"g:"+g,n:1,t:"Juega a «"+(jG(g)?jG(g).t:g)+"»",c:30}))];
function jMisToday(){
  const t=todayS();if(D.mis&&D.mis.day===t&&Array.isArray(D.mis.l))return D.mis;
  const r=rng(hstr("mis"+t)),pick=[],kinds=new Set();
  for(const m of shuffle(J_MP,r)){const kk=m.k.startsWith("g:")?"g":m.k;if(kinds.has(kk))continue;kinds.add(kk);pick.push(m);if(pick.length===3)break}
  D.mis={day:t,l:pick.map(m=>({k:m.k,n:m.n,t:m.t,c:m.c,p:0,cl:0})),g:[],all:0};return D.mis}
/* misiones especiales: para siempre, una vez cada una */
const J_ESP=[
  {id:"diez",t:"Prueba los 10 juegos clásicos de la 2.0",c:150,p:()=>J_G.slice(0,J_N10).filter(g=>jSt(g.id).n>0).length,n:10},
  {id:"nuevos",t:"Prueba los 8 juegos nuevos",c:150,p:()=>J_G.slice(J_N10).filter(g=>jSt(g.id).n>0).length,n:8},
  {id:"camp",t:"Gana el Torneo bíblico",c:200,p:()=>Math.min(1,jSt("torneo").win),n:1},
  {id:"gira",t:"Gira las ruletas 10 veces",c:100,p:()=>Math.min(10,Object.values(D.rsp||{}).reduce((a,b)=>a+(+b||0),0)),n:10},
  {id:"chal3",t:"Cumple 3 desafíos de la ruleta",c:150,p:()=>Math.min(3,D.chW||0),n:3},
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
  let coins=Math.round(sc/25)+(o.stars||0)*5;const I=jInv(),mul=I.mul&&I.mul.n>0?I.mul.x:1;
  if(mul>1&&coins>0){coins*=mul;I.mul.n--;if(!I.mul.n)I.mul=null}D.coins+=coins;
  /* giros que se ganan jugando: 1 de tesoros cada 3 partidas; legendarios en hitos */
  const spins=[];D.gpr=(D.gpr||0)+1;if(D.gpr%3===0){I.sp.t++;spins.push("🎟️ +1 giro de tesoros")}
  if(!D.rlg||typeof D.rlg!=="object")D.rlg={};
  if(D.tower>=5&&!D.rlg.t5){D.rlg.t5=1;I.sp.l++;spins.push("🌟 +1 giro legendario (piso 5)")}
  if(D.tower>=10&&!D.rlg.t10){D.rlg.t10=1;I.sp.l++;spins.push("🌟 +1 giro legendario (cima de la Torre)")}
  const chal=jChalCheck(o);
  D.hist.unshift({g:o.g,ts:Date.now(),s:sc,ok:o.ok||0,bad:o.bad||0,t:Math.round(o.secs||0),st:o.stars||0});D.hist=D.hist.slice(0,30);
  /* misiones del día */
  const M=jMisToday(),done=[];if(!M.g.includes(o.g))M.g.push(o.g);
  M.l.forEach(m=>{if(m.p>=m.n)return;
    if(m.k==="play")m.p++;else if(m.k==="ok")m.p=Math.min(m.n,m.p+(o.ok||0));else if(m.k==="streak")m.p=Math.max(m.p,Math.min(m.n,o.best||0));
    else if(m.k==="stars"){if((o.stars||0)>=3)m.p=m.n}else if(m.k==="var")m.p=Math.min(m.n,M.g.length);else if(m.k==="g:"+o.g)m.p=1;
    if(m.p>=m.n)done.push(m)});
  const lv1=jLevel().n;for(let k=lv0+1;k<=lv1;k++)if(k%5===0&&!D.rlg["l"+k]){D.rlg["l"+k]=1;I.sp.l++;spins.push("🌟 +1 giro legendario (nivel "+k+")")}
  if(spins.length){D.phist.unshift({ts:Date.now(),w:"g",t:spins.join(", ").replace(/[🎟️🌟] ?/gu,"")});D.phist=D.phist.slice(0,40)}
  const meds=checkMedals(),cos=typeof jCosCheck==="function"?jCosCheck():[],ev=typeof jEvGain==="function"?jEvGain(o):null;sv(); /* 6.7.0: logros de la colección y fichas del evento */
  if(D.fr&&D.fr.length&&typeof frBeat==="function")setTimeout(()=>frBeat().catch(()=>{}),1500); /* los amigos ven el puntaje nuevo */
  return{xp:o.noPts?0:sc,coins,mul,lvUp:lv1>lv0?lv1:0,meds,done,recNew,spins,chal,cos,ev}}
function jClaim(m){if(m.cl||m.p<m.n)return 0;m.cl=1;D.coins+=m.c;D.pts+=50;
  const M=D.mis;let extra=0;if(!M.all&&M.l.every(x=>x.cl)){M.all=1;extra=50;D.coins+=extra;jInv().sp.c++}sv();return m.c+extra}

/* medallas nuevas (se suman a las de siempre) */
function J_MEDALS(){const bk=i=>(D.bk&&D.bk[i])||[0,0];return[
  {id:"j1win",e:"🏅",t:"Primera victoria",d:"Termina un juego con 3 estrellas",ok:()=>(D.hist||[]).some(h=>h.st>=3)},
  {id:"jvd7",e:"📖",t:"Lector fiel",d:"Lee el versículo del día 7 días seguidos",ok:()=>((D.vdl&&D.vdl.b)||0)>=7},
  {id:"jvd30",e:"🕯️",t:"La Palabra cada día",d:"Lee el versículo del día 30 días seguidos",ok:()=>((D.vdl&&D.vdl.b)||0)>=30},
  {id:"jreu1",e:"👥",t:"Anfitrión",d:"Dirige una reunión en el modo reunión",ok:()=>(D.reuN||0)>=1},
  {id:"jreu10",e:"⛪",t:"Guía del grupo",d:"Dirige 10 reuniones en el modo reunión",ok:()=>(D.reuN||0)>=10},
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
  {id:"jall",e:"🎮",t:"Jugador completo",d:"Juega los 10 juegos",ok:()=>D.jst&&J_G.slice(0,J_N10).every(g=>D.jst[g.id]&&D.jst[g.id].n>0)},
  {id:"jh1",e:"📖",t:"Primer capítulo",d:"Completa un capítulo del Camino de la Biblia",ok:()=>typeof jHisDone==="function"&&jHisDone(0)>=1},
  {id:"jh6",e:"🗺️",t:"Mitad del camino",d:"Completa 6 capítulos del Camino de la Biblia",ok:()=>typeof jHisDone==="function"&&jHisDone(0)>=6},
  {id:"jh12",e:"🌟",t:"Camino completo",d:"Completa los 12 capítulos, del Génesis al Apocalipsis",ok:()=>typeof jHisDone==="function"&&jHisDone(0)>=12},
  {id:"jhp1",e:"⭐",t:"Siguiendo sus pasos",d:"Completa un capítulo de Grandes personajes",ok:()=>typeof jHisDone==="function"&&jHisDone(1)>=1},
  {id:"jhp12",e:"🦁",t:"Nube de testigos",d:"Completa los 12 capítulos de Grandes personajes",ok:()=>typeof jHisDone==="function"&&jHisDone(1)>=12},
  {id:"jexp",e:"🌈",t:"Explorador",d:"Juega los 8 juegos nuevos",ok:()=>D.jst&&J_G.slice(J_N10).every(g=>D.jst[g.id]&&D.jst[g.id].n>0)},
  {id:"jtes",e:"🧰",t:"Buscador de tesoros",d:"Encuentra 3 tesoros escondidos",ok:()=>jSt("tesoro").win>=3},
  {id:"jvia",e:"🧭",t:"Peregrino",d:"Termina el Viaje por la Biblia",ok:()=>jSt("viaje").win>=1},
  {id:"jcamp",e:"🏆",t:"Campeón de las tribus",d:"Gana el Torneo bíblico",ok:()=>jSt("torneo").win>=1},
  {id:"jr1",e:"🎡",t:"Primer giro",d:"Gira cualquier ruleta",ok:()=>Object.keys(D.rsp||{}).length>0},
  {id:"jr25",e:"🍀",t:"Girador incansable",d:"Gira las ruletas 25 veces",ok:()=>Object.values(D.rsp||{}).reduce((a,b)=>a+(+b||0),0)>=25},
  {id:"jrl",e:"🌟",t:"Legendario",d:"Gira la ruleta legendaria",ok:()=>(D.rsp&&D.rsp.l||0)>=1},
  {id:"jch10",e:"🗝️",t:"Coleccionista de cofres",d:"Abre 10 cofres",ok:()=>(D.chO||0)>=10},
  ...J_BDG.map(b=>({id:"jb_"+b.id,e:b.e,t:b.t,d:"Insignia de la ruleta legendaria",ok:()=>!!(D.inv&&Array.isArray(D.inv.bdg)&&D.inv.bdg.includes(b.id))}))]}

/* copia de seguridad: campos nuevos (se validan al recuperar) */
const J_BK=["coins","hist","rec","fav","jst","msp","sv","tw","tower","memD","inv","phist","rd","rcd","chal","gpr","rsp","chO","chW","rlg","qxq","wk","his","cos","ev","vdl","reuN","reuCfg","lb"];
function jBkClean(o,R){
  const n=(v,max=1e8)=>Number.isFinite(+v)?Math.max(0,Math.min(max,Math.floor(+v))):0,gid=new Set(J_G.map(g=>g.id));
  R.coins=n(o.coins);R.tower=Math.min(10,n(o.tower));R.memD=n(o.memD,1e4);
  R.hist=Array.isArray(o.hist)?o.hist.filter(h=>h&&typeof h==="object"&&typeof h.g==="string"&&h.g.length<12).slice(0,30).map(h=>({g:h.g.replace(/[^a-z0-9]/gi,""),ts:n(h.ts,4e12),s:n(h.s,1e7),ok:n(h.ok,1e4),bad:n(h.bad,1e4),t:n(h.t,1e6),st:Math.min(3,n(h.st))})):[];
  R.rec={};if(o.rec&&typeof o.rec==="object")Object.keys(o.rec).filter(k=>k.length<12&&/^[a-z0-9]+$/i.test(k)).forEach(k=>R.rec[k]=n(o.rec[k],1e7));
  R.fav=Array.isArray(o.fav)?[...new Set(o.fav.filter(x=>gid.has(x)))]:[];
  R.jst={};if(o.jst&&typeof o.jst==="object")Object.keys(o.jst).filter(k=>k.length<12&&/^[a-z0-9]+$/i.test(k)).forEach(k=>{const s=o.jst[k]||{};R.jst[k]={n:n(s.n,1e6),best:n(s.best,1e4),ok:n(s.ok,1e7),perf:n(s.perf,1e6),win:n(s.win,1e6)}});
  R.msp={};if(o.msp&&typeof o.msp==="object")J_ESP.forEach(m=>{if(o.msp[m.id])R.msp[m.id]=1});
  R.sv=Array.isArray(o.sv)?o.sv.filter(x=>x&&typeof x==="object").slice(0,10).map(x=>({n:String(x.n||"").replace(/[\u0000-\u001f<>]/g,"").slice(0,14),ok:n(x.ok,1e4),s:n(x.s,1e7),d:/^\d{4}-\d{2}-\d{2}$/.test(x.d)?x.d:""})):[];
  R.tw={};if(o.tw&&typeof o.tw==="object")for(let f=1;f<=10;f++)if(o.tw[f])R.tw[f]=Math.min(3,n(o.tw[f]));
  /* ruletas e inventario */
  const dd=x=>/^\d{4}-\d{2}-\d{2}$/.test(x)?x:"",iv=o.inv&&typeof o.inv==="object"?o.inv:{},sp=iv.sp||{},cm=iv.com||{};
  R.inv={sp:{t:n(sp.t,999),c:n(sp.c,999),l:n(sp.l,999)},ch:[0,1,2,3].map(k=>n(Array.isArray(iv.ch)?iv.ch[k]:0,999)),com:{f:n(cm.f,999),t:n(cm.t,999),s:n(cm.s,999)},qx:n(iv.qx,999),
    mul:iv.mul&&n(iv.mul.n)>0?{x:Math.min(3,Math.max(2,n(iv.mul.x))),n:Math.min(30,n(iv.mul.n))}:null,bdg:Array.isArray(iv.bdg)?[...new Set(iv.bdg.filter(x=>J_BDG.some(b=>b.id===x)))]:[]};
  R.phist=Array.isArray(o.phist)?o.phist.filter(h=>h&&typeof h==="object").slice(0,40).map(h=>({ts:n(h.ts,4e12),w:String(h.w||"").replace(/[^a-z]/g,"").slice(0,5),t:String(h.t||"").replace(/[\u0000-\u001f<>]/g,"").slice(0,160)})):[];
  R.rd=dd(o.rd);R.rcd=dd(o.rcd);R.gpr=n(o.gpr,1e7);R.chO=n(o.chO,1e6);R.chW=n(o.chW,1e6);
  R.rsp={};if(o.rsp&&typeof o.rsp==="object")J_WH.forEach(w=>{if(o.rsp[w.id])R.rsp[w.id]=n(o.rsp[w.id],1e6)});
  R.rlg={};if(o.rlg&&typeof o.rlg==="object")Object.keys(o.rlg).filter(k=>/^(t5|t10|l\d{1,2})$/.test(k)).forEach(k=>R.rlg[k]=1);
  const C=o.chal,cg=C&&J_CHAL.find(x=>x.g===C.g&&x.k===C.k&&x.n===C.n);R.chal=cg?{g:cg.g,k:cg.k,n:cg.n,t:cg.t,rc:Math.min(250,n(C.rc)),rx:Math.min(300,n(C.rx)),ts:n(C.ts,4e12)}:null;
  R.qxq=typeof o.qxq==="string"&&/^[a-z0-9]{1,12}$/.test(o.qxq)?o.qxq:"";
  R.wk=o.wk&&typeof o.wk==="object"&&dd(o.wk.id)?{id:o.wk.id,b:n(o.wk.b,1e9)}:null;
  R.his={};if(o.his&&typeof o.his==="object")Object.keys(o.his).filter(k=>/^([0-9]|1[0-9]|2[0-3])-[012]$/.test(k)) /* 0-11 Camino de la Biblia, 12-23 Grandes personajes */.forEach(k=>{const v=n(o.his[k],3);if(v)R.his[k]=v});
  /* 6.7.0 · colección y evento */
  const cs=o.cos&&typeof o.cos==="object"?o.cos:{},idl=(l,L)=>Array.isArray(l)?[...new Set(l.filter(x=>L.some(i=>i.id===x)))]:[];
  R.cos={a:idl(cs.a,J_AVT),f:idl(cs.f,J_FRM),av:"",fr:""};if(R.cos.a.includes(cs.av))R.cos.av=cs.av;if(R.cos.f.includes(cs.fr))R.cos.fr=cs.fr;
  R.ev=o.ev&&typeof o.ev==="object"&&/^((nav|pas|pen)-\d{4}|mes-\d{4}-\d{1,2})$/.test(o.ev.id)?{id:o.ev.id,p:n(o.ev.p,999),cl:[0,1,2,3].map(k=>Array.isArray(o.ev.cl)&&o.ev.cl[k]?1:0)}:null
  /* 6.9.0: racha del versículo del día y modo reunión */
  const vd=o.vdl&&typeof o.vdl==="object"?o.vdl:{};R.vdl={d:/^\d{4}-\d{2}-\d{2}$/.test(vd.d)?vd.d:"",n:n(vd.n,1e5),b:n(vd.b,1e5),t:n(vd.t,1e6)};R.vdl.b=Math.max(R.vdl.b,R.vdl.n);
  R.lb={};if(o.lb&&typeof o.lb==="object"&&!Array.isArray(o.lb))Object.keys(o.lb).forEach(k=>{const v=o.lb[k];if(B2I[k]!==undefined&&Array.isArray(v)){const t=n(v[1],1e7),c=Math.min(n(v[0],1e7),t);if(t)R.lb[k]=[c,t]}}); /* 6.10.0 */
  R.reuN=n(o.reuN,1e6);const rc=o.reuCfg&&typeof o.reuCfg==="object"?o.reuCfg:{};
  R.reuCfg={nT:Math.min(6,Math.max(2,n(rc.nT)||2)),names:Array.isArray(rc.names)?rc.names.slice(0,6).map(x=>String(x||"").replace(/[\u0000-\u001f<>]/g,"").slice(0,16)):[],rd:n(rc.rd,10)||5,lv:/^(mix|[012])$/.test(rc.lv)?rc.lv:"mix",
    f:/^(all|at|nt|b[0-5])$/.test(rc.f)?rc.f:"all",tm:[0,20,30,45].includes(+rc.tm)?+rc.tm:0,reb:rc.reb===0?0:1,tv:rc.tv?1:0}}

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
  case"chest":return S(g("w","#a8682c","#5a3210",1),`<path d="M20 52c0-16 18-24 40-24s40 8 40 24z" fill="url(#${u}w)" stroke="#3a1d05" stroke-width="3"/><rect x="20" y="52" width="80" height="44" rx="4" fill="url(#${u}w)" stroke="#3a1d05" stroke-width="3"/><path d="M20 66h80M42 30v66M78 30v66" stroke="${G}" stroke-width="6"/><rect x="52" y="58" width="16" height="18" rx="3" fill="${H}" stroke="#7a4a00" stroke-width="2"/><circle cx="60" cy="66" r="3" fill="#3a1d05"/><path d="M30 24l4-8 4 8M88 22l3-7 3 7" stroke="#fff3c4" stroke-width="2" fill="none"/>`);
  case"scroll":return S(g("p","#fff8e6","#e8d2a0",1),`<rect x="28" y="24" width="64" height="72" fill="url(#${u}p)" stroke="#8a5a20" stroke-width="3"/><rect x="20" y="16" width="80" height="14" rx="7" fill="${G}" stroke="#7a4a00" stroke-width="3"/><rect x="20" y="90" width="80" height="14" rx="7" fill="${G}" stroke="#7a4a00" stroke-width="3"/><text x="60" y="72" font-size="34" font-weight="700" text-anchor="middle" fill="#5b2f9e" font-family="serif">?</text><path d="M38 42h44M38 50h30" stroke="#b08a50" stroke-width="3" stroke-linecap="round"/>`);
  case"map":return S(g("m","#f3e3b8","#d6b77a",1),`<path d="M16 30l28-8 32 8 28-8v68l-28 8-32-8-28 8z" fill="url(#${u}m)" stroke="#7a5420" stroke-width="3" stroke-linejoin="round"/><path d="M44 22v68M76 30v68" stroke="#b9975a" stroke-width="2"/><path d="M26 82c10-10 18-4 26-14s16-18 24-10 12-6 20-18" fill="none" stroke="#c0392b" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round"/><path d="M90 34l8 8M98 34l-8 8" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="82" r="5" fill="${H}" stroke="#7a4a00" stroke-width="2"/>`);
  case"error":return S("",`<rect x="18" y="30" width="84" height="60" rx="8" fill="#fffaf0" stroke="#a86d07" stroke-width="3"/><path d="M28 48h18M52 48h22M80 48h12M28 62h30M64 62h28M28 76h22" stroke="#b9a37a" stroke-width="4" stroke-linecap="round"/><rect x="60" y="68" width="34" height="16" rx="5" fill="#ffd6da" stroke="#d93a40" stroke-width="2.5"/><circle cx="84" cy="34" r="16" fill="#e04e5a" stroke="#fff" stroke-width="3"/><path d="M78 28l12 12M90 28l-12 12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`);
  case"race":return S("",`<circle cx="60" cy="64" r="36" fill="#fffaf0" stroke="${G}" stroke-width="8"/><circle cx="60" cy="64" r="36" fill="none" stroke="#7a4a00" stroke-width="2"/><rect x="52" y="16" width="16" height="10" rx="3" fill="${H}" stroke="#7a4a00" stroke-width="2"/><path d="M60 64V40M60 64l16 10" stroke="#3a1d05" stroke-width="5" stroke-linecap="round"/><path d="M8 50h16M4 64h18M8 78h16" stroke="#ff8c1a" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="64" r="4" fill="#ff8c1a"/>`);
  case"shelf":return S("",[["#d93a40",20,26],["#2f6fe0",34,20],["#127850",48,30],["#f2b01e",62,22],["#8b47d9",76,28],["#bf521a",90,24]].map(([c,x,y])=>`<rect x="${x}" y="${y}" width="12" height="${84-y}" rx="2" fill="${c}" stroke="#fff" stroke-width="1.5"/><path d="M${x+3} ${y+10}h6M${x+3} ${80-6}h6" stroke="#ffe08a" stroke-width="2"/>`).join("")+`<rect x="12" y="84" width="96" height="10" rx="3" fill="${G}" stroke="#7a4a00" stroke-width="2"/><text x="60" y="112" font-size="16" font-weight="800" text-anchor="middle" fill="#ffe08a" stroke="#3a1d05" stroke-width=".8">66</text>`);
  case"doors":return S("",[["#c27a3a",14],["#a9b8cc",44],["#f2b01e",74]].map(([c,x],i)=>`<path d="M${x} 98V42a16 16 0 0 1 32 0v56z" fill="${c}" stroke="#2e0f3d" stroke-width="3"/><path d="M${x+6} 98V46a10 10 0 0 1 20 0v52" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><circle cx="${x+24}" cy="72" r="2.6" fill="#2e0f3d"/>${i===2?`<path d="M${x+16} 24l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#fff6d2"/>`:""}`).join(""));
  case"laurel":return S("",`<path d="M60 102C30 96 18 70 22 42M60 102c30-6 42-32 38-60" fill="none" stroke="#3a7d32" stroke-width="4"/>${[0,1,2,3,4].map(i=>`<ellipse cx="${24+i*2}" cy="${88-i*12}" rx="9" ry="4.5" fill="#5bae4c" transform="rotate(${-40-i*8} ${24+i*2} ${88-i*12})"/><ellipse cx="${96-i*2}" cy="${88-i*12}" rx="9" ry="4.5" fill="#5bae4c" transform="rotate(${40+i*8} ${96-i*2} ${88-i*12})"/>`).join("")}<path d="M42 34h36v10c0 14-8 22-18 24-10-2-18-10-18-24z" fill="${G}" stroke="#7a4a00" stroke-width="3"/><rect x="54" y="68" width="12" height="10" fill="${H}"/><rect x="46" y="78" width="28" height="8" rx="2" fill="${G}" stroke="#7a4a00" stroke-width="2"/>`);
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
const J_MORE=["daily","rl","onl","reu","duel","rt","kd","lib","esc","rush","az","rev","mix"];

/* ---------- inicio ---------- */
function jHomeV6(){ /* el inicio de la 6.x: queda por si se quiere volver (ver jHome en u-inicio.js) */
  stopAll();jProg();
  const me=D.name||"Jugador",L=jLevel(),M=jMisToday(),md=M.l.filter(m=>m.p>=m.n).length,toClaim=M.l.filter(m=>m.p>=m.n&&!m.cl).length;
  const rec=J_G[(hstr("rec"+todayS())>>>0)%J_G.length];
  const last=(D.hist||[])[0],lg=last&&jG(last.g);
  const cont=D.tower>0&&D.tower<10?{t:"Torre del Conocimiento",s:"Sigue en el piso "+(D.tower+1)+(D.tower+1===5||D.tower+1===10?" · ¡jefe!":""),g:"torre"}:lg&&lg.id!==rec.id?{t:lg.t,s:"Tu última partida: "+last.s.toLocaleString("es")+" puntos",g:lg.id}:null;
  const meds=MEDALS.filter(m=>D.medals[m.id]).sort((a,b)=>String(D.medals[b.id]).localeCompare(String(D.medals[a.id]))).slice(0,3);
  view(`<header class="jtop"><button class="ibtn mnu" id="mnu" aria-label="Abrir el menú">${ico("menu")}</button>
    <button type="button" class="jme" id="jme" aria-label="Mi perfil: ${esc(me)}, nivel ${L.n}"><span class="${avCls(jMyPic())}${jMyFr()}" style="--avc:${avc(me)}">${avIn(me,jMyPic())}</span><span class="jmn"><b>${esc(me)}</b><small>Nivel ${L.n}</small><span class="jxp"><i style="width:${L.pct}%"></i></span><small class="jxt">${L.cur.toLocaleString("es")} / ${L.need.toLocaleString("es")}</small></span></button>
    ${jCoins()}<button class="ibtn" id="pers" aria-label="Configuración">${ico("gear")}</button></header>
  <section class="jhero">${jScene("#1b2c76","#070d2e",200)}<div class="jhi">${jArt("book","jhb")}<h1 class="jtt"><span>Trivia</span> <span>Bíblica</span></h1><p class="jrib">Aprende · Juega · Crece en la fe</p></div></section>
  ${jVodCard()}
  <button type="button" class="jmis" id="jmis"><span class="jmi" aria-hidden="true">📅</span><span><b>Misiones diarias</b><small>${toClaim?`¡${toClaim} recompensa${toClaim>1?"s":""} para reclamar!`:md+" de 3 completadas"}</small></span><span class="jpr" aria-hidden="true"><i style="width:${Math.round(md/3*100)}%"></i></span><span class="jchev" aria-hidden="true">›</span></button>
  <section class="jrec" style="--gc:${rec.c};--gc2:${rec.c2}">${jScene(rec.c,rec.c2,150)}${jArt(rec.art,"jra")}<div class="jrt"><small>Desafío recomendado</small><b>${rec.t}</b><button type="button" class="btn gold sm" id="jrp">Jugar ahora ${ico("play")}</button></div></section>
  <button type="button" class="jwhc jhome" id="jhis"><span class="jwm jhm2" aria-hidden="true">📖</span><span class="jwx"><small>Modo historia</small><b>Camino de la Biblia y Grandes personajes</b><small>${jHisDone(0)}/12 del Génesis al Apocalipsis · ${jHisDone(1)}/12 grandes personajes</small></span><span class="jchev" aria-hidden="true">›</span></button>
  <button type="button" class="jwhc" id="jwhc"><span class="jwm">${jWheelSVG(J_WH[0].segs,{id:"jwmi",ptr:"jpmi",label:"Ruletas"})}</span><span class="jwx"><small>Ruletas de premios</small><b>${jSpinsOf("d")?"¡Tu giro diario te espera!":"Ruletas y premios"}</b><small>${(n=>n===1?"1 giro guardado":n+" giros guardados")(["t","c","l"].map(k=>jSpinsOf(k)).reduce((a,b)=>a+b,0))} · 🎒 inventario</small></span><span class="jchev" aria-hidden="true">›</span></button>
  ${jEvCard()}
  ${jRunCard()}
  ${jReuCard()}
  ${cont?`<button type="button" class="jcont" id="jcont" style="--gc:${jG(cont.g).c};--gc2:${jG(cont.g).c2}">${jArt(jG(cont.g).art,"jca")}<span><small>Continuar</small><b>${cont.t}</b><small>${cont.s}</small></span><span class="jchev" aria-hidden="true">›</span></button>`:""}
  <button type="button" class="jwhc jhome jreuc" id="jreuc"><span class="jwm jhm2" aria-hidden="true">👥</span><span class="jwx"><small>Modo reunión ${D.reuN?"":'<span class="jnew">NUEVO</span>'}</small><b>Para jugar en grupo</b><small>De 2 a 6 equipos en un celular o en la tele, con marcador grande</small></span><span class="jchev" aria-hidden="true">›</span></button>
  <h2 class="h2">Nuestros juegos <button type="button" class="lnk" id="allg">Ver todos</button></h2>
  <div class="jgrid">${J_G.slice(0,J_N10).map(g=>`<button type="button" class="jcard" data-g="${g.id}" style="--gc:${g.c};--gc2:${g.c2}">${jArt(g.art)}<b>${g.t}</b></button>`).join("")}
    <button type="button" class="jcard" data-m="rl" style="--gc:#c2308f;--gc2:#4a0d35"><span class="jart jwh">${miniWheel()}</span><b>Ruleta de coronas</b></button>
    <button type="button" class="jcard" data-m="onl" style="--gc:#127850;--gc2:#06301f"><span class="jart jgl">${ico("globe")}</span><b>Con amigos en línea</b></button></div>
  <h2 class="h2">Juegos nuevos <span class="jnew">NUEVO</span></h2>
  <div class="jgrid">${J_G.slice(J_N10).map(g=>`<button type="button" class="jcard" data-g="${g.id}" style="--gc:${g.c};--gc2:${g.c2}">${jArt(g.art)}<b>${g.t}</b></button>`).join("")}</div>
  <h2 class="h2">Más formas de jugar</h2>
  <div class="jmore">${J_MORE.filter(id=>!["rl","onl","reu"].includes(id)).map(qItem).filter(Boolean).map(m=>`<button type="button" class="jch" data-m="${m.id}" style="--tc:${m.c}"><span class="qi">${ico(m.i)}</span><span>${m.s}</span></button>`).join("")}</div>
  ${meds.length?`<h2 class="h2">Últimos logros <button type="button" class="lnk" id="allmed">Ver todos</button></h2><div class="jlog">${meds.map(m=>`<div class="jlg"><i aria-hidden="true">${m.e}</i><b>${m.t}</b></div>`).join("")}</div>`:""}
  <p class="hlp"><button type="button" id="hlp" class="lnk">❓ Cómo jugar</button></p>`,"home");
  $("#mnu").onclick=drawer;$("#pers").onclick=()=>{Snd.play("click");settings("ap")};$("#jme").onclick=()=>{Snd.play("click");stats()};
  $("#jmis").onclick=()=>{Snd.play("click");jMissions()};$("#jhis").onclick=()=>{Snd.play("click");jHistoria()};$("#jreuc").onclick=()=>{Snd.play("click");jReunion()};$("#jwhc").onclick=()=>{Snd.play("click");jWheels(jSpinsOf("d")?"d":J_WSEL)};$("#jevc").onclick=()=>{Snd.play("click");jEvento()};$("#jrp").onclick=()=>{Snd.play("click");jCover(rec.id)};
  jRunBind();jReuBind();jVodBind();
  if($("#jcont"))$("#jcont").onclick=()=>{Snd.play("click");cont.g==="torre"?jTower():jCover(cont.g)};
  $("#allg").onclick=()=>{Snd.play("click");modos()};if($("#allmed"))$("#allmed").onclick=()=>{Snd.play("click");stats()};
  $$(".jcard[data-g]").forEach(b=>b.onclick=()=>{Snd.play("click");jCover(b.dataset.g)});
  $$("[data-m]").forEach(b=>b.onclick=()=>{const m=qItem(b.dataset.m);if(m)m.go()});
  $("#hlp").onclick=help}

/* ---------- pantalla «Jugar»: los diez juegos y las otras formas de jugar ---------- */
function jGames(){
  if(VIEW!=="modes")pushView();jProg();
  const fav=D.fav||[],tab=typeof J_GTAB==="string"?J_GTAB:"all",inTab=g=>tab==="all"||(tab==="new")===(J_G.indexOf(g)>=J_N10);
  const list=[...J_G.filter(g=>fav.includes(g.id)),...J_G.filter(g=>!fav.includes(g.id))].filter(inTab);
  view(`<h1 class="h1">Juegos</h1><p class="sub">Dieciocho formas de recorrer la Biblia${fav.length?" · tus favoritos primero":""}</p>
  <div class="ntabs ntabs-c" role="tablist" aria-label="Qué juegos mostrar">${[["all","Todos"],["cla","Clásicos"],["new","Nuevos"]].map(([k,t])=>`<button type="button" role="tab" data-t="${k}" aria-selected="${tab===k}" class="${tab===k?"on":""}">${t}</button>`).join("")}</div>
  <div class="jlist">${list.map((g,i)=>{const r=D.rec[g.id]||0,n=jSt(g.id).n;return`<button type="button" class="jrow" data-g="${g.id}" style="--gc:${g.c};--gc2:${g.c2};--i:${i}"><span class="jrb">${jArt(g.art)}</span><span class="jrx"><b>${fav.includes(g.id)?"♥ ":""}${g.t}</b><small>${g.s}</small><small class="jrr${!r&&!n?" jrn":""}">${r?"🏆 Récord: "+r.toLocaleString("es")+" pts":n?"Jugado "+n+" vez"+(n>1?"es":""):"¡Nuevo!"}</small></span><span class="jchev" aria-hidden="true">›</span></button>`}).join("")}</div>
  <h2 class="h2">Más formas de jugar</h2><div class="tiles">${J_MORE.map(id=>MODES.find(m=>m.id===id)).filter(Boolean).map(modeTile).join("")}</div>`,"modes");
  tintTiles();bindModes(A);$$(".jrow").forEach(b=>b.onclick=()=>{Snd.play("click");jCover(b.dataset.g)});frPaint();
  $$(".ntabs-c button").forEach(b=>b.onclick=()=>{if(b.dataset.t===tab)return;Snd.play("click");J_GTAB=b.dataset.t;jGames()})}
var J_GTAB="all"; /* 6.11.0: pestañas de la pantalla Jugar */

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
  ${D.chal&&D.chal.g===id?`<section class="card jchal"><b>⚔️ Desafío activo</b><p>${esc(D.chal.t)}</p><small>Premio: ${D.chal.rc} monedas y ${D.chal.rx} XP</small></section>`:""}
  ${md}${lv}${cat}${tema}${extra}
  <button type="button" class="btn gold jgo" id="jgo">Comenzar juego ${ico("play")}</button>
  ${id==="carrera"||id==="torneo"?`<button type="button" class="btn jonl" id="jonl">🌐 Jugar en línea con amigos</button><p class="sub" style="text-align:center">${id==="carrera"?"Todos corren al mismo tiempo con las mismas preguntas y ven a los demás en la pista.":"Torneo de 3 rondas con las mismas preguntas para todos y podio al final."}</p>`:""}`,"cover");
  jBindBack(()=>{if(history.state&&history.state.tb)history.back();else goHome()});
  $("#jfav").onclick=()=>{const i=D.fav.indexOf(id);if(i<0)D.fav.push(id);else D.fav.splice(i,1);sv();Snd.play("click");toast(i<0?"Agregado a favoritos ♥":"Quitado de favoritos");jCover(id)};
  $$("[data-lv]").forEach(b=>b.onclick=()=>{sel.lv=+b.dataset.lv;Snd.play("click");jCover(id)});
  $$("[data-md]").forEach(b=>b.onclick=()=>{sel.md=+b.dataset.md;Snd.play("click");jCover(id)});
  $$("[data-cat]").forEach(b=>b.onclick=()=>{sel.cat=b.dataset.cat;Snd.play("click");jCover(id)});
  $$(".pill[data-f]").forEach(b=>b.onclick=()=>{F=+b.dataset.f;Snd.play("click");jCover(id)});
  $("#jgo").onclick=()=>{Snd.play("click");jStart(id)};
  if($("#jonl"))$("#jonl").onclick=()=>{Snd.play("click");MODE=id==="carrera"?"k":"w";lobby()}}
function jStart(id){
  const s=J_SEL,lv=s.lv;jRunClear();
  if(id==="saber")startGame(pool(lv),String(lv),{jg:"saber",t0:Date.now()});
  else if(id==="quien")jWho(lv);
  else if(id==="completa")jCompleta(s.md,lv);
  else if(id==="vf")jTF(lv);
  else if(id==="ordena")jOrd(lv);
  else if(id==="batalla")jBat(lv);
  else if(id==="detective")jDet(lv);
  else if(id==="memoria")jMem(lv,s.cat);
  else if(id==="tesoro")jTes(lv);else if(id==="enigma")jEni(lv);else if(id==="viaje")jVia(lv);else if(id==="error")jErr(lv);
  else if(id==="carrera")jCar(lv);else if(id==="libros")jLib(lv);else if(id==="puertas")jPue(lv);else if(id==="torneo")jTor(lv);
  else if(id==="superv"){const x=$("#jx1"),four=!!(x&&x.checked&&D.coins>=30);if(four){D.coins-=30;sv()}jSurv(four?4:3)}}

/* ---------- resultados (para los juegos nuevos) ---------- */
function jRewards(a){
  return`<div class="jrw">${a.xp?`<span class="chip new">✨ +${a.xp.toLocaleString("es")} XP</span>`:""}<span class="chip new">${jArt("coin")} +${a.coins} monedas</span>${a.mul>1?`<span class="chip new">✖️ Monedas ×${a.mul}</span>`:""}${a.ev?`<span class="chip new jevch">${a.ev.e} +${a.ev.n} ${a.ev.tn}${a.ev.ready?" · 🎁 premio listo":""}</span>`:""}${(a.cos||[]).map(x=>`<span class="chip new">${x}</span>`).join("")}${(a.spins||[]).map(x=>`<span class="chip new">${x}</span>`).join("")}${a.chal?`<span class="chip new">⚔️ ¡Desafío cumplido! +${a.chal.rc} monedas y +${a.chal.rx} XP</span>`:""}${a.lvUp?`<span class="chip new">⬆️ ¡Subiste al nivel ${a.lvUp}!</span>`:""}${a.recNew?'<span class="chip new">🏆 ¡Nuevo récord!</span>':""}${a.meds.map(m=>`<span class="chip new">${m.e} ${m.t}</span>`).join("")}${a.done.map(m=>`<span class="chip new">📅 Misión cumplida: ${m.t}</span>`).join("")}</div>`}
function jResult(o){
  jRunClear(); /* la partida terminó: ya no hay nada que retomar */
  const a=jAward(o),g=jG(o.g),st=o.stars||0,ttl=st>=3?"¡Excelente!":st===2?"¡Muy bien!":st===1?"¡Buen intento!":"¡Sigue practicando!";
  view(`<div class="jres" style="--gc:${g.c};--gc2:${g.c2}">${jScene(g.c,g.c2,240)}
  <div class="jrb2"><h1 class="jban">${ttl}</h1><div class="stars" aria-label="${st} de 3 estrellas">${[0,1,2].map(i=>`<span class="${i<st?"on":""}" style="animation-delay:${.3+i*.2}s">${starArt()}</span>`).join("")}</div>
  <p class="jsl">Tu puntaje</p><div class="score" id="scn">0</div>${o.msg?`<p class="msg">${o.msg}</p>`:""}</div></div>
  <section class="card jsum"><div><span>✅ Correctas</span><b>${o.ok||0}</b></div><div><span>❌ Incorrectas</span><b>${o.bad||0}</b></div><div><span>⏱️ Tiempo</span><b>${jFmt(o.secs)}</b></div><div><span>🔥 Mejor racha</span><b>${o.best||0}</b></div>${o.rows||""}</section>
  ${o.online?'<div class="card rkc" id="rk" aria-live="polite"></div>':""}${jRewards(a)}${o.extra||""}
  <div class="two jrbt"><button class="btn gold" id="again">${ico("refresh")}${o.online?"Volver a la sala":"Volver a jugar"}</button><button class="btn green" id="shr">📣 Compartir</button></div>
  <button class="btn ghost" id="hm">Inicio</button>`,"result");
  countUp($("#scn"),Math.round(o.score||0));if(o.online&&typeof updRank==="function")updRank();
  if(st>=2){confetti();Snd.play("win")}else Snd.play(st?"ok":"lose");
  $("#again").onclick=()=>{Snd.play("click");o.again()};
  $("#shr").onclick=()=>shareTxt(`✝️ Trivia Bíblica · ${g.t}\n${"⭐".repeat(st)}${"☆".repeat(3-st)} ${Math.round(o.score||0)} puntos · ${o.ok||0} correctas\n${APPURL}`);
  $("#hm").onclick=goHome}

/* el motor de siempre terminó una partida: se suman nivel, monedas y misiones, y se muestran en su pantalla */
const J_MODEG={"0":"saber","1":"saber","2":"saber",who:"quien",cloze:"completa",tf:"vf",tower:"torre",surv:"superv",hist:"historia"};
function tb2End(g,x){
  try{
    jProg();const n=g.mode==="rush"||g.mode==="surv"?g.res.length:g.n,id=g.czr?"completa":J_MODEG[g.mode]||g.mode,secs=g.t0?(Date.now()-g.t0)/1000:0;
    let extra="",tw=null;
    if(g.mode==="tower")tw=jTowerEnd(g);
    let hs=null;if(g.mode==="hist")hs=jHisEnd(g);
    if(g.mode==="surv")extra+=jSurvEnd(g);
    const a=jAward({g:id,score:g.pts,ok:g.ok,bad:n-g.ok,secs,best:g.best,stars:x.stars,noPts:1,noGames:1,bestRun:g.mode==="surv"?g.ok:0});
    const box=$(".res");if(!box)return;
    box.insertAdjacentHTML("beforeend",`${tw?tw.html:""}${hs?hs.html:""}${extra}<div class="card jsum jsm"><div><span>⏱️ Tiempo</span><b>${jFmt(secs)}</b></div><div><span>❌ Incorrectas</span><b>${n-g.ok}</b></div></div>${jRewards(a)}`);
    if(tw){const ag=$("#again");if(ag){ag.textContent=tw.next?"Subir al piso "+tw.next:"Reintentar el piso";ag.onclick=()=>jFloor(tw.next||g.tw)}
      const b=document.createElement("button");b.className="btn ghost";b.textContent="🏰 Ver la torre";b.onclick=()=>jTower();$("#hm").before(b)}
    if(hs){const ag=$("#again"),n=hs.next;if(ag){ag.textContent=!n?"📖 Ver el camino":n.c===g.hs.c&&n.s===g.hs.s?"Reintentar la etapa":n.c!==g.hs.c?"Siguiente capítulo":"Siguiente etapa";ag.onclick=()=>n?jHisPlay(n.c,n.s):jHistoria(jHisPt(g.hs.c))}
      const b=document.createElement("button");b.className="btn ghost";b.textContent="📖 Ver el camino";b.onclick=()=>jHistoria(jHisPt(g.hs.c));$("#hm").before(b)}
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
  return`<section class="card jpf"><button type="button" class="${avCls(jMyPic())}${jMyFr()} jpa" id="jpav" style="--avc:${avc(me)}" aria-label="Cambiar mi foto">${avIn(me,jMyPic())}</button>
    <div class="jpn"><b>${esc(me)}</b><small>${rk.e} ${rk.n}</small><small>Nivel <b>${L.n}</b> · ${L.cur.toLocaleString("es")} / ${L.need.toLocaleString("es")} XP</small><span class="jxp"><i style="width:${L.pct}%"></i></span></div></section>
  <div class="stats3"><div class="st3"><b>${jArt("coin")} ${D.coins.toLocaleString("es")}</b><span>Monedas</span></div><div class="st3"><b>🏅 ${got}</b><span>Insignias</span></div><div class="st3"><b>${acc}%</b><span>Precisión</span></div></div>
  <button type="button" class="btn gold jpvit" id="jpvit">🏆 Vitrina de trofeos <small>${got} medallas</small></button>
  <button type="button" class="btn ghost jpvit" id="jpcol">🎭 Avatares y marcos <small>${jCos().a.length+jCos().f.length} de ${J_AVT.length+J_FRM.length}</small></button>
  <button type="button" class="btn ghost jpvit" id="jprk">📊 Ranking semanal con amigos <small>${jWkPts().toLocaleString("es")} XP esta semana</small></button>
  <div class="two jpbt"><button type="button" class="btn ghost sm" id="jpinv">🎒 Inventario</button><button type="button" class="btn ghost sm" id="jpwh">🎡 Ruletas</button></div>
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
  const O=J_O,R=O.rounds[O.i];R.pl=[];R.t0=Date.now();jRunSave("ordena");
  const paint=()=>{
    const done=R.pl.length===O.k;
    $("#oslots").innerHTML=R.ev.map((_,j)=>{const e=R.pl[j];return`<li class="oslot${e!==undefined?" fill":""}"><span class="onum">${j+1}</span>${e!==undefined?`<button type="button" class="ocard${jCsz(R.ev[e].t)}" data-back="${j}" aria-label="${j+1}: ${esc(R.ev[e].t)}. Tocar para sacarla"><span>${esc(R.ev[e].t)}</span></button>`:`<span class="oempty"><b>${j+1}</b>${j===R.pl.length?"Toca una carta de abajo":""}</span>`}</li>`}).join("");
    $("#opool").innerHTML=R.sh.map(e=>R.pl.includes(e)?"":`<button type="button" class="ocard${jCsz(R.ev[e].t)}" data-e="${e}"><span>${esc(R.ev[e].t)}</span></button>`).join("");
    $("#ochk").disabled=!done;
    $$("#opool [data-e]").forEach(b=>b.onclick=()=>{R.pl.push(+b.dataset.e);Snd.play("click");paint()});
    $$("#oslots [data-back]").forEach(b=>b.onclick=()=>{R.pl.splice(+b.dataset.back,1);Snd.play("click");paint()});};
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
  jRunSave("batalla");const B=J_B,R=B.bs[B.i],b=R.b;
  view(`<div class="jvs" style="--ca:${b.ca};--cb:${b.cb}">${jScene("#3b1a4a","#12061c",300)}<p class="jvsr">Batalla ${B.i+1} de 3</p>
  <div class="jvsp"><div class="jvc a"><span class="jsh">${esc(b.a[0])}</span><b>${esc(b.a)}</b></div><span class="jvx">VS</span><div class="jvc b"><span class="jsh">${esc(b.b[0])}</span><b>${esc(b.b)}</b></div></div>
  <p class="jvsn">No es una pelea: es saber a cuál de los dos se refiere cada dato.</p></div>
  <button class="btn gold" id="jbgo">¡Que empiece! ${ico("play")}</button><button class="btn ghost" id="ex">Pausa</button>`,"play");
  Snd.play("click");$("#jbgo").onclick=()=>{B.j=0;jBatQ()};$("#ex").onclick=()=>jPause(jBatIntro,"batalla")}
function jBatQ(){
  jRunSave("batalla",1);const B=J_B,R=B.bs[B.i],b=R.b,q=R.qs[B.j];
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
  jRunSave("batalla",1); /* ya respondida: si se cierra ahora, al volver solo se avanza */
  const name=q.w==="A"?b.a:b.b,vi=verseInfo({r:q.r}),lastQ=B.j+1>=R.qs.length,last=lastQ&&B.i+1>=B.bs.length;
  showSheet({good,title:good?`¡Correcto! <b>+${gain}</b>`:w?"Era "+esc(name):"¡Se acabó el tiempo!",
    note:`<b>${esc(name)}</b> · ${esc(q.r)}<span class="jvb" data-ntv="${esc(vi.label)}">${vi.text?`<i class="jvt">«${esc(vi.text)}» <small>(RV 1909)</small></i>`:""}</span>`,auto:false,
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
  jRunSave("detective",1);const Dd=J_D,C=Dd.cs[Dd.i],c=C.c,n=Dd.n,timed=Dd.lv===2;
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
  jRunSave("detective",1);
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
/* dorso de las cartas: medallón dorado con una Biblia abierta y rayos de luz (en vez de la cruz sola) */
const J_CB='<svg class="jcbe" viewBox="0 0 60 60" aria-hidden="true" focusable="false">'+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return`<path d="M${(30+Math.cos(a)*21).toFixed(1)} ${(30+Math.sin(a)*21).toFixed(1)}L${(30+Math.cos(a)*28).toFixed(1)} ${(30+Math.sin(a)*28).toFixed(1)}" stroke="#f6c350" stroke-width="${i%3?1.2:2.2}" stroke-linecap="round" opacity="${i%3?.55:.9}"/>`}).join("")+'<circle cx="30" cy="30" r="18" fill="#f2b01e" stroke="#fff3c4" stroke-width="1.5"/><circle cx="30" cy="30" r="14.5" fill="#1b2160"/><path d="M18.5 24.5q5.5-2 11 1.5v12q-5.5-3.2-11-1.5zM41.5 24.5q-5.5-2-11 1.5v12q5.5-3.2 11-1.5z" fill="#fff3c4" stroke="#f2b01e" stroke-width=".8"/><path d="M30 19.5v4.2M28 21.6h4" stroke="#f6c350" stroke-width="1.4" stroke-linecap="round"/></svg>';
const J_CK={p:"👤",l:"📚",g:"📍",v:"📖"},jCsz=t=>{const n=String(t).length;return n>48?" tx3":n>30?" tx2":n>16?" tx1":""};
function jMem(lv,cat){
  const np=[6,8,10][lv],all=jData().mem,src=cat==="mix"?all.filter(m=>m.c!=="g"):all.filter(m=>m.c===cat);
  const seen=new Set(),pairs=[];for(const m of shuffle(src)){const ka=czNorm(m.a),kb=czNorm(m.b);if(seen.has(ka)||seen.has(kb)||ka===kb&&m.c!=="l")continue;seen.add(ka);seen.add(kb);pairs.push(m);if(pairs.length===np)break} /* sin textos repetidos: así ninguna tarjeta tiene dos parejas posibles */
  const cards=shuffle(pairs.flatMap(p=>[{p,s:"a"},{p,s:"b"}])).map((c,i)=>({...c,i,up:0,ok:0}));
  J_M={lv,cat,np:pairs.length,cards,open:[],mv:0,found:0,run:0,best:0,bad:0,t0:Date.now(),lock:0,peek:0};pushView();jMemPaint()}
function jMemPaint(){
  jRunSave("memoria");const M=J_M,cols=M.cards.length<=12?3:4,catN={p:"Personajes y hechos",l:"Libros y autores",g:"Lugares y hechos",v:"Versículos y citas",mix:"Mezcla"}[M.cat];
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Pausa">${ico("close")}</button><div class="ttl">Memoria · ${catN}</div><div class="sc" id="sc">🔁 <span id="jmv">${M.mv}</span></div></div>
  <p class="sub jmh">Une cada tarjeta <b class="ta">dorada</b> con su pareja <b class="tb">azul</b>. Parejas: <b id="jmf">${M.found}</b> de ${M.np}</p>
  <div class="jmg" style="--cols:${cols}" role="grid" aria-label="Tarjetas">${M.cards.map(c=>`<button type="button" class="jmc s${c.s}${c.up||c.ok?" up":""}${c.ok?" ok":""}" data-c="${c.i}" aria-label="${c.up||c.ok?esc(c.s==="a"?c.p.a:c.p.b):"Tarjeta boca abajo"}"><span class="jmb" aria-hidden="true">${J_CB}</span><span class="jmf2${jCsz(c.s==="a"?c.p.a:c.p.b)}"><i class="jmk" aria-hidden="true">${J_CK[c.p.c]||"✦"}</i><span class="jmtx">${esc(c.s==="a"?c.p.a:c.p.b)}</span>${c.s==="b"&&c.p.t?'<small>según la tradición</small>':""}</span></button>`).join("")}</div>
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
    toast(`${x.p.a} → ${x.p.b} · ${x.p.r}`,{ms:2200});jRunSave("memoria");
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

/* =====================================================================
   RULETAS DE PREMIOS · inventario · historial de recompensas
   Reglas de seguridad:
   - el premio se elige con crypto.getRandomValues ANTES de girar;
   - se descuenta el giro y se guarda el premio en el inventario ANTES de la animación
     (si se cierra la app durante el giro, el premio ya está guardado);
   - las probabilidades de cada ruleta se muestran tal cual en «Probabilidades»;
   - nada se compra con dinero real: los giros se ganan jugando.
   ===================================================================== */
const jRnd=()=>{try{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]/4294967296}catch(e){return Math.random()}};
const jRi=(a,b)=>a+Math.floor(jRnd()*(b-a+1));
function jPickW(list){const tot=list.reduce((s,x)=>s+x.w,0);let r=jRnd()*tot;for(let i=0;i<list.length;i++){r-=list[i].w;if(r<0)return i}return list.length-1}

/* inventario: giros, cofres, comodines, preguntas extra, multiplicador, insignias */
function jInv(){
  const n=v=>Number.isFinite(+v)?Math.max(0,Math.floor(+v)):0;
  let I=D.inv;if(!I||typeof I!=="object"||Array.isArray(I))I=D.inv={};
  I.sp=I.sp&&typeof I.sp==="object"?I.sp:{};["t","c","l"].forEach(k=>I.sp[k]=n(I.sp[k]));
  I.ch=Array.isArray(I.ch)&&I.ch.length===4?I.ch.map(n):[0,0,0,0];
  I.com=I.com&&typeof I.com==="object"?I.com:{};["f","t","s"].forEach(k=>I.com[k]=n(I.com[k]));
  I.qx=n(I.qx);I.mul=I.mul&&I.mul.n>0?{x:Math.min(3,Math.max(2,n(I.mul.x))),n:Math.min(30,n(I.mul.n))}:null;
  I.bdg=Array.isArray(I.bdg)?I.bdg.filter(x=>J_BDG.some(b=>b.id===x)):[];
  if(!Array.isArray(D.phist))D.phist=[];if(!D.rsp||typeof D.rsp!=="object")D.rsp={};D.gpr=n(D.gpr);
  return I}
const J_CH=[{n:"Cofre de madera",e:"🧰",c:"#9a6a3a"},{n:"Cofre de plata",e:"🥈",c:"#9fb2c8"},{n:"Cofre de oro",e:"👑",c:"#f2b01e"},{n:"Cofre legendario",e:"💎",c:"#7f5cff"}];
const J_COM={f:"50/50",t:"+10 segundos",s:"Cambiar pregunta"};
const J_SPN={t:"giro de tesoros",c:"giro de desafíos",l:"giro legendario"};
/* insignias que solo da la ruleta legendaria (nunca se repiten) */
const J_BDG=[{id:"arca",e:"🕋",t:"Guardián del arca"},{id:"arpa",e:"🎵",t:"Arpa de David"},{id:"lamp",e:"🪔",t:"Lámpara encendida"},{id:"coro",e:"👑",t:"Corona de vida"}];

/* ---------- premios ---------- */
function jPrizeTxt(p){
  switch(p.k){
  case"coin":return p.v+" monedas";case"xp":return p.v+" XP";case"ch":return J_CH[p.v].n;
  case"com":return p.v==="all"?"1 comodín de cada tipo":"Comodín "+J_COM[p.v];case"qx":return p.v>1?p.v+" preguntas extra":"Pregunta extra";
  case"mul":return"Monedas ×"+p.v+" por 3 partidas";case"sp":return(p.n||1)+" "+J_SPN[p.v]+((p.n||1)>1?"s":"").replace("giro de","giros de").replace("legendarios","legendarios");
  case"bdg":{const b=J_BDG.find(x=>x.id===p.v);return"Insignia «"+(b?b.t:p.v)+"»"}
  case"chal":return"Desafío: "+p.v.t;case"myst":return"Premio misterioso";
  case"avt":return p.id?"Avatar «"+jAvt(p.id).n+"»":"Avatar sorpresa";case"frm":return p.id?"Marco «"+jFrm(p.id).n+"»":"Marco sorpresa";default:return""}}
/* Aplica un premio y lo deja guardado. Devuelve el premio final (el misterioso se convierte en uno real). */
function jGive(p,src){
  const I=jInv();
  if(p.k==="myst"){const M=[{k:"ch",v:2,w:30},{k:"coin",v:150,w:25},{k:"com",v:"all",w:20},{k:"mul",v:2,w:15},{k:"sp",v:"l",w:10}];p=Object.assign({myst:1},M[jPickW(M)])}
  if(p.k==="bdg"){const left=J_BDG.filter(b=>!I.bdg.includes(b.id));if(!left.length)p={k:"coin",v:300,was:"bdg"};else p={k:"bdg",v:left[Math.floor(jRnd()*left.length)].id}}
  /* 6.7.0: avatar o marco sorpresa (uno que no tengas; si ya los tienes todos, monedas) */
  if(p.k==="avt"||p.k==="frm"){const it=jCosGive(p.k==="avt"?"a":"f",p.id);p=it?{k:p.k,id:it.id}:{k:"coin",v:p.k==="avt"?150:300,was:p.k}}
  switch(p.k){
  case"coin":D.coins+=p.v;break;case"xp":D.pts+=p.v;break;case"ch":I.ch[p.v]++;break;
  case"com":if(p.v==="all")["f","t","s"].forEach(k=>I.com[k]++);else I.com[p.v]++;break;
  case"qx":I.qx+=p.v;break;case"mul":I.mul={x:Math.max(p.v,I.mul?I.mul.x:0),n:Math.min(30,(I.mul?I.mul.n:0)+3)};break;
  case"sp":I.sp[p.v]+=p.n||1;break;case"bdg":I.bdg.push(p.v);break;
  case"chal":D.chal={g:p.v.g,k:p.v.k,n:p.v.n,t:p.v.t,rc:p.v.rc,rx:p.v.rx,ts:Date.now()};break}
  D.phist.unshift({ts:Date.now(),w:src,t:(p.myst?"🎁 Misterioso: ":"")+jPrizeTxt(p)+(p.was?(p.was==="bdg"?" (ya tenías todas las insignias)":p.was==="avt"?" (ya tenías todos los avatares)":" (ya tenías todos los marcos)"):"")});D.phist=D.phist.slice(0,40);
  sv();return p}

/* ---------- las cuatro ruletas ---------- */
const J_CHAL=[
  {g:"ordena",k:"stars",n:3,t:"Ordena la historia con 3 estrellas"},{g:"detective",k:"ok",n:4,t:"Resuelve 4 casos en Detective bíblico"},
  {g:"superv",k:"ok",n:12,t:"Acierta 12 en Supervivencia bíblica"},{g:"error",k:"ok",n:6,t:"Encuentra 6 errores en Encuentra el error"},
  {g:"tesoro",k:"win",n:1,t:"Desentierra el tesoro escondido"},{g:"puertas",k:"stars",n:2,t:"Cruza las puertas con 2 estrellas"},
  {g:"carrera",k:"ok",n:15,t:"Acierta 15 en Carrera contra el tiempo"},{g:"viaje",k:"win",n:1,t:"Termina el Viaje por la Biblia"}];
const J_WH=[
  {id:"d",t:"Ruleta diaria",s:"Un giro gratis cada día",e:"☀️",c:"#2f6fe0",lv:1,
    rule:"Un giro gratis por día. Se renueva a la medianoche de tu celular.",
    segs:[{k:"coin",v:20,w:20,e:"🪙",lb:"20"},{k:"xp",v:50,w:18,e:"✨",lb:"50 XP"},{k:"com",v:"f",w:7,e:"✂️",lb:"50/50"},{k:"coin",v:50,w:12,e:"🪙",lb:"50"},
      {k:"ch",v:0,w:12,e:"🧰",lb:"Cofre"},{k:"xp",v:100,w:10,e:"✨",lb:"100 XP"},{k:"com",v:"t",w:7,e:"⏱️",lb:"+10 s"},{k:"sp",v:"t",w:8,e:"🎟️",lb:"Giro"},{k:"avt",w:5,e:"🎭",lb:"Avatar"},{k:"myst",w:6,e:"🎁",lb:"???"}]},
  {id:"t",t:"Ruleta de tesoros",s:"Premios más grandes",e:"💰",c:"#e8a817",lv:3,
    rule:"Cada giro usa 1 giro de tesoros. Ganas 1 cada 3 partidas terminadas y también en la ruleta diaria.",
    segs:[{k:"coin",v:100,w:18,e:"🪙",lb:"100"},{k:"xp",v:200,w:16,e:"✨",lb:"200 XP"},{k:"ch",v:1,w:14,e:"🥈",lb:"Plata"},{k:"qx",v:1,w:14,e:"❓",lb:"Pregunta"},
      {k:"com",v:"all",w:12,e:"🃏",lb:"Comodines"},{k:"mul",v:2,w:10,e:"✖️",lb:"×2"},{k:"ch",v:2,w:6,e:"👑",lb:"Oro"},{k:"sp",v:"l",w:4,e:"🌟",lb:"Legend."},{k:"avt",w:8,e:"🎭",lb:"Avatar"},{k:"myst",w:6,e:"🎁",lb:"???"}]},
  {id:"c",t:"Ruleta de desafíos",s:"Retos con recompensa doble",e:"⚔️",c:"#d93a40",lv:5,
    rule:"1 giro gratis por día, más 1 por cada cofre de misiones diarias. Te toca un desafío: cúmplelo en una partida y cobras el premio. Solo puedes tener un desafío a la vez.",
    segs:J_CHAL.map(c=>({k:"chal",v:c,w:1,e:"⚔️",lb:jG0(c.g),c:(jG(c.g)||{}).c}))},
  {id:"l",t:"Ruleta legendaria",s:"Los premios más raros",e:"🌟",c:"#7f5cff",lv:8,
    rule:"Cada giro usa 1 giro legendario. Se ganan al conquistar los pisos 5 y 10 de la Torre, cada 5 niveles y en la ruleta de tesoros. También puedes cambiar 300 monedas por uno.",
    segs:[{k:"coin",v:500,w:20,e:"🪙",lb:"500"},{k:"xp",v:1000,w:18,e:"✨",lb:"1000 XP"},{k:"ch",v:3,w:12,e:"💎",lb:"Legend."},{k:"mul",v:3,w:10,e:"✖️",lb:"×3"},
      {k:"com",v:"all",w:15,e:"🃏",lb:"Comodines"},{k:"bdg",w:10,e:"🏅",lb:"Insignia"},{k:"sp",v:"t",n:2,w:10,e:"🎟️",lb:"2 giros"},{k:"frm",w:10,e:"🖼️",lb:"Marco"},{k:"myst",w:5,e:"🎁",lb:"???"}]}];
function jG0(id){const n={ordena:"Ordena",detective:"Detective",superv:"Superviv.",error:"Error",tesoro:"Tesoro",puertas:"Puertas",carrera:"Carrera",viaje:"Viaje"};return n[id]||id}
const jWh=id=>J_WH.find(w=>w.id===id);
function jSpinsOf(id){const I=jInv(),t=todayS();if(id==="d")return D.rd===t?0:1;if(id==="c")return(D.rcd===t?0:1)+I.sp.c;return I.sp[id]}
const jWhLocked=w=>jLevel().n<w.lv;

/* ---------- dibujo de una ruleta (azul noche y dorado) ---------- */
function jWheelSVG(segs,o={}){
  const n=segs.length,A=360/n,u=jU(),ring=(a,b)=>`M${-a} 0a${a} ${a} 0 1 0 ${2*a} 0a${a} ${a} 0 1 0 ${-2*a} 0zM${-b} 0a${b} ${b} 0 1 0 ${2*b} 0a${b} ${b} 0 1 0 ${-2*b} 0z`;
  let w=`<svg class="whl" id="${o.id||"whl"}" viewBox="-110 -110 220 220" aria-hidden="true" focusable="false"><defs><radialGradient id="${u}s" cx="50%" cy="50%" r="50%"><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
    <linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3384"/><stop offset="1" stop-color="#0a1648"/></linearGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4bb0"/><stop offset="1" stop-color="#12226a"/></linearGradient></defs>`;
  for(let i=0;i<n;i++){const a=(i*A-90)*Math.PI/180,b=((i+1)*A-90)*Math.PI/180,P=(r,t)=>`${(r*Math.cos(t)).toFixed(2)} ${(r*Math.sin(t)).toFixed(2)}`,m=(a+b)/2,s=segs[i];
    w+=`<path d="M0 0L${P(105,a)}A105 105 0 0 1 ${P(105,b)}Z" fill="url(#${u}${i%2?"a":"b"})" stroke="#f6cf6a" stroke-width="1.6"/>`;
    if(s.c)w+=`<path d="M${P(105,a)}A105 105 0 0 1 ${P(105,b)}L${P(84,b)}A84 84 0 0 0 ${P(84,a)}Z" fill="${s.c}" opacity=".9"/>`;
    const rot=i*A+A/2,x=(r)=>(r*Math.cos(m)).toFixed(1),y=(r)=>(r*Math.sin(m)).toFixed(1);
    w+=`<text x="${x(o.lbR||72)}" y="${y(o.lbR||72)}" font-size="${n>6?20:26}" text-anchor="middle" dominant-baseline="central" transform="rotate(${rot} ${x(o.lbR||72)} ${y(o.lbR||72)})">${s.e}</text>`;
    if(s.lb)w+=`<text class="wlb" x="${x(46)}" y="${y(46)}" font-size="${s.lb.length>7?7.5:9}" text-anchor="middle" dominant-baseline="central" fill="#ffe7a3" font-weight="700" transform="rotate(${rot} ${x(46)} ${y(46)})">${esc(s.lb)}</text>`}
  w+=`<circle r="105" fill="url(#${u}s)"/></svg>`;
  let s=`<div class="wsh" aria-hidden="true"></div>${w}<svg class="wheel" ${o.id?"":'id="wsvg"'} viewBox="-122 -134 244 256" role="img" aria-label="${esc(o.label||"Ruleta")}"><defs><linearGradient id="${u}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset=".45" stop-color="#f2b01e"/><stop offset="1" stop-color="#7a4a00"/></linearGradient><radialGradient id="${u}h"><stop offset="0" stop-color="#22357e"/><stop offset="1" stop-color="#070e33"/></radialGradient></defs>
    <path d="${ring(120,106)}" fill="url(#${u}r)" fill-rule="evenodd"/><path d="${ring(110,106)}" fill="#2a1a00" fill-opacity=".5" fill-rule="evenodd"/>`;
  for(let i=0;i<20;i++){const a=i*18*Math.PI/180;s+=`<circle class="bulb ${i%2?"b2":""}" cx="${(115*Math.cos(a)).toFixed(1)}" cy="${(115*Math.sin(a)).toFixed(1)}" r="2.6" fill="#fff6cc"/>`}
  s+=`<circle r="27" fill="url(#${u}r)"/><circle r="22" fill="url(#${u}h)" stroke="#ffe08a" stroke-width="1.2"/>
    <path d="M-11-6l4 5 7-9 7 9 4-5-2 12h-18z" fill="#f6c443" stroke="#7a4a00" stroke-width="1"/><path d="M-1.6 5h3.2v3h3v3h-3v6h-3.2v-6h-3v-3h3z" fill="#fff4cf"/>`;
  s+=`<g id="${o.ptr||"ptr"}"><path d="M-13-128L13-128L0-95Z" fill="url(#${u}r)" stroke="#fff6d2" stroke-width="2.5" stroke-linejoin="round"/><circle cy="-120" r="3.4" fill="#fff"/></g></svg>`;
  return s}
/* gira para que el segmento idx quede bajo la flecha (el resultado ya está decidido y guardado) */
function jSpinTo(n,idx,done){
  const g=$("#jwhl"),ptr=$("#jptr"),box=$(".jwb");let fin=0;const A=360/n;
  const dur=REDUCED?700:4200,th=360*6-(idx*A+A/2+(jRnd()-.5)*A*.6),T0=performance.now();let lastK=0;
  const put=a=>{g.style.transform="rotate("+a.toFixed(2)+"deg)"};
  const end=()=>{if(fin)return;fin=1;if(g){put(th);g.style.willChange=""}if(box)box.classList.remove("spinning");done()};
  if(!g){end();return}if(box)box.classList.add("spinning");g.style.willChange="transform";
  (function f(now){const p=Math.min(1,(now-T0)/dur),a=th*(1-Math.pow(1-p,4));put(a);
    const k=Math.floor(a/A);if(k!==lastK){lastK=k;if(!REDUCED){Snd.play("tick");if(ptr){ptr.setAttribute("transform","rotate(-14 0 -128)");setTimeout(()=>ptr.removeAttribute("transform"),70)}}}
    if(p<1&&!fin)requestAnimationFrame(f);else end()})(T0);
  setTimeout(end,dur+400)}

/* ---------- pantalla: las cuatro ruletas ---------- */
let J_WSEL="d",J_SPINNING=0;
function jWheels(id){
  if(id)J_WSEL=id;if(VIEW!=="wheels")pushView();jProg();const I=jInv(),w=jWh(J_WSEL),lk=jWhLocked(w),n=jSpinsOf(w.id);
  const tabs=J_WH.map(x=>{const L=jWhLocked(x),c=jSpinsOf(x.id);return`<button type="button" class="jwt${x.id===w.id?" on":""}" data-w="${x.id}" style="--wc:${x.c}" aria-pressed="${x.id===w.id}"><i aria-hidden="true">${L?"🔒":x.e}</i><b>${x.t.replace("Ruleta ","")}</b><small>${L?"Nivel "+x.lv:c?c+" giro"+(c>1?"s":""):"Sin giros"}</small></button>`}).join("");
  const ch=w.id==="c"&&D.chal?`<section class="card jchal"><b>⚔️ Tu desafío</b><p>${esc(D.chal.t)}</p><small>Premio: ${D.chal.rc} monedas y ${D.chal.rx} XP</small><div class="two"><button type="button" class="btn gold sm" id="jchg">Jugar ahora</button><button type="button" class="btn ghost sm" id="jchx">Abandonar</button></div></section>`:"";
  const btn=lk?`<button type="button" class="btn jspin" disabled>🔒 Se desbloquea en el nivel ${w.lv}</button>`
    :w.id==="c"&&D.chal?`<button type="button" class="btn jspin" disabled>Cumple tu desafío para volver a girar</button>`
    :n?`<button type="button" class="btn gold jspin" id="jspin">GIRAR <small>(${n} disponible${n>1?"s":""})</small></button>`
    :w.id==="l"&&D.coins>=300?`<button type="button" class="btn gold jspin" id="jbuy">Cambiar 300 monedas por un giro</button>`
    :`<button type="button" class="btn jspin" disabled>${w.id==="d"?"Vuelve mañana por tu giro gratis":w.id==="t"?"Termina "+(3-D.gpr%3)+" partida"+(3-D.gpr%3>1?"s":"")+" más para ganar un giro":w.id==="c"?"Mañana tienes otro giro gratis":"Te faltan "+(300-D.coins)+" monedas o un giro legendario"}</button>`;
  view(`${jBack("Ruletas",`<button type="button" class="ibtn" id="jinv" aria-label="Inventario">🎒</button>`)}
  <div class="jwtabs" role="group" aria-label="Elegir ruleta">${tabs}</div>
  <section class="jwstage" style="--wc:${w.c}">${jScene("#1b2c76","#050a26",300)}<div class="jwhd"><h1>${w.t}</h1><p>${w.s}</p></div>
    <div class="wheelbox jwb${lk?" lk":""}">${jWheelSVG(w.segs,{id:"jwhl",ptr:"jptr",label:w.t})}</div><div class="jpart" id="jpart" aria-hidden="true"></div></section>
  ${ch}${btn}
  <section class="card jwr"><p>${w.rule}</p><button type="button" class="lnk" id="jodd">📊 Ver probabilidades</button></section>
  <div class="jwi"><span>🎟️ ${I.sp.t} tesoros</span><span>⚔️ ${I.sp.c} desafíos</span><span>🌟 ${I.sp.l} legendarios</span>${jCoins()}</div>
  <p class="sub" style="text-align:center">Partidas para el próximo giro de tesoros: <b>${D.gpr%3} / 3</b></p>`,"wheels");
  jBindBack(()=>{if(J_SPINNING)return;if(history.state&&history.state.tb)history.back();else goHome()});
  $$("[data-w]").forEach(b=>b.onclick=()=>{if(J_SPINNING)return;Snd.play("click");jWheels(b.dataset.w)});
  $("#jinv").onclick=()=>{if(!J_SPINNING)jInventory()};$("#jodd").onclick=()=>jOdds(w);
  if($("#jspin"))$("#jspin").onclick=()=>jDoSpin(w);
  if($("#jbuy"))$("#jbuy").onclick=()=>modal(`<h3>🌟 Giro legendario</h3><p>¿Cambias <b>300 monedas</b> por 1 giro legendario? Las monedas son solo de la app: no se compran con dinero.</p>`,[{t:"Cancelar",cls:"ghost"},{t:"Cambiar",cls:"gold",fn:()=>{if(D.coins<300)return;D.coins-=300;jInv().sp.l++;D.phist.unshift({ts:Date.now(),w:"l",t:"Cambiaste 300 monedas por 1 giro legendario"});sv();jWheels()}}]);
  if($("#jchg"))$("#jchg").onclick=()=>jCover(D.chal.g);
  if($("#jchx"))$("#jchx").onclick=()=>modal(`<h3>Abandonar el desafío</h3><p>Pierdes este desafío y su premio. ¿Seguro?</p>`,[{t:"No",cls:"ghost"},{t:"Abandonar",cls:"red",fn:()=>{D.chal=null;sv();jWheels()}}])}
function jOdds(w){
  const tot=w.segs.reduce((s,x)=>s+x.w,0);
  modal(`<h3>📊 Probabilidades · ${w.t}</h3><table class="jodds">${w.segs.map(s=>`<tr><td>${s.e} ${esc(s.k==="chal"?s.v.t:s.k==="myst"?"Premio misterioso":s.k==="bdg"?"Insignia legendaria (si ya tienes las 4: 300 monedas)":s.k==="avt"?"Avatar sorpresa (si ya los tienes todos: 150 monedas)":s.k==="frm"?"Marco sorpresa (si ya los tienes todos: 300 monedas)":jPrizeTxt(s))}</td><td>${(100*s.w/tot).toFixed(1).replace(".0","")} %</td></tr>`).join("")}</table>
    ${w.segs.some(s=>s.k==="myst")?'<p class="note">El premio misterioso es: cofre de oro 30 %, 150 monedas 25 %, comodines 20 %, monedas ×2 15 % o giro legendario 10 %.</p>':""}<p class="note">El resultado se decide al tocar GIRAR, con un sorteo aleatorio del celular, y queda guardado antes de que la rueda se mueva.</p>`,[{t:"Entendido",cls:"gold"}])}
/* descuenta el giro, sortea y guarda el premio. Devuelve {idx,got,meds} o null. No anima nada. */
/* sd: fecha del servidor (giro diario y desafío gratis); noFree: sin internet, solo se puede usar un giro guardado */
function jSpinCore(w,sd,noFree){
  if(J_SPINNING||jWhLocked(w))return null;const I=jInv(),t=sd||todayS();
  /* 1) se descuenta el giro */
  if(w.id==="d"){if(!sd||D.rd===t)return null;D.rd=t}
  else if(w.id==="c"){if(D.chal)return null;if(!noFree&&sd&&D.rcd!==t)D.rcd=t;else if(I.sp.c>0)I.sp.c--;else return null}
  else{if(I.sp[w.id]<1)return null;I.sp[w.id]--}
  /* 2) se sortea y se guarda el premio */
  let idx=jPickW(w.segs),seg=Object.assign({},w.segs[idx]);
  if(seg.k==="chal")seg.v=Object.assign({},seg.v,{rc:150+jRi(0,3)*25,rx:200+jRi(0,4)*25});
  const got=jGive(seg,w.id);D.rsp[w.id]=(D.rsp[w.id]||0)+1;const meds=checkMedals();sv();
  return{idx,got,meds}}
/* La fecha del giro diario la da Firebase, no el reloj del teléfono: cambiar la fecha del celular no regala giros. */
let J_SVWAIT=0;
async function jServerNow(){
  if(navigator.onLine===false)return null;
  try{await FBA.ready();const id=(FBA.uid||("x"+(D.fid||Math.floor(Math.random()*1e9))))+"-hora",u=fbq(FBURL+"/rooms/trivia-hora/"+id+".json");
    const r=await Promise.race([fetch(u,{method:"PUT",body:JSON.stringify({t:{".sv":"timestamp"}})}),new Promise((_,no)=>setTimeout(()=>no(new Error("lento")),8000))]);
    if(!r.ok)return null;const j=await r.json().catch(()=>null);fetch(u,{method:"DELETE"}).catch(()=>{}); /* no queda nada guardado */
    return j&&typeof j.t==="number"?j.t:null}catch(e){return null}}
async function jDoSpin(w){
  if(J_SPINNING||J_SVWAIT||jWhLocked(w))return;
  let sd=null,noFree=0;
  if(w.id==="d"||(w.id==="c"&&D.rcd!==todayS()&&!D.chal)){
    J_SVWAIT=1;const b=$("#jspin");if(b){b.disabled=true;b.innerHTML="Comprobando la fecha…"}
    const t=await jServerNow();J_SVWAIT=0;
    if(t)sd=day(new Date(t));
    else if(w.id==="c"&&jInv().sp.c>0)noFree=1;
    else{modal(`<h3>📶 Necesitas internet</h3><p>El giro gratis del día se comprueba con la fecha de internet, así nadie consigue giros extra cambiando la fecha del celular. Conéctate y vuelve a intentarlo.</p>`,[{t:"Entendido",cls:"gold",fn:()=>jWheels()}]);return}
    if(w.id==="d"&&D.rd===sd){toast("Ya usaste el giro gratis de hoy. ¡Vuelve mañana!");jWheels();return}}
  const r=jSpinCore(w,sd,noFree);if(!r){jWheels();return}
  /* 3) recién ahora gira */
  J_SPINNING=1;$$(".jspin,.jwt,#jbk,#jinv").forEach(b=>b.disabled=true);Snd.play("click");vib(20);
  jSpinTo(w.segs.length,r.idx,()=>{J_SPINNING=0;Snd.play("win");vib([40,30,80]);jParticles();jSpinShow(w,r)})}
function jSpinShow(w,r){const{idx,got,meds}=r;{
    modal(`<div class="jprz"><div class="jpze" aria-hidden="true">${got.k==="bdg"?(J_BDG.find(b=>b.id===got.v)||{}).e:got.myst?"🎁":w.segs[idx].e}</div><h3>${got.k==="chal"?"¡Nuevo desafío!":"¡Ganaste!"}</h3><p class="jpzt">${esc(got.myst?"Premio misterioso: "+jPrizeTxt(got):jPrizeTxt(got))}</p>
      ${got.k==="chal"?`<p>Cúmplelo en una partida y cobras <b>${got.v.rc} monedas</b> y <b>${got.v.rx} XP</b>.</p>`:got.was?"<p>Ya tenías las cuatro insignias legendarias, así que recibes 300 monedas.</p>":"<p>Ya está guardado en tu inventario.</p>"}
      ${meds.length?`<p>🏅 Nueva insignia: <b>${meds.map(m=>m.t).join(", ")}</b></p>`:""}</div>`,
      [got.k==="chal"?{t:"Jugar el desafío",cls:"gold",fn:()=>jCover(got.v.g)}:{t:"Ver inventario",cls:"ghost",fn:jInventory},{t:"Seguir",cls:got.k==="chal"?"ghost":"gold",fn:()=>jWheels()}])}}
function jParticles(){
  const b=$("#jpart");if(!b||D.set.an===0)return;let h="";
  for(let i=0;i<28;i++){const a=jRnd()*Math.PI*2,d=70+jRnd()*110;h+=`<i style="--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d).toFixed(0)}px;--d:${(jRnd()*.3).toFixed(2)}s;--c:${["#ffd75e","#fff1b0","#f2b01e","#ffffff"][i%4]}"></i>`}
  b.innerHTML=h;setTimeout(()=>{if(b.isConnected)b.innerHTML=""},1600)}

/* ---------- inventario e historial ---------- */
function jInventory(){
  if(VIEW!=="inv")pushView();jProg();const I=jInv();
  const row=(e,t,s,n,btn)=>`<div class="jiv"><i aria-hidden="true">${e}</i><span><b>${t}</b><small>${s}</small></span><em>${n}</em>${btn||""}</div>`;
  const C=jCos();
  view(`${jBack("Inventario")}
  <button type="button" class="btn ghost jpvit" id="jgocol">🎭 Avatares y marcos <small>${C.a.length} de ${J_AVT.length} avatares · ${C.f.length} de ${J_FRM.length} marcos</small></button>
  <section class="card"><h2 class="h2" style="margin-top:0">Cofres</h2>${J_CH.map((c,i)=>row(c.e,c.n,["Monedas y XP","Monedas, XP y quizás un comodín","Monedas, XP, comodín y quizás un giro","Grandes premios y quizás un giro legendario"][i],I.ch[i],I.ch[i]?`<button type="button" class="btn gold sm" data-och="${i}">Abrir</button>`:"")).join("")}</section>
  <section class="card"><h2 class="h2" style="margin-top:0">Giros</h2>${row("🎟️","Giros de tesoros","Para la ruleta de tesoros",I.sp.t)}${row("⚔️","Giros de desafíos","Para la ruleta de desafíos (además del gratis del día)",I.sp.c)}${row("🌟","Giros legendarios","Para la ruleta legendaria",I.sp.l)}
    <button type="button" class="btn ghost sm" id="jgow" style="margin-top:.6rem">🎡 Ir a las ruletas</button></section>
  <section class="card"><h2 class="h2" style="margin-top:0">Comodines extra</h2>${row("✂️","50/50","",I.com.f)}${row("⏱️","+10 segundos","",I.com.t)}${row("🔄","Cambiar pregunta","",I.com.s)}<p class="note">Se usan solos cuando se te acaban los de la partida, en los juegos con comodines (El Desafío del Saber, Torre, Supervivencia, Completa el versículo y los modos de siempre).</p></section>
  <section class="card"><h2 class="h2" style="margin-top:0">Otros premios</h2>${row("❓","Preguntas extra","Una pregunta difícil: si aciertas, 150 XP y 40 monedas",I.qx,I.qx?'<button type="button" class="btn gold sm" id="jqx">Responder</button>':"")}
    ${row("✖️","Multiplicador de monedas",I.mul?"×"+I.mul.x+" en tus próximas "+I.mul.n+" partidas":"No tienes uno activo",I.mul?"×"+I.mul.x:"—")}
    ${row("🏅","Insignias legendarias",I.bdg.length?I.bdg.map(x=>{const b=J_BDG.find(y=>y.id===x);return b.e+" "+b.t}).join(" · "):"Salen en la ruleta legendaria",I.bdg.length+" / 4")}</section>
  <h2 class="h2">Historial de recompensas</h2>${D.phist.length?`<div class="card jhis">${D.phist.slice(0,25).map(h=>`<div><span>${esc(h.t)}<small>${(jWh(h.w)||{t:h.w==="ch"?"Cofre":h.w==="qx"?"Pregunta extra":h.w==="chal"?"Desafío cumplido":h.w==="g"?"Partidas":h.w==="ev"?"Evento":h.w==="lg"?"Logro":"Premio"}).t} · ${new Date(h.ts).toLocaleDateString("es",{day:"numeric",month:"short"})}</small></span></div>`).join("")}</div>`:'<p class="sub">Todavía no ganaste premios. ¡Gira la ruleta diaria!</p>'}`,"inv");
  jBindBack();$("#jgocol").onclick=()=>{Snd.play("click");jColeccion()};$("#jgow").onclick=()=>jWheels();
  $$("[data-och]").forEach(b=>b.onclick=()=>jOpenChest(+b.dataset.och));
  if($("#jqx"))$("#jqx").onclick=jExtraQ}
function jOpenChest(t){
  const I=jInv();if(I.ch[t]<1)return;I.ch[t]--; /* se descuenta y se cobra todo antes de la animación */
  const R=[[30,60,50],[80,140,120],[200,300,250],[500,800,500]][t],out=[];
  const c=jRi(R[0],R[1]);D.coins+=c;D.pts+=R[2];out.push("🪙 "+c+" monedas","✨ "+R[2]+" XP");
  const com=k=>{I.com[k]++;out.push("🃏 Comodín "+J_COM[k])},rk=()=>["f","t","s"][jRi(0,2)];
  if(t===1&&jRnd()<.5)com(rk());if(t>=2)com(rk());if(t===3)com(rk());
  if(t===2&&jRnd()<.2){I.sp.t++;out.push("🎟️ 1 giro de tesoros")}if(t===3&&jRnd()<.3){I.sp.l++;out.push("🌟 1 giro legendario")}
  D.phist.unshift({ts:Date.now(),w:"ch",t:J_CH[t].n+": "+out.join(", ").replace(/[🪙✨🃏🎟️🌟] /gu,"")});D.phist=D.phist.slice(0,40);
  D.chO=(D.chO||0)+1;const meds=checkMedals();sv();Snd.play("win");vib([30,30,60]);
  modal(`<div class="jprz"><div class="jpze jchest" aria-hidden="true">${J_CH[t].e}</div><h3>${J_CH[t].n}</h3><ul class="jcl">${out.map((x,i)=>`<li style="animation-delay:${.25+i*.18}s">${x}</li>`).join("")}</ul>${meds.length?`<p>🏅 ${meds.map(m=>m.t).join(", ")}</p>`:""}</div>`,[{t:"¡Genial!",cls:"gold",fn:jInventory}]);confetti()}
/* pregunta extra: la pregunta queda fija hasta responderla (no se puede cambiar cerrando la app) */
function jExtraQ(){
  const I=jInv();if(I.qx<1)return;
  let q=QS.find(x=>x.id===D.qxq);if(!q){q=shuffle(QS.filter(x=>x.l===2))[0];D.qxq=q.id;sv()}
  const o=shuffle([q.a,...q.d]);
  view(`${jBack("Pregunta extra")}<section class="jxq"><span class="jdk">❓ Pregunta extra · difícil</span><p class="qtx">${esc(q.q)}</p></section>
  <div class="opts">${o.map((x,i)=>`<button class="opt" data-i="${i}"><span class="ltr">${"ABCD"[i]}</span><span>${esc(x)}</span></button>`).join("")}</div>`,"play");
  jBindBack(()=>jInventory());
  $$(".opt").forEach(b=>b.onclick=()=>{
    const I=jInv();if(I.qx<1||D.qxq!==q.id)return;const good=o[+b.dataset.i]===q.a;I.qx--;D.qxq="";logAnswer(q,good);
    const xp=good?150:20,c=good?40:0;D.pts+=xp;D.coins+=c;D.phist.unshift({ts:Date.now(),w:"qx",t:good?"Pregunta extra acertada: 150 XP y 40 monedas":"Pregunta extra: 20 XP"});sv();
    $$(".opt").forEach((e,k)=>{e.disabled=true;e.classList.add(o[k]===q.a?"ok":k===+b.dataset.i?"bad":"dim")});Snd.play(good?"ok":"bad");
    showSheet({good,q,title:good?"¡Correcto! +150 XP y 40 monedas":"Esta vez no · +20 XP",btn:"Volver al inventario",btnCls:good?"green":"blue",next:jInventory})})}

/* el desafío activo: se revisa al terminar cada partida */
function jChalCheck(o){
  const C=D.chal;if(!C||C.g!==o.g)return null;
  const v=C.k==="stars"?o.stars||0:C.k==="win"?(o.win?1:0):o.ok||0;if(v<C.n)return null;
  D.coins+=C.rc;D.pts+=C.rx;D.chal=null;D.chW=(D.chW||0)+1;D.phist.unshift({ts:Date.now(),w:"chal",t:C.t+": "+C.rc+" monedas y "+C.rx+" XP"});D.phist=D.phist.slice(0,40);
  return C}
/* comodines del inventario en el motor de siempre (no en línea ni en retos, para que sea parejo) */
const jInvOk=()=>G&&!["online","reto","kids"].includes(G.mode);
const jInvN=k=>jInvOk()?jInv().com[k]||0:0;
function jInvTake(k){if(!jInvOk())return false;const I=jInv();if(!(I.com[k]>0))return false;I.com[k]--;sv();toast("Usaste un comodín de tu inventario");return true}

/* =====================================================================
   OCHO JUEGOS NUEVOS (expansión de Trivia Bíblica 2.0)
   Todas las preguntas salen de los bancos que ya tiene la app (con su cita):
   preguntas, personajes, versículos de la Reina-Valera 1909 y la lista de los 66 libros.
   ===================================================================== */
const jPool=(lv,f)=>{const b=f?QS.filter(f):QS;return[...shuffle(b.filter(q=>q.l===lv)),...shuffle(b.filter(q=>q.l!==lv))]};
const jTake=(arr,used)=>{const q=arr.find(x=>!used.has(x.id));if(q)used.add(q.id);return q||arr[0]};
/* una pregunta de 4 opciones dentro de la pantalla de cada juego */
function jQHTML(q,tag){q._o=q._o||shuffle([q.a,...q.d]);
  return`<section class="jq">${tag?`<span class="jdk">${tag}</span>`:""}<p class="qtx">${esc(q.q)}</p></section><div class="opts" role="group" aria-label="Respuestas">${q._o.map((x,i)=>`<button class="opt" data-i="${i}"><span class="ltr">${"ABCD"[i]}</span><span>${esc(x)}</span></button>`).join("")}</div>`}
function jQBind(q,cb){let done=0;if(q.b!==undefined)jEsc(q.b);
  const fin=i=>{if(done)return;done=1;Tm.stop();const good=i>=0&&q._o[i]===q.a;logAnswer(q,good);
    $$(".opts .opt").forEach((o,x)=>{o.disabled=true;o.classList.add(q._o[x]===q.a?"ok":x===i?"bad":"dim")});
    if(good){Snd.play("ok");vib(25);burstAt($(".opt.ok"))}else{Snd.play("bad");vib([60,40,60])}cb(good)};
  $$(".opts .opt").forEach(o=>o.onclick=()=>fin(+o.dataset.i));return fin}
const jRing=()=>`<div class="ring" id="ring" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="16"/><circle class="pg" id="pg" cx="20" cy="20" r="16"/></svg><b id="rn"></b></div>`;
const jTop=(mid,right="")=>`<div class="gtop"><button class="ibtn" id="ex" aria-label="Pausa">${ico("close")}</button><div class="jgm">${mid}</div>${right||'<span style="width:2.75rem"></span>'}</div>`;
/* pausa en una pregunta: el reloj se detiene y la misma pregunta sigue al volver (no se puede cambiar pausando) */
function jPauseQ(){Tm.pause();modal(`<h3>⏸ Pausa</h3><p>El juego está detenido. ¿Seguimos?</p>`,[{t:"Salir",cls:"ghost",fn:()=>{Tm.stop();goHome()}},{t:"Continuar",cls:"gold",fn:()=>Tm.unpause()}])}
const jStarsOf=(v,a,b,c)=>v>=a?3:v>=b?2:v>=c?1:0;

/* ---------- 1 · El tesoro escondido: mapa, palas y «frío o caliente» ---------- */
let J_T=null;
function jTes(lv){
  const N=lv?5:4,cells=N*N,tr=jRi(0,cells-1),gems=new Set();while(gems.size<3){const g=jRi(0,cells-1);if(g!==tr)gems.add(g)}
  J_T={lv,N,tr,gems,dug:{},sh:[8,9,8][lv],qs:jPool(lv),used:new Set(),pts:0,ok:0,bad:0,run:0,best:0,gem:0,found:0,t0:Date.now(),last:""};pushView();jTesMap()}
function jTesMap(){
  const T=J_T,N=T.N;jRunSave("tesoro");
  view(`${jTop(`<b>🗺️ El tesoro escondido</b>`,`<span class="jpill">⛏️ ${T.sh}</span>`)}
  <section class="jtes"><p class="jtx">${T.last||"Toca un lugar del mapa para cavar. Antes de cavar respondes una pregunta: si aciertas, la pala entra."}</p>
  <div class="jtmap" style="--n:${N}">${Array.from({length:N*N},(_,i)=>{const d=T.dug[i];return`<button type="button" class="jtc${d?" dug "+d:""}" data-c="${i}" ${d?"disabled":""} aria-label="${d?"Ya cavaste aquí":"Cavar en la fila "+(Math.floor(i/N)+1)+", columna "+(i%N+1)}">${d==="gem"?"💎":d==="hot"?"🔥":d==="warm"?"🌡️":d==="cold"?"❄️":d==="tr"?"🧰":""}</button>`}).join("")}</div>
  <p class="jleg">🔥 al lado del tesoro · 🌡️ a 2 pasos · ❄️ lejos · 💎 gema (+60)</p></section>`,"play");
  $("#ex").onclick=()=>jPause(jTesMap,"tesoro");
  $$(".jtc:not(.dug)").forEach(b=>b.onclick=()=>{Snd.play("click");jTesAsk(+b.dataset.c)});}
function jTesAsk(c){
  const T=J_T,q=Object.assign({},jTake(T.qs,T.used)),N=T.N;jRunSave("tesoro",1);
  view(`${jTop(`<b>Cavando en ${String.fromCharCode(65+c%N)}${Math.floor(c/N)+1}</b>`,T.lv===2?jRing():`<span class="jpill">⛏️ ${T.sh}</span>`)}${jQHTML(q,"⛏️ Responde para cavar")}`,"play");
  $("#ex").onclick=jPauseQ;
  const fin=jQBind(q,good=>{T.sh--;const dd=Math.abs(c%N-T.tr%N)+Math.abs(Math.floor(c/N)-Math.floor(T.tr/N));let msg;
    if(good){T.ok++;T.run++;T.best=Math.max(T.best,T.run);T.pts+=20;
      if(c===T.tr){T.dug[c]="tr";T.found=1;msg="¡Encontraste el tesoro!"}
      else if(T.gems.has(c)){T.dug[c]="gem";T.gem++;T.pts+=60;msg="💎 ¡Una gema! Y el tesoro está "+(dd===1?"justo al lado 🔥":dd===2?"a 2 pasos 🌡️":"lejos ❄️")}
      else{T.dug[c]=dd===1?"hot":dd===2?"warm":"cold";msg=dd===1?"🔥 ¡Caliente! El tesoro está al lado.":dd===2?"🌡️ Tibio: el tesoro está a 2 pasos.":"❄️ Frío: el tesoro está lejos."}}
    else{T.bad++;T.run=0;msg="La tierra está dura: perdiste una pala sin cavar."}
    T.last=msg;jRunSave("tesoro");const over=T.found||T.sh<=0; /* ya respondida: se guarda el resultado */
    showSheet({good,q,title:good?(T.found?"🧰 ¡Tesoro!":"¡La pala entró!"):"Respuesta incorrecta",note:esc(msg),btn:over?"Ver resultado":"Volver al mapa",btnCls:good?"green":"blue",next:()=>over?jTesEnd():jTesMap()})});
  if(T.lv===2)Tm.start(14,ringTick,()=>fin(-1))}
function jTesEnd(){
  const T=J_T;if(T.found)T.pts+=500+T.sh*100;
  jResult({g:"tesoro",score:T.pts,ok:T.ok,bad:T.bad,secs:(Date.now()-T.t0)/1000,best:T.best,win:T.found,stars:T.found?(T.sh>=3?3:2):T.ok>=4?1:0,
    msg:T.found?`¡Desenterraste el tesoro con ${T.sh} pala${T.sh===1?"":"s"} de sobra!`:"El tesoro quedó escondido. ¡Inténtalo otra vez!",
    rows:`<div><span>🧰 Tesoro</span><b>${T.found?"Encontrado":"No"}</b></div><div><span>💎 Gemas</span><b>${T.gem}</b></div><div><span>⛏️ Palas de sobra</span><b>${T.sh}</b></div>`,again:()=>jTes(T.lv)})}

/* ---------- 2 · El enigma de las Escrituras: adivina el nombre letra por letra ---------- */
let J_E=null;const J_AB="ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
const jNz=s=>s.toUpperCase().replace(/[ÁÀÄ]/g,"A").replace(/[ÉÈË]/g,"E").replace(/[ÍÌÏ]/g,"I").replace(/[ÓÒÖ]/g,"O").replace(/[ÚÙÜ]/g,"U");
function jEni(lv){
  const seen=Array.isArray(D.esn)?D.esn:[],p=WHO.filter(w=>w.l===lv&&w.a.length<=16),o=WHO.filter(w=>w.l!==lv&&w.a.length<=16);
  const ws=[...shuffle(p.filter(w=>!seen.includes(w.id))),...shuffle(p.filter(w=>seen.includes(w.id))),...shuffle(o)].slice(0,4);
  D.esn=[...seen,...ws.map(w=>w.id)].slice(-30);sv();
  J_E={lv,ws,i:0,lamps:[7,6,5][lv],pts:0,ok:0,bad:0,run:0,best:0,t0:Date.now()};pushView();jEniNew()}
function jEniNew(){const E=J_E;E.g=new Set();E.miss=0;E.cl=1;jEniDraw()}
function jEniDraw(){
  jRunSave("enigma");const E=J_E,w=E.ws[E.i],A=jNz(w.a),left=E.lamps-E.miss,solved=[...A].every(ch=>!/[A-ZÑ]/.test(ch)||E.g.has(ch));
  view(`${jTop(`<b>📜 Enigma ${E.i+1} de ${E.ws.length}</b>`,`<span class="jpill">🪔 ${left}</span>`)}
  <section class="jeni"><div class="jlamps" aria-label="${left} lámparas encendidas">${Array.from({length:E.lamps},(_,k)=>`<i class="${k<left?"on":""}">🪔</i>`).join("")}</div>
  <ol class="jdc">${w.cl.slice(0,E.cl).map((c,k)=>`<li class="${k===E.cl-1?"new":""}"><span>Pista ${k+1}</span>${esc(c)}</li>`).join("")}</ol>
  <div class="jword" aria-label="Palabra secreta">${[...A].map(ch=>ch===" "?'<i class="sp"></i>':/[A-ZÑ]/.test(ch)?`<i class="${E.g.has(ch)?"on":""}">${E.g.has(ch)?ch:""}</i>`:`<i class="on">${ch}</i>`).join("")}</div>
  ${E.cl<5?'<button type="button" class="btn ghost sm" id="jecl">📖 Otra pista (apaga una lámpara)</button>':""}</section>
  <div class="jkeys">${J_AB.map(k=>`<button type="button" class="jk${E.g.has(k)?(A.includes(k)?" ok":" no"):""}" data-k="${k}" ${E.g.has(k)?"disabled":""}>${k}</button>`).join("")}</div>`,"play");
  $("#ex").onclick=()=>jPause(jEniDraw,"enigma");
  const cl=$("#jecl");if(cl)cl.onclick=()=>{if(left<=1){toast("Te queda una sola lámpara");return}E.cl++;E.miss++;Snd.play("click");jEniDraw()};
  $$(".jk").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(E.g.has(k))return;E.g.add(k);
    if(A.includes(k)){Snd.play("ok");vib(15)}else{E.miss++;Snd.play("bad");vib(40)}
    const sol=[...A].every(ch=>!/[A-ZÑ]/.test(ch)||E.g.has(ch)),lost=E.lamps-E.miss<=0;
    if(sol||lost)jEniDone(sol);else jEniDraw()});
  if(solved)jEniDone(true)}
function jEniDone(good){
  const E=J_E,w=E.ws[E.i],left=Math.max(0,E.lamps-E.miss),gain=good?100+left*40:0;
  if(good){E.ok++;E.run++;E.best=Math.max(E.best,E.run);E.pts+=gain}else{E.bad++;E.run=0}
  logAnswer(w,good);const last=E.i+1>=E.ws.length;
  showSheet({good,title:good?`¡Lo descubriste! <b>+${gain}</b>`:"Se apagaron las lámparas",note:`Era <b>${esc(w.a)}</b> · <small>${esc(w.r)}</small>`,auto:false,
    btn:last?"Ver resultado":"Siguiente enigma",btnCls:good?"green":"blue",next:()=>{E.i++;if(!last)jEniNew();else jEniEnd()}})}
function jEniEnd(){const E=J_E;
  jResult({g:"enigma",score:E.pts,ok:E.ok,bad:E.bad,secs:(Date.now()-E.t0)/1000,best:E.best,stars:jStarsOf(E.ok,4,3,2),
    msg:`Descifraste ${E.ok} de ${E.ws.length} enigmas.`,rows:`<div><span>📜 Enigmas</span><b>${E.ok} de ${E.ws.length}</b></div>`,again:()=>jEni(E.lv)})}

/* ---------- 3 · Viaje por la Biblia: un mapa con caminos del monte y del valle ---------- */
let J_V=null;const J_VN=12;
function jVia(lv){J_V={lv,pos:0,prov:[4,3,2][lv],turns:0,pts:0,ok:0,bad:0,run:0,best:0,used:new Set(),t0:Date.now()};pushView();jViaMap()}
function jViaMap(msg){
  jRunSave("viaje");const V=J_V,b=BLK[Math.min(5,Math.floor(V.pos/2))];
  const pts=Array.from({length:J_VN+1},(_,i)=>{const r=Math.floor(i/4),c=r%2?3-i%4:i%4;return[30+c*100,40+r*80]});
  const path=pts.map((p,i)=>(i?"L":"M")+p[0]+" "+p[1]).join(""),me=pts[V.pos];
  view(`${jTop(`<b>🧭 Viaje por la Biblia</b>`,`<span class="jpill">🍞 ${V.prov}</span>`)}
  <section class="jvia"><svg viewBox="0 0 360 ${pts[J_VN][1]+40}" class="jvmap" role="img" aria-label="Estás en la etapa ${V.pos} de ${J_VN}">
    <path d="${path}" fill="none" stroke="#f2b01e" stroke-width="6" stroke-dasharray="2 10" stroke-linecap="round" opacity=".7"/>
    ${pts.map((p,i)=>{const bk=BLK[Math.min(5,Math.floor(i/2))];return`<g><circle cx="${p[0]}" cy="${p[1]}" r="${i===J_VN?16:11}" fill="${i<V.pos?bk.c:i===J_VN?"#f2b01e":"#14245e"}" stroke="#ffe08a" stroke-width="2"/>${i%2===0&&i<J_VN?`<text x="${p[0]}" y="${p[1]+5}" font-size="12" text-anchor="middle">${bk.e}</text>`:i===J_VN?`<text x="${p[0]}" y="${p[1]+6}" font-size="16" text-anchor="middle">⭐</text>`:""}</g>`}).join("")}
    <g class="jvme" style="transform:translate(${me[0]}px,${me[1]-22}px)"><circle r="13" fill="#fff6d2" stroke="#7a4a00" stroke-width="2"/><text y="5" font-size="15" text-anchor="middle">🚶</text></g></svg>
  <p class="jtx">${msg||`Etapa ${V.pos} de ${J_VN} · estás en ${b.e} <b>${b.n}</b>. Elige tu camino:`}</p></section>
  <div class="jpath"><button type="button" class="jpb hi" id="jvh"><i>🏔️</i><b>Camino del monte</b><small>Pregunta difícil · avanzas 2</small></button><button type="button" class="jpb lo" id="jvl"><i>🌾</i><b>Camino del valle</b><small>Pregunta fácil · avanzas 1</small></button></div>`,"play");
  $("#ex").onclick=()=>jPause(()=>jViaMap(msg),"viaje");
  $("#jvh").onclick=()=>jViaAsk(2);$("#jvl").onclick=()=>jViaAsk(1)}
function jViaAsk(st){
  const V=J_V,bi=Math.min(5,Math.floor(V.pos/2)),lvq=st===2?Math.min(2,V.lv+1):Math.max(0,V.lv-1);
  const q=Object.assign({},jTake(jPool(lvq,x=>x.b===bi&&x.l===lvq).concat(jPool(lvq,x=>x.b===bi)),V.used));V.turns++;jRunSave("viaje",1);
  view(`${jTop(`<b>${st===2?"🏔️ Monte":"🌾 Valle"} · ${BLK[bi].e} ${BLK[bi].s}</b>`,V.lv===2?jRing():`<span class="jpill">🍞 ${V.prov}</span>`)}${jQHTML(q,st===2?"Si aciertas avanzas 2 etapas":"Si aciertas avanzas 1 etapa")}`,"play");
  $("#ex").onclick=jPauseQ;
  const fin=jQBind(q,good=>{let m;
    if(good){V.ok++;V.run++;V.best=Math.max(V.best,V.run);const a=Math.min(st,J_VN-V.pos);V.pos+=a;V.pts+=a*100;m=`Avanzaste ${a} etapa${a>1?"s":""}.`}
    else{V.bad++;V.run=0;V.prov--;m="Perdiste una provisión 🍞 y te quedaste en el mismo lugar."}
    jRunSave("viaje");
    const over=V.pos>=J_VN||V.prov<=0;
    showSheet({good,q,title:good?"¡Adelante!":"Camino cerrado",note:m,btn:over?"Ver resultado":"Seguir el viaje",btnCls:good?"green":"blue",next:()=>over?jViaEnd():jViaMap()})});
  if(V.lv===2)Tm.start(18,ringTick,()=>fin(-1))}
function jViaEnd(){const V=J_V,arr=V.pos>=J_VN;if(arr)V.pts+=300+V.prov*50;
  jResult({g:"viaje",score:V.pts,ok:V.ok,bad:V.bad,secs:(Date.now()-V.t0)/1000,best:V.best,win:arr,stars:arr?(V.prov>=2?3:2):V.pos>=6?1:0,
    msg:arr?`¡Recorriste toda la Biblia en ${V.turns} turnos!`:`Llegaste a la etapa ${V.pos} de ${J_VN}.`,
    rows:`<div><span>🧭 Etapas</span><b>${V.pos} de ${J_VN}</b></div><div><span>🍞 Provisiones</span><b>${V.prov}</b></div><div><span>🔁 Turnos</span><b>${V.turns}</b></div>`,again:()=>jVia(V.lv)})}

/* ---------- 4 · Encuentra el error: una palabra del versículo está cambiada ---------- */
let J_ER=null;
function jErr(lv){
  const qs=czPool(8).filter(q=>q.tk);if(qs.length<6){toast("No se pudo armar la partida, intenta de nuevo");return}
  J_ER={lv,qs:qs.slice(0,8),i:0,tries:lv===0?2:1,pts:0,ok:0,bad:0,run:0,best:0,t0:Date.now()};pushView();jErrQ()}
function jErrQ(){
  J_ER.ans=0;jRunSave("error",1);const R=J_ER,q=R.qs[R.i];R.ph=1;R.left=R.tries;R.ts=Date.now();
  const words=q.tk.map((t,k)=>k===q.wi?{w:t.pre+q.d[0]+t.post,bad:1}:{w:t.raw});
  view(`${jTop(`<b>🔍 Versículo ${R.i+1} de ${R.qs.length}</b>`,jRing())}
  <section class="jerr"><span class="jdk">📖 ${esc(q.r)}</span><p class="jtx">Toca la palabra que <b>no</b> dice el versículo.</p>
  <p class="jvw">${words.map((x,k)=>`<button type="button" class="jw" data-k="${k}">${esc(x.w)}</button>`).join(" ")}</p><div id="jer2"></div></section>`,"play");
  $("#ex").onclick=jPauseQ;
  $$(".jw").forEach(b=>b.onclick=()=>jErrTap(+b.dataset.k,b));
  Tm.start([40,25,15][R.lv],ringTick,()=>jErrFail(true))}
function jErrTap(k,b){
  const R=J_ER,q=R.qs[R.i];if(R.ph!==1)return;
  if(k===q.wi){R.ph=2;b.classList.add("found");Snd.play("ok");vib(20);R.p1=1;
    const o=shuffle([q.a,q.d[1],q.d[2]]);R.o=o;$$(".jw").forEach(x=>x.disabled=true);
    $("#jer2").innerHTML=`<p class="jtx">¡Bien visto! ¿Qué palabra va en su lugar?</p><div class="opts">${o.map((x,i)=>`<button class="opt" data-i="${i}"><span class="ltr">${"ABC"[i]}</span><span>${esc(x)}</span></button>`).join("")}</div>`;
    $$("#jer2 .opt").forEach(x=>x.onclick=()=>jErrFix(+x.dataset.i))}
  else{R.left--;b.classList.add("wrong");b.disabled=true;Snd.play("bad");vib(40);if(R.left<=0)jErrFail(false);else toast("Esa está bien. Te queda 1 intento")}}
function jErrFix(i){
  const R=J_ER,q=R.qs[R.i];if(R.ph!==2)return;R.ph=3;Tm.stop();const good=R.o[i]===q.a,t=(Date.now()-R.ts)/1000;
  $$("#jer2 .opt").forEach((o,x)=>{o.disabled=true;o.classList.add(R.o[x]===q.a?"ok":x===i?"bad":"dim")});
  const gain=100+(good?100:0)+Math.max(0,Math.round(([40,25,15][R.lv]-t)*3));R.pts+=gain;R.ok++;R.run++;R.best=Math.max(R.best,R.run);logAnswer(q,true);if(good){Snd.play("ok");burstAt($(".opt.ok"))}
  jErrNext(true,`${good?"¡Perfecto!":"Encontraste el error, pero la palabra era otra."} <b>+${gain}</b>`,q)}
function jErrFail(time){const R=J_ER,q=R.qs[R.i];if(R.ph===3)return;R.ph=3;Tm.stop();R.bad++;R.run=0;logAnswer(q,false);Snd.play("bad");
  $$(".jw").forEach(x=>{x.disabled=true;if(+x.dataset.k===q.wi)x.classList.add("found")});jErrNext(false,time?"Se acabó el tiempo":"No era esa",q)}
function jErrNext(good,title,q){const R=J_ER,last=R.i+1>=R.qs.length;R.ans=1;jRunSave("error");
  showSheet({good,title,note:`La palabra cambiada era «${esc(q.d[0])}»; el versículo dice «<b>${esc(q.a)}</b>».`,q,btn:last?"Ver resultado":"Siguiente versículo",btnCls:good?"green":"blue",next:()=>{R.i++;last?jErrEnd():jErrQ()}})}
function jErrEnd(){const R=J_ER;
  jResult({g:"error",score:R.pts,ok:R.ok,bad:R.bad,secs:(Date.now()-R.t0)/1000,best:R.best,stars:jStarsOf(R.ok,8,6,4),msg:`Encontraste ${R.ok} de ${R.qs.length} errores.`,
    rows:`<div><span>🔍 Errores hallados</span><b>${R.ok} de ${R.qs.length}</b></div>`,again:()=>jErr(R.lv)})}

/* ---------- 5 · Carrera contra el tiempo: dos opciones, metas que suman segundos ---------- */
let J_K=null;
function jCar(lv){J_K={lv,qs:jPool(lv),used:new Set(),dist:0,run:0,best:0,pts:0,ok:0,bad:0,t0:Date.now(),cp:[10,8,6][lv]};pushView();jCarQ();Tm.start(75,jCarTick,jCarEnd)}
function jCarTick(l,t){const e=$("#jkt");if(e)e.textContent=Math.ceil(l);const b=$(".jkt");if(b)b.classList.toggle("warn",l<=10);if(l<=5&&l>0&&Math.ceil(l)!==lastSec){lastSec=Math.ceil(l);Snd.play("time")}}
function jCarQ(){
  const K=J_K,q=Object.assign({},jTake(K.qs,K.used)),rr=K.on?rng(K.s+K.used.size*7919):null, /* en línea: las mismas opciones para todos */
    wr=q.d[K.on?Math.floor(rr()*q.d.length):jRi(0,q.d.length-1)],sw=K.on?rr()<.5:jRnd()<.5,o=sw?[wr,q.a]:[q.a,wr],mul=K.run>=6?3:K.run>=3?2:1,next=Math.ceil((K.dist+1)/5)*5;
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Salir">${ico("close")}</button><div class="jgm"><span class="jkt">⏱️ <b id="jkt">${Math.ceil(Tm.left||75)}</b> s</span></div><span class="jpill">×${mul}</span></div>
  ${K.on?'<div class="jksb" id="jksb" aria-live="off"></div>':""}<section class="jcar"><div class="jtrack" id="jtrack"><i class="jflag" style="left:${(next%25||25)/25*92}%">🏁</i><i class="jrun" style="left:${(K.dist%25)/25*92}%">🏃</i>${jCarRivalsHTML()}</div><p class="jtx">Distancia <b>${K.dist}</b> · próxima meta en ${next-K.dist} (+${K.cp} s)</p></section>
  <section class="jq"><p class="qtx">${esc(q.q)}</p></section><div class="jbin">${o.map((x,i)=>`<button type="button" class="jbo2 ${i?"r":"l"}" data-i="${i}">${esc(x)}</button>`).join("")}</div>`,"play");
  $("#ex").onclick=()=>modal(`<h3>Salir de la carrera</h3><p>El reloj sigue corriendo. ¿Terminar ahora?</p>`,[{t:"Seguir",cls:"gold"},{t:"Terminar",cls:"ghost",fn:()=>{Tm.stop();jCarEnd()}}]);
  $$(".jbo2").forEach(b=>b.onclick=()=>{if(K.lock)return;K.lock=1;const good=o[+b.dataset.i]===q.a;logAnswer(q,good);b.classList.add(good?"ok":"bad");
    if(good){K.ok++;K.run++;K.best=Math.max(K.best,K.run);K.dist++;K.pts+=50*mul;Snd.play("ok");vib(15);if(K.dist%5===0){Tm.add(K.cp);toast(`🏁 ¡Meta! +${K.cp} segundos`)}}
    else{K.bad++;K.run=0;Tm.left=Math.max(.5,Tm.left-3);Snd.play("bad");vib(50);toast(`Era «${esc(q.a)}» · −3 s`)}
    jCarSend();setTimeout(()=>{K.lock=0;if(!K.end)jCarQ()},good?250:900)})
  if(K.on)jCarRivals()}
function jCarEnd(){const K=J_K;if(K.end)return;K.end=1;Tm.stop();jCarSend(1);
  jResult({g:"carrera",online:K.on?1:0,score:K.pts,ok:K.ok,bad:K.bad,secs:(Date.now()-K.t0)/1000,best:K.best,stars:jStarsOf(K.dist,25,15,8),msg:`Recorriste una distancia de ${K.dist}.`,
    rows:`<div><span>🏃 Distancia</span><b>${K.dist}</b></div><div><span>🏁 Metas</span><b>${Math.floor(K.dist/5)}</b></div>`,again:()=>K.on&&RM?lobby():jCar(K.lv)})}

/* ---------- 6 · Los 66 libros: testamento, orden y qué libro sigue ---------- */
let J_L=null;
let J_66=null;const j66=()=>J_66||(J_66=BLK.flatMap((b,i)=>b.b.split(",").map(n=>({n,b:i,at:i<4}))));
function jLib(lv){j66();J_L={lv,r:1,pts:0,ok:0,bad:0,run:0,best:0,t0:Date.now()};pushView();jLibR1()}
const jLibHit=(g)=>{const L=J_L;if(g){L.ok++;L.run++;L.best=Math.max(L.best,L.run);L.pts+=50;Snd.play("ok");vib(12)}else{L.bad++;L.run=0;Snd.play("bad");vib(40)}};
function jLibR1(){
  const L=J_L;L.r1=shuffle(J_66).slice(0,[8,10,12][L.lv]);L.k=0;jLibR1Q()}
function jLibR1Q(){
  const L=J_L,b=L.r1[L.k];L.r=1;jRunSave("libros");
  view(`${jTop(`<b>📚 Ronda 1 de 3 · ${L.k+1}/${L.r1.length}</b>`)}<section class="jlib"><p class="jtx">¿En qué testamento está?</p><div class="jbook" style="--bc:${BLK[b.b].c}"><span>${esc(b.n)}</span></div></section>
  <div class="jbin"><button type="button" class="jbo2 l" data-a="1">📜 Antiguo Testamento</button><button type="button" class="jbo2 r" data-a="0">✝️ Nuevo Testamento</button></div>`,"play");
  $("#ex").onclick=()=>jPause(jLibR1Q,"libros");
  $$(".jbo2").forEach(x=>x.onclick=()=>{if(L.lock)return;L.lock=1;const g=(x.dataset.a==="1")===b.at;jLibHit(g);x.classList.add(g?"ok":"bad");if(!g)toast(`${esc(b.n)} está en el ${b.at?"Antiguo":"Nuevo"} Testamento`);
    setTimeout(()=>{L.lock=0;L.k++;L.k<L.r1.length?jLibR1Q():jLibR2()},g?350:1200)})}
function jLibR2(){const L=J_L;L.k=0;L.sets=[0,1].map(()=>{const n=[4,5,6][L.lv],st=jRi(0,66-n*(L.lv?2:1));return shuffle(L.lv?J_66.filter((_,i)=>i>=st&&i<st+n*2&&(i-st)%2===0):J_66.slice(st,st+n))});jLibR2Q()}
function jLibR2Q(){
  const L=J_L,set=L.sets[L.k];L.pl=[];L.r=2;jRunSave("libros");
  const draw=()=>{view(`${jTop(`<b>📚 Ronda 2 de 3 · ${L.k+1}/2</b>`)}<section class="jlib"><p class="jtx">Toca los libros en el orden en que aparecen en la Biblia.</p>
    <div class="jshelf">${L.pl.map(b=>`<span class="jbk2" style="--bc:${BLK[b.b].c}">${esc(b.n)}</span>`).join("")}${set.slice(L.pl.length).map(()=>'<span class="jbk2 e"></span>').join("")}</div>
    <div class="jlb">${set.map((b,i)=>`<button type="button" class="ocard" data-i="${i}" ${L.pl.includes(b)?"disabled":""}>${esc(b.n)}</button>`).join("")}</div>
    ${L.pl.length?'<button type="button" class="btn ghost sm" id="jlu">↩️ Deshacer</button>':""}</section>`,"play");
    $("#ex").onclick=()=>jPause(draw,"libros");if($("#jlu"))$("#jlu").onclick=()=>{L.pl.pop();draw()};
    $$(".jlb .ocard").forEach(x=>x.onclick=()=>{L.pl.push(set[+x.dataset.i]);Snd.play("click");if(L.pl.length<set.length)draw();else check()})};
  const check=()=>{const right=set.slice().sort((a,b)=>J_66.indexOf(a)-J_66.indexOf(b));let n=0;L.pl.forEach((b,i)=>{const g=b===right[i];if(g)n++;jLibHit(g)});
    showSheet({good:n===set.length,title:n===set.length?"¡Orden perfecto!":`${n} de ${set.length} en su lugar`,note:"El orden es: "+right.map(b=>"<b>"+esc(b.n)+"</b>").join(" → "),auto:false,btn:"Seguir",btnCls:n===set.length?"green":"blue",next:()=>{L.k++;L.k<2?jLibR2Q():jLibR3()}})};
  draw()}
function jLibR3(){const L=J_L;L.k=0;L.r3=shuffle(J_66.slice(0,65)).slice(0,5);jLibR3Q()}
function jLibR3Q(){
  const L=J_L,b=L.r3[L.k],i=J_66.indexOf(b),a=J_66[i+1],d=shuffle(J_66.filter(x=>x!==a&&x!==b&&Math.abs(J_66.indexOf(x)-i)<=(L.lv===2?3:8))).slice(0,3);
  const q={q:`¿Qué libro viene justo después de ${b.n}?`,a:a.n,d:d.map(x=>x.n)};L.r=3;jRunSave("libros",1);
  view(`${jTop(`<b>📚 Ronda 3 de 3 · ${L.k+1}/5</b>`,L.lv?jRing():"")}${jQHTML(q,"📖 ¿Qué libro sigue?")}`,"play");
  $("#ex").onclick=jPauseQ;
  const fin=jQBindRaw(q,g=>{jLibHit(g);setTimeout(()=>{L.k++;L.k<5?jLibR3Q():jLibEnd()},g?600:1400);if(!g)toast(`Después de ${esc(b.n)} viene ${esc(a.n)}`)});
  if(L.lv)Tm.start(L.lv===2?8:12,ringTick,()=>fin(-1))}
function jQBindRaw(q,cb){let done=0;const fin=i=>{if(done)return;done=1;Tm.stop();const g=i>=0&&q._o[i]===q.a;$$(".opts .opt").forEach((o,x)=>{o.disabled=true;o.classList.add(q._o[x]===q.a?"ok":x===i?"bad":"dim")});cb(g)};
  $$(".opts .opt").forEach(o=>o.onclick=()=>fin(+o.dataset.i));return fin}
function jLibEnd(){const L=J_L,tot=L.ok+L.bad;
  jResult({g:"libros",score:L.pts,ok:L.ok,bad:L.bad,secs:(Date.now()-L.t0)/1000,best:L.best,stars:jStarsOf(L.ok/tot,.9,.7,.5),msg:`Acertaste ${L.ok} de ${tot}.`,
    rows:`<div><span>📚 Aciertos</span><b>${L.ok} de ${tot}</b></div>`,again:()=>jLib(L.lv)})}

/* ---------- 7 · Las puertas del conocimiento: elige puerta, arriesga o guarda ---------- */
let J_P=null;const J_PD=[{n:"Bronce",l:0,v:100,c:"#c27a3a"},{n:"Plata",l:1,v:200,c:"#a9b8cc"},{n:"Oro",l:2,v:400,c:"#f2b01e"}];
function jPue(lv){J_P={lv,rooms:[6,8,10][lv],room:0,keys:3,bag:0,run:0,box:0,ok:0,bad:0,best:0,used:new Set(),t0:Date.now()};pushView();jPueRoom()}
function jPueRoom(){
  jRunSave("puertas");const P=J_P,bl=shuffle([0,1,2,3,4,5]).slice(0,3),mul=(1+.25*P.run).toFixed(2).replace(/\.?0+$/,"");P.bl=bl;
  view(`${jTop(`<b>🚪 Sala ${P.room+1} de ${P.rooms}</b>`,`<span class="jpill">🗝️ ${P.keys}</span>`)}
  <section class="jpue"><div class="jbag"><span>💰 Bolsa <b>${P.bag}</b>${P.run?` <small>×${mul} por racha</small>`:""}</span><span>🏛️ Guardado <b>${P.box}</b></span></div>
  <p class="jtx">Elige una puerta. Si fallas, pierdes una llave y lo que tengas en la bolsa.</p>
  <div class="jdoors">${J_PD.map((d,i)=>`<button type="button" class="jdoor" data-d="${i}" style="--dc:${d.c}"><span class="jdf"><i>${BLK[bl[i]].e}</i></span><b>${d.n}</b><small>${BLK[bl[i]].s} · +${d.v}</small></button>`).join("")}</div>
  ${P.bag?`<button type="button" class="btn green" id="jpg">🏛️ Guardar la bolsa (${P.bag})</button>`:""}</section>`,"play");
  $("#ex").onclick=()=>jPause(jPueRoom,"puertas");
  if($("#jpg"))$("#jpg").onclick=()=>{P.box+=P.bag;P.bag=0;P.run=0;Snd.play("win");toast("Bolsa guardada");jPueRoom()};
  $$(".jdoor").forEach(b=>b.onclick=()=>{const i=+b.dataset.d;b.classList.add("open");Snd.play("click");setTimeout(()=>jPueAsk(i),D.set.an===0?0:450)})}
function jPueAsk(i){
  const P=J_P,d=J_PD[i],bi=P.bl[i],q=Object.assign({},jTake(jPool(d.l,x=>x.b===bi&&x.l===d.l).concat(jPool(d.l,x=>x.b===bi)),P.used));jRunSave("puertas",1);
  view(`${jTop(`<b>🚪 Puerta de ${d.n}</b>`,P.lv===2?jRing():`<span class="jpill">🗝️ ${P.keys}</span>`)}${jQHTML(q,BLK[bi].e+" "+BLK[bi].s+" · vale "+d.v)}`,"play");
  $("#ex").onclick=jPauseQ;
  const fin=jQBind(q,good=>{let m;
    if(good){P.run++;P.ok++;P.best=Math.max(P.best,P.run);const g=Math.round(d.v*(1+.25*(P.run-1)));P.bag+=g;m=`+${g} a la bolsa${P.run>1?" (racha ×"+(1+.25*(P.run-1))+")":""}.`}
    else{P.bad++;P.keys--;m=P.bag?`Perdiste la bolsa (${P.bag}) y una llave.`:"Perdiste una llave.";P.bag=0;P.run=0}
    P.room++;jRunSave("puertas");const over=P.room>=P.rooms||P.keys<=0;
    showSheet({good,q,title:good?"¡Puerta superada!":"La puerta se cerró",note:m,btn:over?"Ver resultado":"Siguiente sala",btnCls:good?"green":"blue",next:()=>over?jPueEnd():jPueRoom()})});
  if(P.lv===2)Tm.start(16,ringTick,()=>fin(-1))}
function jPueEnd(){const P=J_P;P.box+=P.bag;P.bag=0;
  jResult({g:"puertas",score:P.box,ok:P.ok,bad:P.bad,secs:(Date.now()-P.t0)/1000,best:P.best,stars:jStarsOf(P.box,P.rooms*250,P.rooms*150,P.rooms*60),
    msg:P.keys>0?`Cruzaste las ${P.rooms} salas.`:`Te quedaste sin llaves en la sala ${P.room}.`,rows:`<div><span>🏛️ Tesoro guardado</span><b>${P.box}</b></div><div><span>🗝️ Llaves</span><b>${P.keys}</b></div>`,again:()=>jPue(P.lv)})}

/* ---------- 8 · Torneo bíblico: llave de 8 tribus, eliminación directa ----------
   Los rivales los maneja la app (no son personas): su porcentaje de acierto se muestra antes de cada partido. */
let J_R=null;const J_TRI=["Judá","Leví","Benjamín","Efraín","Rubén","Simeón","Dan","Neftalí"];
function jTor(lv){pushView();
  view(`${jBack("Torneo bíblico")}<section class="jtor"><p class="jtx">Elige la tribu que vas a representar. Las otras siete las maneja la app.</p>
  <div class="jtrib">${J_TRI.map((t,i)=>`<button type="button" class="jtb" data-t="${i}"><i>🛡️</i><b>${t}</b></button>`).join("")}</div></section>`,"play");
  jBindBack(()=>jCover("torneo"));
  $$(".jtb").forEach(b=>b.onclick=()=>{const me=+b.dataset.t,ord=shuffle(J_TRI.map((_,i)=>i).filter(i=>i!==me));ord.splice(jRi(0,7),0,me);
    J_R={lv,me,br:[ord],rd:0,pts:0,ok:0,bad:0,run:0,best:0,used:new Set(),qs:jPool(lv),t0:Date.now()};Snd.play("click");jTorBr()})}
const J_RN=["Cuartos de final","Semifinal","Final"],jTorAcc=R=>[55,65,75][R.rd]+R.lv*8;
function jTorBr(){
  J_R.m=null;jRunSave("torneo");const R=J_R,cols=R.br.map((r,k)=>`<div class="jbc"><small>${J_RN[k]||"Campeón"}</small>${r.map(t=>`<span class="${t===R.me?"me":""}">${J_TRI[t]}</span>`).join("")}</div>`).join("");
  const r=R.br[R.rd],i=r.indexOf(R.me),opp=r[i^1];
  view(`${jTop(`<b>🏆 ${J_RN[R.rd]}</b>`)}<section class="jtor"><div class="jbrk">${cols}</div>
  <div class="jvs2"><b>${J_TRI[R.me]}</b><i>VS</i><b>${J_TRI[opp]}</b></div><p class="jtx">5 preguntas. La app acierta cerca del <b>${jTorAcc(R)} %</b> en esta ronda. Si empatan, hay muerte súbita.</p>
  <button type="button" class="btn gold" id="jtg">¡A jugar! ${ico("play")}</button></section>`,"play");
  $("#ex").onclick=()=>jPause(jTorBr,"torneo");$("#jtg").onclick=()=>{R.m={opp,i:0,me:0,op:0,sd:0};jTorQ()}}
function jTorQ(){
  const R=J_R,M=R.m,q=Object.assign({},jTake(R.qs,R.used)),opGood=jRnd()*100<jTorAcc(R);jRunSave("torneo",1); /* el resultado del rival se decide antes de mostrar la pregunta */
  view(`${jTop(`<b>${M.sd?"⚡ Muerte súbita":"Pregunta "+(M.i+1)+" de 5"}</b>`,jRing())}<div class="jscb"><span>${J_TRI[R.me]} <b>${M.me}</b></span><span><b>${M.op}</b> ${J_TRI[M.opp]}</span></div>${jQHTML(q)}`,"play");
  $("#ex").onclick=jPauseQ;
  const fin=jQBind(q,good=>{if(good){M.me++;R.ok++;R.run++;R.best=Math.max(R.best,R.run);R.pts+=100}else{R.bad++;R.run=0}if(opGood)M.op++;M.i++;
    const done=M.sd?M.me!==M.op:M.i>=5,tie=!M.sd&&M.i>=5&&M.me===M.op;if(tie)M.sd=1;jRunSave("torneo");
    showSheet({good,q,title:(good?"¡Correcto!":"Incorrecto")+` · ${J_TRI[M.opp]} ${opGood?"acertó":"falló"}`,note:`Marcador: <b>${M.me} – ${M.op}</b>${tie?" · ¡muerte súbita!":""}`,auto:false,
      btn:done&&!tie?"Ver el resultado del partido":"Siguiente pregunta",btnCls:good?"green":"blue",next:()=>done&&!tie?jTorMatch():jTorQ()})});
  Tm.start([20,15,10][R.lv],ringTick,()=>fin(-1))}
function jTorMatch(){
  const R=J_R,M=R.m,won=M.me>M.op,r=R.br[R.rd],nx=[];
  for(let k=0;k<r.length;k+=2){const a=r[k],b=r[k+1];nx.push(a===R.me||b===R.me?(won?R.me:M.opp):(jRnd()<.5?a:b))}
  if(won)R.pts+=300;R.br.push(nx);R.rd++;
  if(!won||R.rd>=3){if(won)R.pts+=500;jTorEnd(won);return}
  Snd.play("win");modal(`<h3>🎉 ¡${J_TRI[R.me]} pasa a la ${J_RN[R.rd].toLowerCase()}!</h3><p>Ganaste ${M.me} a ${M.op}.</p>`,[{t:"Seguir",cls:"gold",fn:jTorBr}])}
function jTorEnd(champ){const R=J_R,reach=champ?3:R.rd-1;
  jResult({g:"torneo",score:R.pts,ok:R.ok,bad:R.bad,secs:(Date.now()-R.t0)/1000,best:R.best,win:champ?1:0,stars:champ?3:reach>=2?2:reach>=1?1:0,
    msg:champ?`¡${J_TRI[R.me]} es campeona del torneo!`:`${J_TRI[R.me]} quedó en ${J_RN[R.rd-1].toLowerCase()}.`,
    rows:`<div><span>🏆 Llegaste a</span><b>${champ?"Campeón":J_RN[R.rd-1]}</b></div>`,again:()=>jTor(R.lv)})}

/* =====================================================================
   RETOMAR PARTIDAS de los juegos nuevos (menos la Carrera, que es contra reloj)
   - Se guarda el estado en puntos seguros (mapa, sala, etapa, versículo, llave del torneo).
   - Si se cierra la app en medio de una pregunta, al volver esa pregunta cuenta como fallada:
     así no se puede «cambiar» una pregunta difícil cerrando la app.
   - Se borra al terminar la partida o al empezar otra.
   ===================================================================== */
const J_RUNV=1,J_RUNTTL=14*864e5;
const J_RUN={
  tesoro:{get:()=>J_T,set:x=>J_T=x,skip:["qs"],fix:T=>{T.qs=jPool(T.lv)},go:()=>jTesMap(),
    pen:T=>{T.sh--;T.bad++;T.run=0;T.last="Cerraste la app en medio de una pregunta: esa pala se perdió."},over:T=>T.sh<=0,end:()=>jTesEnd(),
    lbl:T=>`${T.sh} pala${T.sh===1?"":"s"} · ${Object.keys(T.dug).length} pozos`},
  enigma:{get:()=>J_E,set:x=>J_E=x,go:()=>jEniDraw(),lbl:E=>`Enigma ${E.i+1} de ${E.ws.length}`},
  viaje:{get:()=>J_V,set:x=>J_V=x,go:()=>jViaMap(),pen:V=>{V.prov--;V.bad++;V.run=0},over:V=>V.prov<=0,end:()=>jViaEnd(),
    lbl:V=>`Etapa ${V.pos} de ${J_VN} · ${V.prov} provisiones`},
  error:{get:()=>J_ER,set:x=>J_ER=x,fix:R=>{if(R.ans){R.i++;R.ans=0;R.pend=0}},go:()=>jErrQ(),pen:R=>{R.bad++;R.run=0;R.i++},over:R=>R.i>=R.qs.length,end:()=>jErrEnd(),
    lbl:R=>`Versículo ${R.i+1} de ${R.qs.length}`},
  libros:{get:()=>J_L,set:x=>J_L=x,fix:L=>{const B=n=>j66().find(b=>b.n===n.n)||n;["r1","r3"].forEach(k=>{if(L[k])L[k]=L[k].map(B)});if(L.sets)L.sets=L.sets.map(s=>s.map(B))},
    go:()=>{const L=J_L;L.r===3?jLibR3Q():L.r===2?jLibR2Q():jLibR1Q()},pen:L=>{L.bad++;L.run=0;L.k++},
    over:L=>L.r===3&&L.k>=5,end:()=>jLibEnd(),lbl:L=>`Ronda ${L.r} de 3`},
  puertas:{get:()=>J_P,set:x=>J_P=x,go:()=>jPueRoom(),pen:P=>{P.bad++;P.keys--;P.bag=0;P.run=0;P.room++},over:P=>P.room>=P.rooms||P.keys<=0,end:()=>jPueEnd(),
    lbl:P=>`Sala ${P.room+1} de ${P.rooms} · ${P.keys} llaves`},
  torneo:{get:()=>J_R,set:x=>J_R=x,skip:["qs"],fix:R=>{R.qs=jPool(R.lv)},go:()=>J_R.m?jTorQ():jTorBr(),
    pen:R=>{if(R.m){R.bad++;R.run=0;R.m.i++;if(jRnd()*100<jTorAcc(R))R.m.op++;if(!R.m.sd&&R.m.i>=5&&R.m.me===R.m.op)R.m.sd=1}},
    over:R=>!!R.m&&(R.m.sd?R.m.me!==R.m.op:R.m.i>=5&&R.m.me!==R.m.op),end:()=>jTorMatch(),
    lbl:R=>`${J_RN[R.rd]}${R.m?" · pregunta "+Math.min(5,R.m.i+1):""}`},
  ordena:{get:()=>J_O,set:x=>J_O=x,go:()=>jOrdRound(),lbl:O=>`Historia ${O.i+1} de ${O.rounds.length}`},
  batalla:{get:()=>J_B,set:x=>J_B=x,go:()=>J_B.j===0&&!(J_B.bs[J_B.i].r||[]).length?jBatIntro():jBatQ(),
    pen:B=>{const R=B.bs[B.i];R.r=R.r||[];if(R.r[B.j]===undefined){R.r[B.j]=false;B.bad++;B.run=0}B.j++;R.lock=-1;if(B.j>=R.qs.length){if(R.w>=3)B.win++;B.i++;B.j=0}},
    over:B=>B.i>=B.bs.length,end:()=>jBatEnd(),lbl:B=>`Batalla ${Math.min(B.i+1,B.bs.length)} de ${B.bs.length}`},
  detective:{get:()=>J_D,set:x=>J_D=x,go:()=>jDetCase(),
    pen:Dd=>{const C=Dd.cs[Dd.i];if(C&&!C.done){C.done=1;C.r=false;Dd.bad++;Dd.run=0}Dd.i++;Dd.n=Dd.lv===0?2:1},
    over:Dd=>Dd.i>=Dd.cs.length,end:()=>jDetEnd(),lbl:Dd=>`Caso ${Math.min(Dd.i+1,Dd.cs.length)} de ${Dd.cs.length}`},
  memoria:{get:()=>J_M,set:x=>J_M=x,fix:M=>{const m={};M.cards.forEach(c=>{c.p=m[c.p.id]||(m[c.p.id]=c.p);if(!c.ok)c.up=0});M.open=[];M.lock=0},
    go:()=>jMemPaint(),lbl:M=>`${M.found} de ${M.np} parejas`}};
function jRunSave(g,pend){
  const X=J_RUN[g],S=X&&X.get();if(!S)return;S.pend=pend?1:0;
  try{const skip=new Set(X.skip||[]);
    const s=JSON.stringify(S,function(k,v){if(this===S&&skip.has(k))return undefined;if(v instanceof Set)return{$s:[...v]};return v});
    if(s.length>60000)return;D.run={g,v:J_RUNV,ts:Date.now(),s};sv()}catch(e){}}
function jRunClear(){if(D.run){D.run=null;sv()}}
function jRunInfo(){
  const r=D.run;if(!r||typeof r!=="object"||!J_RUN[r.g]||r.v!==J_RUNV||!(Date.now()-r.ts<J_RUNTTL))return null;
  try{const S=JSON.parse(r.s,(k,v)=>v&&typeof v==="object"&&Array.isArray(v.$s)?new Set(v.$s):v);return{g:r.g,S}}catch(e){return null}}
function jResume(){
  const R=jRunInfo();if(!R){jRunClear();return}
  const X=J_RUN[R.g],S=R.S;if(X.fix)X.fix(S);X.set(S);
  if(S.pend){S.pend=0;if(X.pen)X.pen(S)} /* se había cerrado en medio de una pregunta */
  pushView();Snd.play("click");
  if(X.over&&X.over(S)){jRunClear();X.end();return}
  X.go()}
function jRunCard(){
  const R=jRunInfo();if(!R)return"";const g=jG(R.g),X=J_RUN[R.g];
  return`<div class="jcont jmed" style="--gc:${g.c};--gc2:${g.c2}"><button type="button" class="jrgo" id="jrgo">${jArt(g.art,"jca")}<span><small>⏸ Partida a medias</small><b>${g.t}</b><small>${esc(X.lbl(R.S))}${R.S.pend?" · se cerró en una pregunta":""}</small></span><span class="jchev" aria-hidden="true">›</span></button><button type="button" class="jmedx" id="jrx" aria-label="Descartar la partida a medias">✕</button></div>`}
function jRunBind(){
  if($("#jrgo"))$("#jrgo").onclick=jResume;
  if($("#jrx"))$("#jrx").onclick=()=>modal(`<h3>Descartar la partida</h3><p>Se pierde lo que llevabas en esta partida. ¿Seguro?</p>`,[{t:"No",cls:"ghost"},{t:"Descartar",cls:"red",fn:()=>{jRunClear();jHome()}}])}

/* =====================================================================
   CARRERA CONTRA EL TIEMPO EN LÍNEA (modo «k» de las salas)
   Usa las mismas salas y reglas de Firebase que los demás modos en línea: cada jugador solo escribe
   su propia presencia (puntos y distancia). Todos reciben las mismas preguntas y las mismas dos
   opciones en el mismo orden, porque salen de la semilla de la partida.
   ===================================================================== */
function jCarOnline(g){
  if(!RM||g.pl.indexOf(ME)<0)return;
  G=null; /* que la clasificación no confunda esta carrera con un torneo anterior */
  RM.presence({score:0,i:0,done:0,rd:0,rs:""});
  J_K={lv:1,on:1,s:g.s,pl:g.pl.slice(),qs:shuffle(QSN,rng(g.s)),used:new Set(),dist:0,run:0,best:0,pts:0,ok:0,bad:0,t0:Date.now(),cp:8};
  pushView();jCarQ();Tm.start(75,jCarTick,jCarEnd)}
/* los corredores de los demás, sobre la misma pista */
function jCarRivalsHTML(){
  if(!RM||!J_K||!J_K.on)return"";
  return RM.peers().filter(p=>!p.isMe&&!p.gone&&J_K.pl.includes(p.presence.name)).map(p=>{const d=+p.presence.i||0;
    return`<i class="jriv" style="left:${(d%25)/25*92}%;--avc:${avc(p.presence.name||"A")}" title="${esc(p.presence.name||"")}">${esc((p.presence.name||"?").slice(0,1).toUpperCase())}${d>=25?"<small>+"+Math.floor(d/25)+"</small>":""}</i>`}).join("")}
function jCarRivals(){
  const t=$("#jtrack");if(!t)return;t.querySelectorAll(".jriv").forEach(e=>e.remove());t.insertAdjacentHTML("beforeend",jCarRivalsHTML());
  const sb=$("#jksb");if(sb&&RM)sb.innerHTML=byScore().filter(p=>J_K.pl.includes(p.presence.name)).slice(0,4).map((p,i)=>`<span class="${p.isMe?"me":""}">${["🥇","🥈","🥉"][i]||i+1+"."} ${esc((p.presence.name||"").slice(0,10))} <b>${+p.presence.i||0}</b></span>`).join("")}
function jCarSend(done){if(RM&&J_K&&J_K.on)RM.presence({score:J_K.pts,i:J_K.dist,done:done?1:0})}

/* =====================================================================
   FANTASÍA CRISTIANA: escenarios de las partidas (solo presentación)
   - El escenario sigue al bloque de la pregunta (pedido del dueño del proyecto):
     Pentateuco → Monte Sinaí · Históricos → Reino de Jerusalén · Poéticos → Jardines del Edén ·
     Profetas → Reino de los profetas · Evangelios y Hechos → Mar de Galilea · Cartas y Apocalipsis → Ciudad celestial.
   - No cambia preguntas, respuestas, puntos ni nada del juego en línea: solo el fondo y los adornos.
   - Respeta «Efectos» (apagados = fondo quieto, sin partículas) y el modo liviano.
   ===================================================================== */
const J_ESC=[
  {id:"sinai",n:"Monte Sinaí",e:"⛰️",a:"#1b0f3d",b:"#7a3b6e",c:"#f39a4a",g:"#ffb86b",p:"#ffd9a8"},
  {id:"jerusalen",n:"Reino de Jerusalén",e:"🏰",a:"#120b33",b:"#5a2a6e",c:"#e9a43a",g:"#ffd27a",p:"#fff0c2"},
  {id:"eden",n:"Jardines del Edén",e:"🌿",a:"#06231f",b:"#1d5c4a",c:"#9fe3a8",g:"#d7ffb0",p:"#f3ffd6"},
  {id:"profetas",n:"Reino de los profetas",e:"📜",a:"#0d0a2e",b:"#3b1f6b",c:"#c0475a",g:"#ff9a7a",p:"#ffd3c2"},
  {id:"galilea",n:"Mar de Galilea",e:"🌊",a:"#071a3d",b:"#1f4f8a",c:"#5fc6e8",g:"#bdf0ff",p:"#e6fbff"},
  {id:"celestial",n:"Ciudad celestial",e:"✨",a:"#1a1252",b:"#5b3fb3",c:"#f6d77a",g:"#fff3c4",p:"#ffffff"}];
const J_ESCB=[0,1,2,3,4,5]; /* bloque → escenario (mismo orden) */
let J_ESCNOW="";
/* siluetas de cada escenario (viewBox 0 0 400 800, anclado abajo) */
function jEscArt(s){
  const sky=`<defs><linearGradient id="es-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.a}"/><stop offset=".62" stop-color="${s.b}"/><stop offset="1" stop-color="${s.c}"/></linearGradient>
    <radialGradient id="es-g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${s.g}" stop-opacity=".9"/><stop offset="1" stop-color="${s.g}" stop-opacity="0"/></radialGradient>
    <linearGradient id="es-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient></defs>
    <rect width="400" height="800" fill="url(#es-s)"/>`;
  const stars=Array.from({length:26},(_,i)=>`<circle cx="${(i*97)%400}" cy="${(i*53)%330}" r="${i%5?.9:1.6}" fill="#fff" opacity="${.35+(i%4)*.15}"/>`).join("");
  const D2="#0a0620";
  switch(s.id){
  case"sinai":return sky+stars+`<circle class="es-glow" cx="200" cy="470" r="190" fill="url(#es-g)"/>
    <path d="M0 640L70 520 110 560 175 400 215 450 250 420 300 520 340 490 400 560V800H0z" fill="#2a1240" opacity=".85"/>
    <path d="M0 700L90 600 140 640 200 520 260 610 320 580 400 650V800H0z" fill="${D2}"/>
    <path d="M175 400l22 28 18-8 8 14" stroke="${s.g}" stroke-width="2" fill="none" opacity=".6"/>
    <g class="es-cloud" opacity=".55"><ellipse cx="190" cy="392" rx="70" ry="16" fill="#e7d3ff"/><ellipse cx="230" cy="382" rx="40" ry="13" fill="#fff"/></g>`;
  case"jerusalen":return sky+stars+`<circle class="es-glow" cx="200" cy="560" r="170" fill="url(#es-g)"/>
    <path d="M0 660h400V800H0z" fill="${D2}"/>
    <path d="M20 660v-70h30v-20h20v20h40v-50h16l12-16 12 16h16v50h40v-30h20v30h60v-60h20l10-20 10 20h20v60h40v-40h24v110z" fill="#1d0e36"/>
    <path d="M168 560a32 32 0 0 1 64 0z" fill="${s.c}" opacity=".85"/><rect x="164" y="560" width="72" height="40" fill="#1d0e36"/>
    ${[40,90,150,250,310,360].map(x=>`<rect x="${x}" y="612" width="6" height="10" fill="${s.g}" opacity=".7"/>`).join("")}`;
  case"eden":return sky+`<circle class="es-glow" cx="200" cy="420" r="200" fill="url(#es-g)"/>
    <path d="M0 640Q100 590 200 630T400 610V800H0z" fill="#0c3a2e"/><path d="M0 700Q120 660 220 700T400 690V800H0z" fill="#06231f"/>
    ${[[50,600],[330,590],[120,640],[270,650]].map(([x,y],i)=>`<g class="es-sway" style="transform-origin:${x}px ${y+60}px;animation-delay:-${i}s"><rect x="${x-4}" y="${y}" width="8" height="60" fill="#0a2a20"/><circle cx="${x}" cy="${y}" r="${30-i*3}" fill="#13574a"/><circle cx="${x-14}" cy="${y+10}" r="18" fill="#0f4a3e"/><circle cx="${x+15}" cy="${y+8}" r="17" fill="#18664f"/></g>`).join("")}
    <path d="M150 800Q190 720 200 690T250 640" stroke="#5fc6e8" stroke-width="14" fill="none" opacity=".5"/>`;
  case"profetas":return sky+stars+`<circle class="es-glow" cx="300" cy="480" r="170" fill="url(#es-g)"/>
    <path d="M0 680h400V800H0z" fill="${D2}"/>
    ${[40,110,290,360].map((x,i)=>`<rect x="${x}" y="${520+i%2*30}" width="22" height="${160-i%2*30}" fill="#1a0e30"/><rect x="${x-6}" y="${514+i%2*30}" width="34" height="10" fill="#241240"/>`).join("")}
    <path d="M130 680l70-120 70 120z" fill="#1a0e30"/><path d="M185 600h30v80h-30z" fill="${s.c}" opacity=".4"/>
    <g class="es-cloud" opacity=".45"><path d="M150 560c10-30 90-30 100 0" stroke="${s.g}" stroke-width="3" fill="none"/></g>`;
  case"galilea":return sky+stars+`<circle class="es-glow" cx="280" cy="300" r="120" fill="url(#es-g)"/><circle cx="280" cy="300" r="34" fill="${s.p}" opacity=".9"/>
    <path d="M0 560Q80 520 160 550T300 530 400 550V600H0z" fill="#0d2a55"/>
    <rect y="590" width="400" height="210" fill="#0a2550"/>
    <g class="es-wave">${[620,660,700,740].map((y,i)=>`<path d="M-40 ${y}q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="${s.c}" stroke-width="2" fill="none" opacity="${.5-i*.08}"/>`).join("")}</g>
    <path d="M272 610h16v-190" stroke="${s.p}" stroke-width="3" opacity=".25"/>
    <g class="es-boat"><path d="M120 640h90l-14 18h-62z" fill="#050d22"/><path d="M165 640v-56l30 50z" fill="#0b1836"/></g>`;
  default:return sky+stars+`<circle class="es-glow" cx="200" cy="430" r="230" fill="url(#es-g)"/>
    ${Array.from({length:9},(_,i)=>`<path d="M200 430L${200+Math.cos((i/9)*Math.PI+Math.PI)*600} ${430+Math.sin((i/9)*Math.PI+Math.PI)*600}" stroke="${s.p}" stroke-width="${10-i%3*3}" opacity=".07"/>`).join("")}
    <g class="es-cloud" opacity=".8"><ellipse cx="80" cy="690" rx="140" ry="50" fill="#e9defc"/><ellipse cx="330" cy="700" rx="150" ry="55" fill="#efe6ff"/><ellipse cx="200" cy="740" rx="230" ry="60" fill="#fff"/></g>
    <path d="M150 650V540a50 50 0 0 1 100 0v110" fill="none" stroke="${s.c}" stroke-width="10"/><path d="M168 650v-95a32 32 0 0 1 64 0v95" fill="${s.g}" opacity=".35"/>
    ${[120,280].map(x=>`<rect x="${x-10}" y="540" width="20" height="120" fill="${s.c}" opacity=".85"/><path d="M${x-14} 540l14-22 14 22z" fill="${s.c}"/>`).join("")}`}}
function jEscLayer(){
  let L=document.getElementById("jesc");
  if(!L){L=document.createElement("div");L.id="jesc";L.setAttribute("aria-hidden","true");document.body.insertBefore(L,document.body.firstChild)}return L}
/* activa el escenario del bloque b (o el celestial si no hay bloque) */
function jEsc(b){
  J_ESCK=1;if(D.set&&D.set.esc===0)return; /* por si en algún momento se agrega el interruptor */
  const s=J_ESC[J_ESCB[b]]||J_ESC[5],r=document.documentElement,L=jEscLayer();
  if(J_ESCNOW!==s.id){J_ESCNOW=s.id;
    const n=D.set.an===0?0:(typeof LITE!=="undefined"&&LITE?7:D.set.an===1?10:18);
    L.innerHTML=`<svg class="es-art" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">${jEscArt(s)}</svg><div class="es-light"></div>
      <div class="es-parts">${Array.from({length:n},(_,i)=>`<i style="left:${(i*37+11)%100}%;--d:${6+(i%5)*2}s;--w:-${(i*1.7).toFixed(1)}s;--s:${.5+(i%3)*.35}"></i>`).join("")}</div>`;
    L.style.setProperty("--esg",s.g);L.style.setProperty("--esp",s.p);L.classList.remove("es-in");void L.offsetWidth;L.classList.add("es-in")}
  if(r.dataset.esc!==s.id||r.dataset.theme!=="dark")quietly(()=>{r.dataset.esc=s.id;r.dataset.theme="dark"}); /* la partida se ve con los colores del tema oscuro: se lee bien sobre el escenario */
  jMusPlay(s.id); /* música de fondo del escenario (si está activada) */
  const h=document.querySelector(".qcard .qhead>div");if(h&&!h.querySelector(".jesn"))h.insertAdjacentHTML("beforeend",`<span class="jesn">${s.e} ${s.n}</span>`)}
/* al salir de la partida se vuelve al tema elegido en Configuración */
function jEscOff(){const r=document.documentElement;if(!r.dataset.esc)return;delete r.dataset.esc;jMusStop();quietly(applyTheme)}

/* ---------- corona: animación especial ---------- */
function jCrownFx(name,b){
  if(D.set.an===0||REDUCED)return;const B=BLK[b]||BLK[0];
  const o=document.createElement("div");o.className="jcrown";o.setAttribute("role","status");
  o.innerHTML=`<div class="jcr-rays" aria-hidden="true"></div><div class="jcr-box"><svg viewBox="0 0 120 90" class="jcr-c" aria-hidden="true"><defs><linearGradient id="jcrg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f2b01e"/><stop offset="1" stop-color="#8a5a00"/></linearGradient></defs>
    <path d="M10 70L4 22l30 22 26-38 26 38 30-22-6 48z" fill="url(#jcrg)" stroke="#5a3a00" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="70" width="100" height="14" rx="4" fill="url(#jcrg)" stroke="#5a3a00" stroke-width="3"/>
    <circle cx="60" cy="52" r="7" fill="${B.c}" stroke="#fff" stroke-width="2"/><circle cx="32" cy="58" r="5" fill="#d93a40"/><circle cx="88" cy="58" r="5" fill="#2f6fe0"/></svg>
    <b>¡Corona!</b><span>${esc(name)} · ${B.e} ${B.n}</span></div>`;
  document.body.appendChild(o);Snd.play("win");vib([40,40,120]);confetti(90);
  const bye=()=>{o.classList.add("out");setTimeout(()=>o.remove(),380)};o.onclick=bye;setTimeout(bye,2300)}
let J_ESCK=0;
function jEscMark(){J_ESCK=0;requestAnimationFrame(()=>{if(!J_ESCK)jEscOff()})}

/* =====================================================================
   VITRINA DE TROFEOS y animación al ganar una medalla
   Usa los datos de siempre (D.medals, D.crowns, D.torw, la Torre, los juegos): no guarda nada nuevo.
   ===================================================================== */
const J_TROF=()=>[
  {e:"🏆",t:"Campeón en línea",d:"Torneos en línea ganados",v:D.torw||0},
  {e:"🛡️",t:"Campeón de las tribus",d:"Torneos bíblicos ganados",v:jSt("torneo").win||0},
  {e:"👑",t:"Coronas",d:"Coronas ganadas en la ruleta",v:D.crowns||0},
  {e:"🗼",t:"Cima de la Torre",d:"Pisos conquistados",v:D.tower||0,of:10},
  {e:"📖",t:"Camino de la Biblia",d:"Capítulos completados",v:typeof jHisDone==="function"?jHisDone(0):0,of:12},
  {e:"🌟",t:"Grandes personajes",d:"Capítulos completados",v:typeof jHisDone==="function"?jHisDone(1):0,of:12},
  {e:"🔥",t:"Mejor racha",d:"Respuestas seguidas",v:D.best||0},
  {e:"🎭",t:"Colección",d:"Avatares y marcos",v:typeof jCos==="function"?jCos().a.length+jCos().f.length:0,of:typeof J_AVT!=="undefined"?J_AVT.length+J_FRM.length:0}];
function jVitrina(){
  if(VIEW!=="vitrina")pushView();jProg();
  const got=MEDALS.filter(m=>D.medals[m.id]),tro=J_TROF();
  const fd=d=>{try{return new Date(d+"T12:00:00").toLocaleDateString("es",{day:"numeric",month:"short",year:"numeric"})}catch(e){return d}};
  view(`${jBack("Vitrina de trofeos")}
  <section class="jvit">${jScene("#3b1f6b","#0b0a2e",260)}<div class="jvh"><span class="jvtc">🏆</span><h1>Tu vitrina</h1><p><b>${got.length}</b> de ${MEDALS.length} medallas</p>
    <span class="jxp"><i style="width:${Math.round(100*got.length/MEDALS.length)}%"></i></span></div></section>
  <h2 class="h2">Trofeos</h2><div class="jtro">${tro.map(t=>`<div class="jtr${t.v?" on":""}"><i aria-hidden="true">${t.e}</i><b>${t.v}${t.of?"<small>/"+t.of+"</small>":""}</b><span>${t.t}</span><small>${t.d}</small></div>`).join("")}</div>
  <h2 class="h2">Medallas</h2><div class="jvmd">${MEDALS.map(m=>{const on=D.medals[m.id];return`<button type="button" class="jmd${on?" on":""}" data-m="${m.id}" aria-label="${esc(m.t)}${on?", ganada":", bloqueada"}"><i aria-hidden="true">${on?m.e:"🔒"}</i><b>${esc(m.t)}</b></button>`}).join("")}</div>`,"vitrina");
  jBindBack();
  $$(".jmd").forEach(b=>b.onclick=()=>{const m=MEDALS.find(x=>x.id===b.dataset.m);if(!m)return;const on=D.medals[m.id];Snd.play("click");
    modal(`<div class="jprz"><div class="jpze${on?"":" off"}" aria-hidden="true">${on?m.e:"🔒"}</div><h3>${esc(m.t)}</h3><p>${esc(m.d)}</p><p class="note">${on?"Ganada el "+fd(on):"Todavía no la ganaste."}</p></div>`,[{t:"Cerrar",cls:"gold"}])})}
/* animación al ganar medallas: una por vez (máximo 3; si hay más, se dice cuántas) */
let J_MQ=[],J_MBUSY=0;
function jMedalFx(list){
  if(!list||!list.length||D.set.an===0||REDUCED)return;
  J_MQ.push(...list);if(!J_MBUSY)jMedalNext()}
function jMedalNext(){
  if(!J_MQ.length){J_MBUSY=0;return}J_MBUSY=1;
  const m=J_MQ.shift(),more=J_MQ.length>2?J_MQ.length-2:0;if(more)J_MQ=J_MQ.slice(0,2);
  const o=document.createElement("div");o.className="jcrown jmfx";o.setAttribute("role","status");
  o.innerHTML=`<div class="jcr-rays" aria-hidden="true"></div><div class="jcr-box"><div class="jmfx-m" aria-hidden="true"><span class="jmfx-r"></span><span class="jmfx-d"><i>${m.e}</i></span></div>
    <small class="jmfx-k">¡Nueva medalla!</small><b>${esc(m.t)}</b><span>${esc(m.d)}</span>${more?`<small class="jmfx-k">y ${more} más en tu vitrina</small>`:""}</div>`;
  document.body.appendChild(o);Snd.play("win");vib([30,30,80]);
  let gone=0;const bye=()=>{if(gone)return;gone=1;o.classList.add("out");setTimeout(()=>{o.remove();jMedalNext()},380)};o.onclick=bye;setTimeout(bye,2600)}

/* =====================================================================
   MÚSICA DE FONDO por escenario (se genera en el momento, sin archivos de audio)
   - Suena solo durante las partidas con escenario, con «Sonidos» y «Música de fondo» activados.
   - Cada escenario tiene su escala, sus acordes y su ritmo. Volumen bajo, con fundido al entrar y salir.
   - Se calla sola cuando la app pasa a segundo plano.
   ===================================================================== */
const J_MUS={
  sinai:    {bpm:56,root:50,sc:[0,2,3,5,7,9,10],ch:[[0,7,12],[-2,5,10],[3,10,15],[0,7,12]],pad:"triangle",lead:"sine",dens:.35,oct:12},
  jerusalen:{bpm:72,root:50,sc:[0,2,4,5,7,9,11],ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],pad:"sine",lead:"triangle",dens:.6,oct:12,harp:1},
  eden:     {bpm:66,root:53,sc:[0,2,4,6,7,9,11],ch:[[0,4,7,11],[2,6,9],[4,7,11],[0,4,7,11]],pad:"sine",lead:"sine",dens:.45,oct:24},
  profetas: {bpm:52,root:45,sc:[0,1,4,5,7,8,10],ch:[[0,7,12],[1,8,13],[0,7,12],[-2,5,10]],pad:"triangle",lead:"triangle",dens:.3,oct:12},
  galilea:  {bpm:76,root:55,sc:[0,2,4,7,9],ch:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]],pad:"sine",lead:"sine",dens:.7,oct:12,harp:1},
  celestial:{bpm:60,root:48,sc:[0,2,4,7,9,11],ch:[[0,4,7,14],[5,9,12,16],[-3,4,9,12],[7,11,14,19]],pad:"sine",lead:"sine",dens:.4,oct:24,bell:1}};
const JM={x:null,out:null,id:"",on:0,t:null,next:0,beat:0,rnd:1};
const jMf=n=>440*Math.pow(2,(n-69)/12);
function jMusOk(){return !!(D.set&&D.set.snd&&D.set.mus!==0&&!document.hidden)}
function jMusCtx(){
  if(JM.x)return JM.x;let x=null;try{x=Snd.unlock()}catch(e){}if(!x)return null;
  const lp=x.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;
  const g=x.createGain();g.gain.value=.0001;lp.connect(g);g.connect(x.destination);
  JM.x=x;JM.out=lp;JM.g=g;return x}
function jMusNote(f,t,d,type,v){const x=JM.x,o=x.createOscillator(),g=x.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.6,d*.3));g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(JM.out);o.start(t);o.stop(t+d+.05)}
function jMusPluck(f,t,v){const x=JM.x,o=x.createOscillator(),g=x.createGain();o.type="triangle";o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.connect(g);g.connect(JM.out);o.start(t);o.stop(t+1.7)}
function jMusTick(){
  if(!JM.on||!JM.x)return;const M=J_MUS[JM.id];if(!M)return;const x=JM.x,spb=60/M.bpm;
  while(JM.next<x.currentTime+.6){
    const t=Math.max(JM.next,x.currentTime+.02),b=JM.beat;
    if(b%4===0){const c=M.ch[(b/4)%M.ch.length];c.forEach(s=>jMusNote(jMf(M.root+s),t,spb*4.2,M.pad,.05))} /* acorde que dura un compás */
    JM.rnd=(JM.rnd*9301+49297)%233280;const r=JM.rnd/233280;
    if(r<M.dens){const deg=M.sc[Math.floor(r/M.dens*M.sc.length*2)%M.sc.length],n=M.root+M.oct+deg;
      if(M.harp)jMusPluck(jMf(n),t,.05);else jMusNote(jMf(n),t,spb*1.8,M.lead,.04);
      if(M.bell&&r<M.dens*.3)jMusNote(jMf(n+12),t+spb/2,spb*2.5,"sine",.025)}
    JM.next=t+spb;JM.beat++}}
function jMusPlay(id){
  if(!jMusOk()){jMusStop();return}
  const x=jMusCtx();if(!x)return;if(x.state==="suspended")x.resume().catch(()=>{});
  if(JM.on&&JM.id===id)return;
  const now=x.currentTime;JM.g.gain.cancelScheduledValues(now);JM.g.gain.setValueAtTime(Math.max(.0001,JM.g.gain.value),now);
  if(JM.on&&JM.id!==id){JM.g.gain.exponentialRampToValueAtTime(.0001,now+.5);setTimeout(()=>{JM.id=id;JM.next=JM.x.currentTime+.05;JM.beat=0;JM.g.gain.exponentialRampToValueAtTime(.9,JM.x.currentTime+1.2)},520)}
  else{JM.id=id;JM.next=now+.05;JM.beat=0;JM.g.gain.exponentialRampToValueAtTime(.9,now+1.5)}
  JM.on=1;if(!JM.t)JM.t=setInterval(jMusTick,200)}
function jMusStop(){
  if(!JM.on)return;JM.on=0;clearInterval(JM.t);JM.t=null;
  if(JM.x){const now=JM.x.currentTime;JM.g.gain.cancelScheduledValues(now);JM.g.gain.setValueAtTime(Math.max(.0001,JM.g.gain.value),now);JM.g.gain.exponentialRampToValueAtTime(.0001,now+.8)}}
/* se aplica al cambiar el interruptor o el sonido */
function jMusApply(){if(jMusOk()&&document.documentElement.dataset.esc)jMusPlay(document.documentElement.dataset.esc);else jMusStop()}
document.addEventListener("visibilitychange",()=>{if(document.hidden)jMusStop();else jMusApply()});

/* =====================================================================
   RANKING SEMANAL CON AMIGOS
   - XP de la semana = puntos ganados desde el lunes (hora del celular).
   - Se publica junto con el estado «en línea» en tu propio lugar de Firebase (pr-<tu código>),
     que es el único lugar donde puedes escribir: no se cambiaron las reglas.
   - Si ocultas tu estado «en línea» en Configuración, tu puntaje semanal tampoco se publica.
   ===================================================================== */
function jWkId(){const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return day(d)}
function jWk(){const id=jWkId();if(!D.wk||typeof D.wk!=="object"||D.wk.id!==id)D.wk={id,b:D.pts};return D.wk}
const jWkPts=()=>Math.max(0,Math.min(1e7,Math.round(D.pts-jWk().b)));
async function jRanking(){
  if(!D.name&&!D.skipName){askName(jRanking);return}
  if(VIEW!=="rank")pushView();frEnsure();jWk();
  const paint=(load)=>{
    const me={n:D.name||"Tú",p:jWkPts(),me:1,pic:D.pic},wk=jWkId();
    const fr=D.fr.map(f=>{const s=FST[f.i];return{n:f.n||"Amigo",p:s&&s.wk===wk?Math.max(0,Math.min(1e7,+s.ws||0)):0,none:!s||s.wk!==wk}});
    const all=[me,...fr].sort((a,b)=>b.p-a.p||(a.me?-1:b.me?1:0));let last=-1,pos=0;
    const mon=new Date(wk+"T00:00:00"),end=new Date(mon);end.setDate(end.getDate()+7);const left=Math.max(0,Math.ceil((end-Date.now())/864e5));
    view(`${jBack("Ranking de la semana")}
    <section class="jrk">${jScene("#2f6fe0","#0b1a45",200)}<div class="jrkh"><span>🏆</span><h1>Ranking semanal</h1><p>Semana del ${mon.toLocaleDateString("es",{day:"numeric",month:"long"})} · termina en ${left} día${left===1?"":"s"}</p></div></section>
    ${D.fr.length?`<div class="card jrkl">${all.map((p,i)=>{if(p.p!==last){pos=i+1;last=p.p}return`<div class="${p.me?"me":""}"><span class="jrkp">${["🥇","🥈","🥉"][pos-1]||pos+"."}</span><span class="${avCls(p.me?jMyPic():"")}${p.me?jMyFr():""}" style="--avc:${avc(p.n)}">${avIn(p.n,p.me?jMyPic():"")}</span><span class="jrkn">${esc(p.n)}${p.me?" (tú)":""}${p.none&&!p.me?"<small>sin puntos esta semana</small>":""}</span><b>${p.p.toLocaleString("es")}</b></div>`}).join("")}</div>`
      :`<div class="card"><p>Todavía no tienes amigos agregados. Agrégalos con tu código y compiten cada semana.</p><button type="button" class="btn gold" id="jrka">👥 Agregar amigos</button></div>`}
    ${load?'<p class="sub" style="text-align:center">Buscando los puntos de tus amigos…</p>':""}
    ${D.set.fon===0?'<p class="note">Tienes oculto tu estado «en línea», así que tus amigos no ven tu puntaje semanal. Lo cambias en Configuración.</p>':""}
    <p class="sub" style="text-align:center">Cuentan los puntos que ganas jugando desde el lunes. Se reinicia cada semana.</p>
    <button type="button" class="btn ghost" id="jrkr">🔄 Actualizar</button>`,"rank");
    jBindBack();if($("#jrka"))$("#jrka").onclick=amigos;$("#jrkr").onclick=()=>jRanking()};
  paint(D.fr.length>0);
  if(D.fr.length){await frBeat();await frStatusAll();if(VIEW==="rank")paint(false)}}

/* =====================================================================
   MODO HISTORIA · «Camino de la Biblia»
   Dos caminos de 12 capítulos, cada uno con 3 etapas (Descubre, Profundiza y el Jefe):
   · capítulos 0-11: «Camino de la Biblia», en el orden de los libros (desde la 6.5.0);
   · capítulos 12-23: «Grandes personajes» (6.7.0), un personaje o grupo por capítulo.
   Usa el motor de preguntas de siempre (modo «hist») con preguntas SOLO de los libros (y capítulos) de ese capítulo.
   Progreso en D.his = {"capítulo-etapa": estrellas}; los capítulos nuevos usan claves nuevas, el progreso anterior no cambia.
   ===================================================================== */
const J_HIS=[
  {t:"La creación y los comienzos",e:"🌍",b:0,bk:["Génesis"],cap:[1,11],d:"De la creación al diluvio y la torre de Babel."},
  {t:"Los patriarcas",e:"⛺",b:0,bk:["Génesis"],cap:[12,50],d:"Abraham, Isaac, Jacob y José: las promesas de Dios a una familia."},
  {t:"Éxodo y el desierto",e:"🔥",b:0,bk:["Éxodo","Levítico","Números","Deuteronomio"],d:"La salida de Egipto, la ley en el Sinaí y cuarenta años en el desierto."},
  {t:"La tierra prometida",e:"🏹",b:1,bk:["Josué","Jueces","Rut"],d:"La entrada a Canaán, los jueces y la fidelidad de Rut."},
  {t:"Los reyes de Israel",e:"👑",b:1,bk:["1 Samuel","2 Samuel","1 Reyes","1 Crónicas"],d:"Samuel, Saúl, David y Salomón."},
  {t:"Sabiduría y cantos",e:"🎵",b:2,bk:["Job","Salmos","Proverbios","Eclesiastés","Cantares"],d:"Los libros poéticos: oración, alabanza y sabiduría."},
  {t:"Los grandes profetas",e:"📜",b:3,bk:["Isaías","Jeremías","Lamentaciones","Ezequiel","Daniel"],d:"Las voces que llamaron al pueblo a volver a Dios."},
  {t:"Exilio y regreso",e:"🧱",b:3,bk:["2 Reyes","2 Crónicas","Esdras","Nehemías","Ester","Oseas","Joel","Amós","Abdías","Jonás","Miqueas","Nahúm","Habacuc","Sofonías","Hageo","Zacarías","Malaquías"],d:"La caída de los reinos, el exilio, el regreso y los profetas menores."},
  {t:"La vida de Jesús",e:"✝️",b:4,bk:["Mateo","Marcos","Lucas","Juan"],d:"Los cuatro evangelios: nacimiento, enseñanzas, muerte y resurrección."},
  {t:"La iglesia primitiva",e:"🕊️",b:4,bk:["Hechos"],d:"Pentecostés, los apóstoles y los viajes de Pablo."},
  {t:"Las cartas",e:"✉️",b:5,bk:["Romanos","1 Corintios","2 Corintios","Gálatas","Efesios","Filipenses","Colosenses","1 Tesalonicenses","2 Tesalonicenses","1 Timoteo","2 Timoteo","Tito","Filemón","Hebreos","Santiago","1 Pedro","2 Pedro","1 Juan","2 Juan","3 Juan","Judas"],d:"Lo que los apóstoles escribieron a las iglesias."},
  {t:"La revelación",e:"🌟",b:5,bk:["Apocalipsis"],d:"La visión de Juan y la esperanza final."},
  /* 6.7.0 · segundo camino: Grandes personajes (rg = libro, capítulo desde, capítulo hasta) */
  {t:"Abraham, el padre de la fe",e:"⭐",b:0,rg:[["Génesis",12,25]],d:"El llamado, la promesa, Isaac y el monte Moriah."},
  {t:"Jacob y José",e:"🧥",b:0,rg:[["Génesis",25,50]],d:"La escalera de Betel, las doce tribus y José en Egipto."},
  {t:"Moisés",e:"🔥",b:0,rg:[["Éxodo",1,40],["Números",1,36],["Deuteronomio",31,34]],d:"De la zarza que ardía al monte Nebo."},
  {t:"Josué y Caleb",e:"🎺",b:1,rg:[["Josué",1,24],["Números",13,14]],d:"Los espías fieles, el Jordán y los muros de Jericó."},
  {t:"Débora, Gedeón y Sansón",e:"⚔️",b:1,rg:[["Jueces",1,21]],d:"Los jueces que Dios levantó para librar a su pueblo."},
  {t:"Rut y Noemí",e:"🌾",b:1,rg:[["Rut",1,4]],d:"Lealtad, espigas en el campo de Booz y un redentor."},
  {t:"Samuel y Saúl",e:"🪔",b:1,rg:[["1 Samuel",1,15]],d:"El niño que oyó la voz de Dios y el primer rey de Israel."},
  {t:"David, el rey pastor",e:"🐑",b:1,rg:[["1 Samuel",16,31],["2 Samuel",1,24]],d:"De pastor en Belén a rey de todo Israel."},
  {t:"Elías y Eliseo",e:"🌪️",b:1,rg:[["1 Reyes",17,22],["2 Reyes",1,13]],d:"Fuego en el Carmelo, un carro de fuego y un manto doble."},
  {t:"Daniel, Ester y Nehemías",e:"🦁",b:3,rg:[["Daniel",1,12],["Ester",1,10],["Nehemías",1,13]],d:"Fieles a Dios lejos de casa: el foso, el palacio y los muros."},
  {t:"Pedro, el pescador",e:"🎣",b:4,rg:[["Hechos",1,12]],d:"Pentecostés, milagros y la iglesia en Jerusalén."},
  {t:"Pablo, apóstol de los gentiles",e:"✉️",b:4,rg:[["Hechos",13,28]],d:"Los viajes misioneros, las cárceles y el camino a Roma."}];
/* los dos caminos */
const J_HPT=[{t:"Camino de la Biblia",s:"Del Génesis al Apocalipsis",e:"📖",a:0},{t:"Grandes personajes",s:"De Abraham a Pablo",e:"🌟",a:12}];
const jHisPt=c=>c>=12?1:0;let J_HPART=0;
const J_HST=[{t:"Descubre",e:"🌱",n:6,need:4,lv:[0,1]},{t:"Profundiza",e:"📖",n:6,need:4,lv:[1,2]},{t:"Jefe del capítulo",e:"👑",n:8,need:6,lv:[2,1],tl:20}];
function jHis(){if(!D.his||typeof D.his!=="object"||Array.isArray(D.his))D.his={};return D.his}
const jHisSt=(c,s)=>+jHis()[c+"-"+s]||0;
const jHisOpen=c=>c%12===0||jHisSt(c-1,2)>0; /* el primer capítulo de cada camino está abierto */
/* capítulos completados: de un camino (p = 0 o 1) o de los dos */
const jHisDone=p=>J_HIS.filter((_,c)=>(p===undefined||jHisPt(c)===p)&&jHisSt(c,2)>0).length;
const jHisBk=C=>C.rg?C.rg.map(r=>r[0]):C.bk;
function jHisQs(c,s){
  const C=J_HIS[c],S=J_HST[s],cap=r=>{const m=String(r).match(/\s(\d+)(?::|$)/);return m?+m[1]:0};
  const inC=q=>{const b=bookOf(q.r);if(C.rg)return C.rg.some(([k,a,z])=>k===b&&cap(q.r)>=a&&cap(q.r)<=z);return C.bk.includes(b)&&(!C.cap||(cap(q.r)>=C.cap[0]&&cap(q.r)<=C.cap[1]))};
  const all=QS.filter(q=>!q.who&&!q.cz&&!q.tf&&inC(q));
  return[...shuffle(all.filter(q=>q.l===S.lv[0])),...shuffle(all.filter(q=>q.l===S.lv[1])),...shuffle(all.filter(q=>!S.lv.includes(q.l)))]}
function jHistoria(pt){
  if(pt===0||pt===1)J_HPART=pt;if(VIEW!=="hist")pushView();const P=J_HPT[J_HPART],cs=J_HIS.map((C,c)=>[C,c]).filter(([,c])=>jHisPt(c)===J_HPART),done=jHisDone(J_HPART),
    stars=cs.reduce((a,[,c])=>a+jHisSt(c,0)+jHisSt(c,1)+jHisSt(c,2),0);
  view(`${jBack("Modo historia")}
  <div class="seg jhpt" role="tablist" aria-label="Caminos">${J_HPT.map((x,i)=>`<button type="button" role="tab" data-p="${i}" aria-selected="${i===J_HPART}" class="${i===J_HPART?"on":""}">${x.e} ${x.t} <small>${jHisDone(i)}/12</small></button>`).join("")}</div>
  <section class="jhs">${jScene(J_HPART?"#b3532f":"#5b3fb3",J_HPART?"#2a0c06":"#0b0a2e",220)}<div class="jhsh"><span>${P.e}</span><h1>${P.t}</h1><p>${P.s} en 12 capítulos</p>
    <div class="jhsc"><b>${done}/12</b> capítulos · <b>⭐ ${stars}/108</b></div></div></section>
  <ol class="jhpath">${cs.map(([C,c])=>{const open=jHisOpen(c),fin=jHisSt(c,2)>0,es=J_ESC[J_ESCB[C.b]];
    return`<li><button type="button" class="jhc${open?"":" lock"}${fin?" fin":""}" data-c="${c}" style="--ha:${es.a};--hb:${es.b};--hc:${es.c}" ${open?"":"disabled"} aria-label="Capítulo ${c%12+1}: ${C.t}${open?"":", bloqueado"}">
      <span class="jhn">${open?C.e:"🔒"}</span><span class="jht"><small>Capítulo ${c%12+1} · ${es.e} ${es.n}</small><b>${C.t}</b><span class="jhst">${J_HST.map((_,s)=>`<i class="${jHisSt(c,s)?"on":""}">${"★".repeat(jHisSt(c,s))||"☆"}</i>`).join("")}</span></span></button></li>`}).join("")}</ol>`,"hist");
  jBindBack();$$(".jhc:not(.lock)").forEach(b=>b.onclick=()=>{Snd.play("click");jHisCap(+b.dataset.c)});
  $$(".jhpt [data-p]").forEach(b=>b.onclick=()=>{const p=+b.dataset.p;if(p===J_HPART)return;Snd.play("click");J_HPART=p;jHistoria();scrollTo(0,0)})}
function jHisCap(c){
  const C=J_HIS[c],es=J_ESC[J_ESCB[C.b]];if(!jHisOpen(c))return;
  modal(`<div class="jhm" style="--ha:${es.a};--hb:${es.b};--hc:${es.c}"><span class="jhme">${C.e}</span><small>Capítulo ${c%12+1} · ${C.rg?C.rg.map(([k,a,z])=>k+" "+(a===z?a:a+"-"+z)).join(" · "):(C.bk.length>3?C.bk[0]+" a "+C.bk[C.bk.length-1]:C.bk.join(", "))+(C.cap?" "+C.cap[0]+"-"+C.cap[1]:"")}</small><h3>${C.t}</h3><p>${C.d}</p></div>
    <div class="jhsg">${J_HST.map((S,s)=>{const open=s===0||jHisSt(c,s-1)>0,st=jHisSt(c,s);return`<button type="button" class="jhs1${open?"":" lock"}" data-s="${s}" ${open?"":"disabled"}><i>${open?S.e:"🔒"}</i><span><b>${S.t}</b><small>${S.n} preguntas · ${S.need} para pasar${S.tl?" · "+S.tl+" s":""}</small></span><em>${st?"★".repeat(st):""}</em></button>`}).join("")}</div>`,
    [{t:"Cerrar",cls:"ghost"}]);
  $$(".jhs1:not(.lock)").forEach(b=>b.onclick=()=>{const m=$("#modal");if(m)m.remove();jHisPlay(c,+b.dataset.s)})}
function jHisPlay(c,s){
  if(!jHisOpen(c)||(s>0&&!jHisSt(c,s-1)))return;const S=J_HST[s],qs=jHisQs(c,s);
  if(qs.length<S.n){toast("No hay suficientes preguntas para esta etapa");return}
  Snd.play("click");startGame(qs,"hist",Object.assign({max:S.n,hs:{c,s},t0:Date.now()},S.tl?{tl:S.tl}:{}))}
/* se llama al terminar una etapa (desde tb2End) */
function jHisEnd(g){
  const{c,s}=g.hs,S=J_HST[s],ok=g.ok,pass=ok>=S.need,st=ok===S.n?3:ok>=S.need+1?2:pass?1:0,k=c+"-"+s,first=pass&&!jHisSt(c,s);
  let msg;
  if(pass){jHis()[k]=Math.max(jHisSt(c,s),st);
    if(first){const coins=20+s*20;D.coins+=coins;msg=`📖 ¡Etapa superada! +${coins} monedas`;
      if(s===2){const last=c%12===11;D.coins+=100;jInv().sp.t++;msg=`👑 ¡Completaste «${J_HIS[c].t}»! +${coins+100} monedas y 1 giro de tesoros${last?"":" · se abrió el capítulo "+(c%12+2)}`;if(last)setTimeout(confetti,600)}}
    else msg=`📖 Etapa superada otra vez (${"★".repeat(st)})`}
  else msg=`Te faltaron ${S.need-ok} para pasar la etapa`;
  sv();checkMedals();
  const next=pass?(s<2?{c,s:s+1}:c%12<11?{c:c+1,s:0}:null):{c,s};
  return{html:`<p class="msg jtwm">${msg}</p>`,next}}

/* =====================================================================
   6.7.0 · COLECCIÓN: avatares, marcos de perfil y eventos especiales
   - Los avatares y los marcos se ganan en las ruletas, con logros de los juegos y en los eventos.
   - Todo se guarda en el progreso del celular (D.cos y D.ev) y entra en la copia de seguridad.
     No se toca Firebase: en línea los demás siguen viendo tu foto o tu inicial, como siempre.
   - Los eventos se calculan con la fecha del celular: Navidad, Semana Santa y Pascua, Pentecostés
     y, el resto del año, un evento por mes. Sus premios son cosméticos, monedas y giros.
   ===================================================================== */
const J_RAR=[{n:"Común",c:"#8fa3c7"},{n:"Raro",c:"#3fa3ff"},{n:"Épico",c:"#b064ff"},{n:"De evento",c:"#f2b01e"}];
/* src: free = se tiene desde el principio · w = ruletas y premios sorpresa · lg = logro · ev = evento */
const J_AVT=[
  {id:"paloma",e:"🕊️",n:"Paloma de paz",r:0,c:["#e3eeff","#4f7fd9"],src:"free"},
  {id:"oveja",e:"🐑",n:"Ovejita del redil",r:0,c:["#eefbe6","#5aa04a"],src:"free"},
  {id:"rollo",e:"📜",n:"Rollo de las Escrituras",r:0,c:["#fff4d2","#b8862e"],src:"free"},
  {id:"pez",e:"🐟",n:"Pez de Galilea",r:0,c:["#d8f6ff","#1f8aa8"],src:"w"},
  {id:"olivo",e:"🌿",n:"Rama de olivo",r:0,c:["#ecf8d6","#4f8f2a"],src:"w"},
  {id:"lampara",e:"🪔",n:"Lámpara encendida",r:0,c:["#ffeac0","#c46a12"],src:"w"},
  {id:"pan",e:"🍞",n:"Pan de vida",r:0,c:["#fff0d6","#b9772f"],src:"w"},
  {id:"espiga",e:"🌾",n:"Espigas de Booz",r:0,c:["#fff6cc","#b99a1d"],src:"w"},
  {id:"arco",e:"🌈",n:"Arco del pacto",r:1,c:["#e6f4ff","#5a8fe0"],src:"w"},
  {id:"racimo",e:"🍇",n:"Racimo de Canaán",r:1,c:["#f1e2ff","#6b3fb5"],src:"w"},
  {id:"barca",e:"⛵",n:"Barca de Galilea",r:1,c:["#dcf0ff","#205f9e"],src:"w"},
  {id:"cantaro",e:"🏺",n:"Cántaro de agua",r:1,c:["#ffe4d2","#a8512a"],src:"w"},
  {id:"leon",e:"🦁",n:"León de Judá",r:1,c:["#ffe8b8","#c07a12"],src:"lg",how:"Llega al nivel 10",ok:()=>jLevel().n>=10},
  {id:"trompeta",e:"🎺",n:"Trompeta de Jericó",r:1,c:["#fff3d0","#c08a1a"],src:"lg",how:"Conquista el piso 5 de la Torre",ok:()=>(D.tower||0)>=5},
  {id:"llaves",e:"🗝️",n:"Llaves del reino",r:2,c:["#fff4c8","#8a6410"],src:"w"},
  {id:"zarza",e:"🔥",n:"Zarza ardiente",r:2,c:["#ffdcc0","#d0441a"],src:"lg",how:"Completa 6 capítulos del Camino de la Biblia",ok:()=>jHisDone(0)>=6},
  {id:"corona",e:"👑",n:"Corona de vida",r:2,c:["#fff5c4","#d19a12"],src:"lg",how:"Gana 10 coronas",ok:()=>(D.crowns||0)>=10},
  {id:"estrella",e:"⭐",n:"Estrella de Belén",r:3,c:["#3b4fae","#0b1240"],src:"ev",ev:"nav"},
  {id:"amanecer",e:"🌅",n:"Amanecer de Pascua",r:3,c:["#ffe0b8","#c94f6d"],src:"ev",ev:"pas"},
  {id:"viento",e:"🌬️",n:"Viento del Espíritu",r:3,c:["#e2f6ff","#3a7bd5"],src:"ev",ev:"pen"}];
const J_FRM=[
  {id:"oro",n:"Marco dorado",r:0,src:"lg",how:"Termina 25 partidas",ok:()=>(D.games||0)>=25},
  {id:"celeste",n:"Cielo azul",r:0,src:"w"},
  {id:"laurel",n:"Corona de laurel",r:1,src:"lg",how:"Gana un Torneo bíblico",ok:()=>(jSt("torneo").win||0)>=1},
  {id:"fuego",n:"Llamas de fe",r:1,src:"lg",how:"Logra una racha de 15 respuestas seguidas",ok:()=>(D.best||0)>=15},
  {id:"pergamino",n:"Pergamino antiguo",r:1,src:"lg",how:"Completa 3 capítulos de Grandes personajes",ok:()=>jHisDone(1)>=3},
  {id:"pacto",n:"Arcoíris del pacto",r:2,src:"w"},
  {id:"real",n:"Corona real",r:2,src:"w"},
  {id:"belen",n:"Noche de Belén",r:3,src:"ev",ev:"nav"},
  {id:"flores",n:"Flores de Pascua",r:3,src:"ev",ev:"pas"},
  {id:"pente",n:"Lenguas de fuego",r:3,src:"ev",ev:"pen"}];
const jAvt=id=>J_AVT.find(a=>a.id===id),jFrm=id=>J_FRM.find(f=>f.id===id);

/* lo que tienes y lo que llevas puesto */
function jCos(){
  let C=D.cos;if(!C||typeof C!=="object"||Array.isArray(C))C=D.cos={};
  const ok=(l,L)=>Array.isArray(l)?[...new Set(l.filter(x=>L.some(i=>i.id===x)))]:[];
  C.a=ok(C.a,J_AVT);C.f=ok(C.f,J_FRM);J_AVT.forEach(a=>{if(a.src==="free"&&!C.a.includes(a.id))C.a.push(a.id)});
  C.av=C.a.includes(C.av)?C.av:"";C.fr=C.f.includes(C.fr)?C.fr:"";return C}
/* tu foto para dibujar en tu propio perfil: el avatar elegido (av:id) o la foto de siempre */
function jMyPic(){try{const C=jCos();return C.av?"av:"+C.av:D.pic}catch(e){return D.pic}}
function jMyFr(){try{const C=jCos();return C.fr?" jfr jfr-"+C.fr:""}catch(e){return""}}
function jAvtHTML(id){const a=jAvt(id);return a?`<span class="jemo" style="--e1:${a.c[0]};--e2:${a.c[1]}" aria-hidden="true">${a.e}</span>`:""}

/* da un avatar o un marco: con id, ese; sin id, uno sorpresa de las ruletas que no tengas */
function jCosGive(kind,id){
  const C=jCos(),L=kind==="a"?J_AVT:J_FRM,own=C[kind];
  if(id){if(own.includes(id))return null;own.push(id);return(kind==="a"?jAvt(id):jFrm(id))}
  const left=L.filter(x=>x.src==="w"&&!own.includes(x.id));if(!left.length)return null;
  const pick=left[jPickW(left.map(x=>({w:[3,2,1,1][x.r]})))];own.push(pick.id);return pick}
/* avatares y marcos que se ganan con logros: se revisan al terminar cada partida y al abrir la colección */
function jCosCheck(){
  const C=jCos(),out=[];
  J_AVT.forEach(a=>{if(a.src==="lg"&&!C.a.includes(a.id)){try{if(a.ok()){C.a.push(a.id);out.push("🎭 Avatar «"+a.n+"»")}}catch(e){}}});
  J_FRM.forEach(f=>{if(f.src==="lg"&&!C.f.includes(f.id)){try{if(f.ok()){C.f.push(f.id);out.push("🖼️ Marco «"+f.n+"»")}}catch(e){}}});
  if(out.length){D.phist.unshift({ts:Date.now(),w:"lg",t:"Logro: "+out.join(", ").replace(/[🎭🖼️] ?/gu,"")});D.phist=D.phist.slice(0,40)}
  return out}

/* ---------- eventos ---------- */
/* fecha de Pascua (calendario gregoriano, algoritmo anónimo) */
function jEaster(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da)}
const J_EVK={
  nav:{t:"La estrella de Belén",e:"⭐",tn:"estrellas",ic:"🎄",c:["#1b3a8c","#06123a"],d:"Celebra el nacimiento de Jesús: «os ha nacido hoy, en la ciudad de David, un Salvador» (Lucas 2:11).",av:"estrella",fr:"belen"},
  pas:{t:"La tumba vacía",e:"🌿",tn:"ramas",ic:"✝️",c:["#c94f6d","#3a0d22"],d:"De la entrada en Jerusalén a la resurrección: «No está aquí; porque ha resucitado» (Mateo 28:6).",av:"amanecer",fr:"flores"},
  pen:{t:"Lenguas de fuego",e:"🔥",tn:"llamas",ic:"🕊️",c:["#d0441a","#3a0b04"],d:"El Espíritu Santo vino sobre los discípulos el día de Pentecostés (Hechos 2:1-4).",av:"viento",fr:"pente"}};
const J_EVMES=[["Un año con la Palabra","📖"],["Los patriarcas","⛺"],["El camino del éxodo","🔥"],["La tierra prometida","🏹"],["Los reyes de Israel","👑"],["Salmos y alabanza","🎵"],
  ["Los profetas","📜"],["Héroes de la fe","🛡️"],["Los evangelios","✝️"],["La iglesia primitiva","🕊️"],["Las cartas de los apóstoles","✉️"],["Gratitud y esperanza","🌟"]];
const J_EVN=[5,12,20,30];
const jD0=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()),jAddD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
function jEvNow(now){
  now=now||new Date();const y=now.getFullYear(),m=now.getMonth(),d=now.getDate(),t=jD0(now),E=jEaster(y);
  let k=null,st,en;
  if(m===11&&d>=15){k="nav";st=new Date(y,11,15);en=new Date(y+1,0,6)}
  else if(m===0&&d<=6){k="nav";st=new Date(y-1,11,15);en=new Date(y,0,6)}
  else if(t>=jAddD(E,-7)&&t<=jAddD(E,7)){k="pas";st=jAddD(E,-7);en=jAddD(E,7)}
  else if(t>=jAddD(E,45)&&t<=jAddD(E,56)){k="pen";st=jAddD(E,45);en=jAddD(E,56)}
  const left=en?Math.round((en-t)/864e5)+1:0;
  if(k){const K=J_EVK[k];return Object.assign({id:k+"-"+st.getFullYear(),k,left,end:en,
    rw:[{n:5,k:"coin",v:150},{n:12,k:"sp",v:"t"},{n:20,k:"frm",id:K.fr},{n:30,k:"avt",id:K.av}]},K)}
  const M=J_EVMES[m],last=new Date(y,m+1,0);
  return{id:"mes-"+y+"-"+(m+1),k:"mes",t:M[0],e:"📜",tn:"pergaminos",ic:M[1],c:["#5b3fb3","#120a35"],end:last,left:last.getDate()-d+1,
    d:"El evento de este mes: termina partidas de cualquier juego para juntar pergaminos y cobrar los premios.",
    rw:[{n:5,k:"coin",v:100},{n:12,k:"sp",v:"t"},{n:20,k:"avt"},{n:30,k:"sp",v:"l"}]}}
/* estado del evento actual (si cambió el evento, se empieza de cero) */
function jEvSt(){
  const E=jEvNow();let S=D.ev;if(!S||typeof S!=="object"||S.id!==E.id)S=D.ev={id:E.id,p:0,cl:[0,0,0,0]};
  S.p=Number.isFinite(+S.p)?Math.max(0,Math.min(999,Math.floor(+S.p))):0;S.cl=Array.isArray(S.cl)&&S.cl.length===4?S.cl.map(x=>x?1:0):[0,0,0,0];return{E,S}}
const jEvTxt=r=>r.k==="coin"?r.v+" monedas":r.k==="sp"?"1 "+J_SPN[r.v]:r.k==="avt"?(r.id?"Avatar «"+jAvt(r.id).n+"»":"Avatar sorpresa"):r.k==="frm"?"Marco «"+jFrm(r.id).n+"»":"";
const jEvIc=r=>r.k==="coin"?"🪙":r.k==="sp"?(r.v==="l"?"🌟":"🎟️"):r.k==="avt"?(r.id?jAvt(r.id).e:"🎭"):"🖼️";
/* al terminar una partida: 1 por jugar, +1 con 2 estrellas, +1 más con 3 */
function jEvGain(o){
  const{E,S}=jEvSt(),st=o.stars||0,n=1+(st>=2?1:0)+(st>=3?1:0);S.p=Math.min(999,S.p+n);
  const nx=J_EVN.find(x=>x>S.p);return{e:E.e,n,tn:E.tn,p:S.p,next:nx||0,ready:E.rw.some((r,i)=>S.p>=r.n&&!S.cl[i])}}
function jEvClaim(i){
  const{E,S}=jEvSt(),r=E.rw[i];if(!r||S.p<r.n||S.cl[i])return null;S.cl[i]=1;let txt;
  if(r.k==="avt"||r.k==="frm"){const it=jCosGive(r.k==="avt"?"a":"f",r.id);
    if(it)txt=(r.k==="avt"?"Avatar «":"Marco «")+it.n+"»";else{D.coins+=r.id?200:150;txt=(r.id?200:150)+" monedas (ya lo tenías)"}
    D.phist.unshift({ts:Date.now(),w:"ev",t:"Evento «"+E.t+"»: "+txt});D.phist=D.phist.slice(0,40)}
  else{const p=jGive({k:r.k,v:r.v},"ev");txt=jPrizeTxt(p)}
  sv();return txt}
const jEvReady=()=>{try{const{E,S}=jEvSt();return E.rw.some((r,i)=>S.p>=r.n&&!S.cl[i])}catch(e){return false}};

/* tarjeta del evento en el inicio */
function jEvCard(){
  const{E,S}=jEvSt(),nx=E.rw.find((r,i)=>!S.cl[i]),ready=jEvReady(),goal=nx?nx.n:30,pct=Math.min(100,Math.round(S.p/goal*100));
  return`<button type="button" class="jwhc jevc${ready?" rdy":""}" id="jevc" style="--ea:${E.c[0]};--eb:${E.c[1]}"><span class="jwm jevm" aria-hidden="true">${E.ic}</span>
    <span class="jwx"><small>${E.k==="mes"?"Evento del mes":"Evento especial"} · ${E.left===1?"último día":"quedan "+E.left+" días"}</small><b>${E.t}</b>
    <small>${ready?"🎁 ¡Tienes un premio para reclamar!":nx?`${E.e} ${S.p} de ${nx.n} · ${jEvTxt(nx)}`:`${E.e} ${S.p} · ¡completaste el evento!`}</small><span class="jpr" aria-hidden="true"><i style="width:${nx?pct:100}%"></i></span></span><span class="jchev" aria-hidden="true">›</span></button>`}

/* ---------- pantalla del evento ---------- */
function jEvento(){
  if(VIEW!=="evento")pushView();jProg();const{E,S}=jEvSt();
  const fin=E.end.toLocaleDateString("es",{day:"numeric",month:"long"});
  view(`${jBack(E.k==="mes"?"Evento del mes":"Evento especial")}
  <section class="jevh" style="--ea:${E.c[0]};--eb:${E.c[1]}">${jScene(E.c[0],E.c[1],230)}<div class="jevt"><span class="jevb">${E.ic}</span><h1>${E.t}</h1><p>${esc(E.d)}</p>
    <div class="jevp"><b>${E.e} ${S.p}</b> ${E.tn} · termina el ${fin}</div></div></section>
  <section class="card jevx"><b>Cómo se juntan ${E.e} ${E.tn}</b><ul><li>Termina una partida de cualquier juego: <b>+1</b></li><li>Con 2 estrellas: <b>+1</b> más</li><li>Con 3 estrellas: <b>+1</b> más</li></ul></section>
  <h2 class="h2">Premios del evento</h2>
  <ol class="jevr">${E.rw.map((r,i)=>{const ok=S.p>=r.n,cl=S.cl[i];return`<li class="${cl?"cl":ok?"ok":""}"><span class="jevi" aria-hidden="true">${jEvIc(r)}</span><span class="jevn"><small>${r.n} ${E.tn}</small><b>${jEvTxt(r)}</b><span class="jpr" aria-hidden="true"><i style="width:${Math.min(100,Math.round(S.p/r.n*100))}%"></i></span></span>
    ${cl?'<span class="jevd">✓ Cobrado</span>':ok?`<button type="button" class="btn gold sm" data-ec="${i}">Reclamar</button>`:`<span class="jevd">Faltan ${r.n-S.p}</span>`}</li>`}).join("")}</ol>
  <button type="button" class="btn gold" id="jevg">${ico("play")} Jugar ahora</button>
  <p class="hlp">Los eventos especiales son en Navidad, en Semana Santa y Pascua y en Pentecostés. El resto del año hay un evento por mes.</p>`,"evento");
  jBindBack();$("#jevg").onclick=()=>{Snd.play("click");jGames()};
  $$("[data-ec]").forEach(b=>b.onclick=()=>{const t=jEvClaim(+b.dataset.ec);if(!t)return;Snd.play("win");vib([30,40,90]);confetti(60);toast("🎁 "+t);jEvento()})}

/* ---------- pantalla: Mi colección (avatares y marcos) ---------- */
let J_CTAB="a";
function jColeccion(tab){
  if(tab)J_CTAB=tab;if(VIEW!=="coleccion")pushView();jProg();const nw=jCosCheck();if(nw.length)sv();
  const C=jCos(),me=D.name||"Jugador",A=J_CTAB==="a",L=A?J_AVT:J_FRM,own=A?C.a:C.f,cur=A?C.av:C.fr;
  const how=x=>x.src==="w"?"Sale en las ruletas":x.src==="ev"?"Evento: "+J_EVK[x.ev].t:x.how||"";
  const prev=(x)=>A?`<span class="av jem${jMyFr()}">${jAvtHTML(x.id)}</span>`:`<span class="${avCls(jMyPic())} jfr jfr-${x.id}" style="--avc:${avc(me)}">${avIn(me,jMyPic())}</span>`;
  view(`${jBack("Mi colección")}
  <section class="card jcpv"><span class="${avCls(jMyPic())}${jMyFr()}" style="--avc:${avc(me)}">${avIn(me,jMyPic())}</span><div><b>${esc(me)}</b><small>${C.av?"Avatar: "+jAvt(C.av).n:okPic(D.pic)?"Con tu foto":"Con tu inicial"} · ${C.fr?"Marco: "+jFrm(C.fr).n:"Sin marco"}</small>
    <small>🎭 ${C.a.length} de ${J_AVT.length} avatares · 🖼️ ${C.f.length} de ${J_FRM.length} marcos</small></div></section>
  <div class="seg jcsg" role="tablist"><button type="button" role="tab" data-t="a" class="${A?"on":""}" aria-selected="${A}">🎭 Avatares</button><button type="button" role="tab" data-t="f" class="${A?"":"on"}" aria-selected="${!A}">🖼️ Marcos</button></div>
  <div class="jcgr">
    <button type="button" class="jcit${!cur?" on":""}" data-x=""><span class="${A?avCls(D.pic):avCls(jMyPic())}" style="--avc:${avc(me)}">${A?avIn(me,D.pic):avIn(me,jMyPic())}</span><b>${A?(okPic(D.pic)?"Mi foto":"Mi inicial"):"Sin marco"}</b><small>Siempre disponible</small></button>
    ${L.map(x=>{const has=own.includes(x.id);return`<button type="button" class="jcit${has?"":" lock"}${cur===x.id?" on":""}" data-x="${x.id}" aria-label="${esc(x.n)}${has?"":", bloqueado: "+esc(how(x))}">
      ${prev(x)}<b>${x.n}</b><small class="jcnm" style="--rc:${J_RAR[x.r].c}">${J_RAR[x.r].n}</small>${has?"":`<small class="jclk">🔒 ${esc(how(x))}</small>`}</button>`}).join("")}</div>
  <p class="hlp">Tu avatar y tu marco se ven en tu perfil, en el menú y en tus partidas en este celular. En línea, los demás siguen viendo tu foto o tu inicial.</p>`,"coleccion");
  jBindBack();if(nw.length)toast("🎁 ¡Nuevo! "+nw.join(" · "));
  $$(".jcsg [data-t]").forEach(b=>b.onclick=()=>{if(b.dataset.t===J_CTAB)return;Snd.play("click");jColeccion(b.dataset.t)});
  $$(".jcit").forEach(b=>b.onclick=()=>{const id=b.dataset.x,x=id&&(A?jAvt(id):jFrm(id));
    if(x&&!own.includes(id)){Snd.play("bad");toast("🔒 "+how(x));return}
    if(A)C.av=id;else C.fr=id;sv();Snd.play("click");toast(id?(A?"Avatar puesto: ":"Marco puesto: ")+x.n:A?"Vuelves a usar tu "+(okPic(D.pic)?"foto":"inicial"):"Sin marco");jColeccion()})}

/* =====================================================================
   6.8.0 · NTV (Nueva Traducción Viviente) por medio de API.Bible — solo en la APK
   Tyndale contestó (29/12/2026) que la NTV se usa en apps por medio de API.Bible (plan gratis, no comercial).
   - La clave está en el secreto APIBIBLE_KEY de GitHub: entra en la APK al armarla y la usa solo el lado Android
     (AndroidTB.ntvPedir). JavaScript nunca la ve y no está en el código público.
   - Después de cada respuesta se muestra el versículo en NTV, con «(NTV)» y el aviso de derechos que manda API.Bible.
   - Se guarda en el celular y se vuelve a pedir a los 14 días (API.Bible pide actualizar al menos cada 30); lo que
     tiene más de 30 días se borra. Así anda sin conexión.
   - Sin la APK, sin clave, sin internet, o si en Ajustes se elige la Reina-Valera 1909: queda la RV 1909 de siempre.
   - Cada vez que se muestra un versículo de la NTV se avisa a API.Bible de forma anónima (FUMS), como piden.
   - El plan gratis tiene 5.000 consultas por mes para todos los celulares: cada celular hace como mucho 60 por día
     y, si API.Bible contesta que no (401, 403 o 429), deja de pedir hasta el día siguiente.
   ===================================================================== */
const NTVB=()=>window.__TB_NTVBRIDGE||window.AndroidTB;
let NTV_HAS=null;
const ntvAvail=()=>{if(NTV_HAS===null){try{const b=NTVB();NTV_HAS=!!(b&&b.ntv&&b.ntv())}catch(e){NTV_HAS=false}}return NTV_HAS};
const ntvOn=()=>ntvAvail()&&(typeof D==="undefined"||!D.set||D.set.vt!=="rv");
const NTV_TTL=14*864e5,NTV_MAX=30*864e5,NTV_DAY=60,NTV_LS="tb-ntv";
let NTVC=null;
function ntvC(){
  if(NTVC)return NTVC;try{NTVC=JSON.parse(localStorage.getItem(NTV_LS)||"null")}catch(e){NTVC=null}
  if(!NTVC||typeof NTVC!=="object"||Array.isArray(NTVC))NTVC={};if(!NTVC.v||typeof NTVC.v!=="object")NTVC.v={};
  const now=Date.now();Object.keys(NTVC.v).forEach(k=>{const x=NTVC.v[k];if(!x||!x.t||!(now-x.ts<NTV_MAX))delete NTVC.v[k]}); /* más de 30 días: se borra */
  return NTVC}
function ntvSave(){const C=ntvC();try{localStorage.setItem(NTV_LS,JSON.stringify(C))}catch(e){
  try{const v=C.v,k=Object.keys(v).sort((a,b)=>v[a].ts-v[b].ts);k.slice(0,Math.ceil(k.length/2)).forEach(x=>delete v[x]);localStorage.setItem(NTV_LS,JSON.stringify(C))}catch(_){}}}
/* pedidos al lado Android, que agrega la clave y contesta llamando a __ntvRes */
let NTVQ=0;const NTVP={};
window.__ntvRes=(id,st,body)=>{const p=NTVP[id];if(!p)return;delete NTVP[id];clearTimeout(p.t);p.ok({st:+st||0,body:String(body||"")})};
function ntvCall(ruta){return new Promise(ok=>{const id="n"+(++NTVQ),t=setTimeout(()=>{delete NTVP[id];ok({st:0,body:""})},15000);NTVP[id]={ok,t};
  try{NTVB().ntvPedir(id,ruta)}catch(e){clearTimeout(t);delete NTVP[id];ok({st:0,body:""})}})}
const ntvDay=()=>{const n=new Date();return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()};
async function ntvJson(ruta){
  const C=ntvC(),d=ntvDay();if(C.d!==d){C.d=d;C.n=0}if(C.stop===d||C.n>=NTV_DAY)return null;C.n++;
  const r=await ntvCall(ruta);if(r.st===401||r.st===403||r.st===429){C.stop=d;ntvSave();return null}
  if(r.st!==200){ntvSave();return null}try{return JSON.parse(r.body)}catch(e){return null}}
/* el id de la NTV en API.Bible (se vuelve a buscar cada 30 días) */
let NTV_BUSY=null;
async function ntvBible(){
  const C=ntvC();if(C.id&&Date.now()-(C.idTs||0)<NTV_MAX)return C.id;if(NTV_BUSY)return NTV_BUSY;
  if(!C.id&&C.noTs&&Date.now()-C.noTs<30*60*1000)return null; /* la clave todavía no tiene la NTV: se vuelve a mirar cada media hora, no en cada versículo */
  NTV_BUSY=(async()=>{const j=await ntvJson("/v1/bibles?language=spa"),L=j&&Array.isArray(j.data)?j.data:[];
    const b=L.find(x=>/^NTV$/i.test(String(x.abbreviation||""))||/^NTV$/i.test(String(x.abbreviationLocal||"")))||L.find(x=>/traducci[oó]n viviente/i.test(String(x.nameLocal||"")+" "+String(x.name||"")));
    if(j)C.seen=L.map(x=>String(x.abbreviationLocal||x.abbreviation||"?")).slice(0,30); /* para avisar qué Biblias ve la clave */
    if(b){C.id=String(b.id);C.idTs=Date.now();delete C.noTs}else if(j)C.noTs=Date.now();ntvSave();return C.id||null})();
  try{return await NTV_BUSY}finally{NTV_BUSY=null}}
/* «Génesis 25:26» → GEN.25.26 · «Génesis 25:25-26» → GEN.25.25-GEN.25.26 (como mucho 12 versículos; capítulos enteros no) */
function ntvPid(label){
  const u=typeof usfmOf==="function"?usfmOf(String(label||"")):null,m=u&&u.match(/^([1-3A-Z]{3})\.(\d+)\.(\d+)(?:-(\d+))?$/);if(!m)return null;
  if(m[4]&&(+m[4]<=+m[3]||+m[4]-+m[3]>11))return m[4]&&+m[4]===+m[3]?`${m[1]}.${m[2]}.${m[3]}`:null;
  return m[4]?`${m[1]}.${m[2]}.${m[3]}-${m[1]}.${m[2]}.${m[4]}`:`${m[1]}.${m[2]}.${m[3]}`}
const ntvTxt=s=>String(s||"").replace(/<[^>]*>/g," ").replace(/\[\d+\]/g," ").replace(/¶/g," ").replace(/\s+/g," ").trim();
async function ntvGet(pid){
  const id=await ntvBible();if(!id)return null;
  const j=await ntvJson(`/v1/bibles/${encodeURIComponent(id)}/passages/${pid}?content-type=text&include-notes=false&include-titles=false&include-chapter-numbers=false&include-verse-numbers=false&include-verse-spans=false`);
  const d=j&&j.data,t=ntvTxt(d&&d.content);if(!t)return null;
  const r={t,c:ntvTxt(d.copyright),f:String(j.meta&&j.meta.fumsToken||""),ts:Date.now()},C=ntvC();
  C.v[pid]=r;if(r.c)C.cp=r.c;ntvSave();return r}
/* aviso anónimo a API.Bible de que se mostró el versículo (FUMS): un número al azar por celular y otro por sesión */
const NTV_SES=Math.random().toString(36).slice(2,12);
function ntvDev(){const C=ntvC();if(!C.dev){C.dev=Math.random().toString(36).slice(2,12)+Date.now().toString(36);ntvSave()}return C.dev}
function ntvFums(tok){if(!tok)return;try{const i=new Image(),dv=encodeURIComponent(ntvDev());i.src="https://fums.api.bible/f3?t="+encodeURIComponent(tok)+"&dId="+dv+"&sId="+NTV_SES+"&uId="+dv}catch(e){}}
/* pone el versículo de la NTV en una caja con data-ntv="cita" (cambia el texto de la RV 1909 si estaba) */
function ntvShow(box,r){
  let i=box.querySelector("i");if(!i){i=document.createElement("i");if(box.classList.contains("jvb"))i.className="jvt";const b=box.querySelector("b");if(b)b.after(i);else box.append(i)}
  i.innerHTML=`«${esc(r.t)}» <small>(NTV)</small>`;i.classList.add("ntvt");box.dataset.ntvText=r.t;
  let c=box.querySelector(".ntvc");if(!c){c=document.createElement("small");c.className="ntvc";i.after(c)}
  c.textContent=r.c||ntvC().cp||"Santa Biblia, Nueva Traducción Viviente. Usado con permiso.";ntvFums(r.f)}
function ntvFill(root){
  if(!root||!ntvOn())return;
  root.querySelectorAll("[data-ntv]:not([data-nd])").forEach(box=>{box.dataset.nd="1";const pid=ntvPid(box.dataset.ntv);if(!pid)return;
    const c=ntvC().v[pid];if(c){ntvShow(box,c);if(Date.now()-c.ts<NTV_TTL)return}
    ntvGet(pid).then(r=>{if(r&&box.isConnected&&!(c&&c.t===r.t&&c.c===r.c))ntvShow(box,r)}).catch(()=>{})})}
const ntvCount=()=>Object.keys(ntvC().v).length;

/* =====================================================================
   6.9.0 · MODO REUNIÓN — para jugar en grupo (la reunión de la iglesia, la familia, los amigos)
   - Un solo celular (o la tele, compartiendo la pantalla del celular): de 2 a 6 equipos que se turnan.
   - Quien dirige lee la pregunta (o toca «Leer») y toca la respuesta que dice el equipo.
   - Acierto en su turno: +10. Si falla y el rebote está activado, otro equipo puede responder: +5.
   - Preguntas del banco de siempre, con su cita y el versículo (en NTV si está). No se repiten entre
     reuniones hasta que se acaban las del tema elegido.
   - Se guarda en el celular: si se cierra la app, la reunión sigue donde quedó.
   - No da monedas ni puntos personales (juegan muchos en un solo celular). Solo cuenta las reuniones
     dirigidas, para dos medallas.
   - Pantalla «Tele»: letras grandes y el celular de costado (en la APK); se mantiene encendida.
   ===================================================================== */
const J_RCOL=[{n:"Rojo",c:"#e0453c"},{n:"Azul",c:"#2f6fe0"},{n:"Verde",c:"#1f9d55"},{n:"Amarillo",c:"#d99a0b"},{n:"Violeta",c:"#8b47d9"},{n:"Naranja",c:"#e8731c"}];
const J_RTEM=()=>[{id:"all",t:"Toda la Biblia",f:()=>true},{id:"at",t:"Antiguo Testamento",f:q=>q.b<=3},{id:"nt",t:"Nuevo Testamento",f:q=>q.b>=4},
  ...BLK.map((k,i)=>({id:"b"+i,t:k.n,f:q=>q.b===i}))]; /* BLK y QS están en app.js: se usan recién al jugar */
const J_RLV=[["mix","Mezcla"],["0","Fácil"],["1","Intermedio"],["2","Difícil"]];
const J_RV=1;let J_RE=null,J_RSCR="",J_RDEV=0;
const jRName=(s,k)=>String(s||"").replace(/[\u0000-\u001f<>]/g,"").replace(/\s+/g," ").trim().slice(0,16)||"Equipo "+J_RCOL[k].n;
function jReuCfg(){
  const c=D.reuCfg&&typeof D.reuCfg==="object"?D.reuCfg:{},n=Math.min(6,Math.max(2,+c.nT||2));
  const names=J_RCOL.map((x,k)=>jRName(Array.isArray(c.names)?c.names[k]:"",k));
  return D.reuCfg={nT:n,names,rd:[3,5,8,10].includes(+c.rd)?+c.rd:5,lv:J_RLV.some(l=>l[0]===String(c.lv))?String(c.lv):"mix",
    f:J_RTEM().some(t=>t.id===c.f)?c.f:"all",tm:[0,20,30,45].includes(+c.tm)?+c.tm:0,reb:c.reb===0?0:1,tv:c.tv?1:0}}
/* ---------- dispositivo: celular de costado y pantalla encendida (solo en la APK) ---------- */
function jReuDev(on){
  on=on?1:0;if(J_RDEV===on)return;J_RDEV=on;
  try{const A=window.AndroidTB;if(A&&A.girar)A.girar(!!on)}catch(e){}}
function jReuLeave(name){document.body.classList.toggle("jreu-on",name==="reu");if(name!=="reu"){if(J_RDEV)jReuDev(0);J_RSCR=""}} /* lo llama view() al pasar a otra pantalla */
/* ---------- guardar y retomar ---------- */
const jQById=()=>{if(!jQById.m){jQById.m={};QS.forEach(q=>jQById.m[q.id]=q)}return jQById.m};
function jReuSave(){const S=J_RE;if(!S)return;try{D.reu={v:J_RV,ts:Date.now(),s:JSON.stringify(S)};sv()}catch(e){}}
function jReuClear(){if(D.reu){D.reu=null;sv()}}
function jReuSaved(){
  const r=D.reu;if(!r||typeof r!=="object"||r.v!==J_RV||!(Date.now()-r.ts<30*864e5))return null;
  try{const S=JSON.parse(r.s),M=jQById();if(!S||!Array.isArray(S.t)||!Array.isArray(S.qs)||!S.qs.every(id=>M[id])||!(S.i<S.qs.length))return null;return S}catch(e){return null}}
function jReuCard(){
  const S=jReuSaved();if(!S)return"";
  return`<div class="jcont jmed" style="--gc:#127850;--gc2:#06301f"><button type="button" class="jrgo" id="jrngo">${jArt("trophy","jca")}<span><small>⏸ Reunión a medias</small><b>Modo reunión</b><small>Pregunta ${S.i+1} de ${S.qs.length} · ${S.t.length} equipos</small></span><span class="jchev" aria-hidden="true">›</span></button><button type="button" class="jmedx" id="jrnx" aria-label="Descartar la reunión">✕</button></div>`}
function jReuBind(){
  if($("#jrngo"))$("#jrngo").onclick=()=>{Snd.play("click");jReuResume()};
  if($("#jrnx"))$("#jrnx").onclick=()=>modal(`<h3>Descartar la reunión</h3><p>Se pierde el marcador de esta reunión. ¿Seguro?</p>`,[{t:"No",cls:"ghost"},{t:"Descartar",cls:"red",fn:()=>{jReuClear();jHome()}}])}
function jReuResume(){const S=jReuSaved();if(!S){jReuClear();jReunion();return}J_RE=S;pushView();wake(true);jReuQ()}
/* ---------- pantalla de armado ---------- */
function jReunion(){
  stopAll();J_RE=null;const C=jReuCfg(),S=jReuSaved();J_RSCR="set";
  const segH=(id,arr,cur,x="")=>`<div class="seg${x}" id="${id}" role="group">${arr.map(([v,t])=>`<button type="button" data-v="${v}" class="${String(cur)===String(v)?"on":""}">${t}</button>`).join("")}</div>`;
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Volver al inicio">${ico("back")}</button><div class="ttl">Modo reunión</div><span class="jrn-sp"></span></div>
  <section class="jrn-hero">${jScene("#0f5d4a","#062a22",160)}<div class="jrn-hi"><span class="jrn-em" aria-hidden="true">👥</span><b>Juega en grupo</b><small>Un solo celular o la tele. Quien dirige toca la respuesta que dice cada equipo.</small></div></section>
  ${S?`<div class="jrn-cont"><span><b>Tienes una reunión a medias</b><small>Pregunta ${S.i+1} de ${S.qs.length} · ${S.t.map(t=>esc(t.n)).join(", ")}</small></span><button type="button" class="btn gold sm" id="jrncon">Continuar</button></div>`:""}
  <section class="card jrn-cfg">
    <div class="srow" style="display:block"><b>Equipos</b>${segH("jrnN",[2,3,4,5,6].map(n=>[n,n]),C.nT)}</div>
    <div class="jrn-names" id="jrnNames">${J_RCOL.map((x,k)=>`<label class="jrn-nm" style="--tc:${x.c}" ${k<C.nT?"":"hidden"}><span class="jrn-dot" aria-hidden="true"></span><input type="text" maxlength="16" data-k="${k}" value="${esc(C.names[k])}" aria-label="Nombre del equipo ${k+1}"></label>`).join("")}</div>
    <div class="srow" style="display:block"><b>Preguntas por equipo</b>${segH("jrnR",[[3,"3"],[5,"5"],[8,"8"],[10,"10"]],C.rd)}</div>
    <div class="srow" style="display:block"><b>Dificultad</b>${segH("jrnL",J_RLV,C.lv," s4")}</div>
    <div class="srow" style="display:block"><b>Tema</b><select id="jrnF" class="jrn-sel" aria-label="Tema de las preguntas">${J_RTEM().map(t=>`<option value="${t.id}" ${t.id===C.f?"selected":""}>${esc(t.t)}</option>`).join("")}</select></div>
    <div class="srow" style="display:block"><b>Tiempo para contestar</b>${segH("jrnT",[[0,"Sin reloj"],[20,"20 s"],[30,"30 s"],[45,"45 s"]],C.tm)}</div>
    <div class="srow" style="display:block"><b>Rebote</b><small class="jrn-hint">Si un equipo falla, otro puede responder y ganar 5 puntos.</small>${segH("jrnB",[[1,"Sí"],[0,"No"]],C.reb)}</div>
    <div class="srow" style="display:block"><b>Pantalla</b><small class="jrn-hint">«Tele»: letras grandes y el celular de costado, para compartir la pantalla en el televisor.</small>${segH("jrnV",[[0,"Celular"],[1,"Tele"]],C.tv)}</div>
  </section>
  <p class="jrn-sum" id="jrnSum"></p>
  <button class="btn gold" id="jrngo2">¡Empezar la reunión! ${ico("play")}</button>`,"reu","jreu");
  const paint=()=>{const n=jReuPool(C).length,need=C.nT*C.rd;
    $$("#jrnNames .jrn-nm").forEach((l,k)=>l.hidden=k>=C.nT);
    $("#jrnSum").textContent=`${C.nT} equipos · ${need} preguntas en total${n<need?` · este tema tiene ${n}: algunas se van a repetir`:""}`};
  const bindSeg=(id,fn)=>$$("#"+id+" button").forEach(b=>b.onclick=()=>{Snd.play("click");$$("#"+id+" button").forEach(x=>x.classList.toggle("on",x===b));fn(b.dataset.v);sv();paint()});
  bindSeg("jrnN",v=>C.nT=+v);bindSeg("jrnR",v=>C.rd=+v);bindSeg("jrnL",v=>C.lv=v);bindSeg("jrnT",v=>C.tm=+v);bindSeg("jrnB",v=>C.reb=+v);bindSeg("jrnV",v=>C.tv=+v);
  $("#jrnF").onchange=e=>{C.f=e.target.value;sv();paint()};
  $$("#jrnNames input").forEach(i=>i.oninput=()=>{C.names[+i.dataset.k]=i.value.slice(0,16)});
  $$("#jrnNames input").forEach(i=>i.onblur=()=>{const k=+i.dataset.k;C.names[k]=jRName(i.value,k);i.value=C.names[k];sv()});
  $("#ex").onclick=()=>{Snd.play("click");jHome()};
  if($("#jrncon"))$("#jrncon").onclick=()=>{Snd.play("click");jReuResume()};
  $("#jrngo2").onclick=()=>{C.names=C.names.map((s,k)=>jRName(s,k));sv();
    if(S)modal(`<h3>Empezar otra reunión</h3><p>La reunión a medias se va a borrar. ¿Empezamos una nueva?</p>`,[{t:"No",cls:"ghost"},{t:"Empezar",cls:"gold",fn:()=>jReuStart(C)}]);else jReuStart(C)};
  paint()}
function jReuPool(C){const T=J_RTEM().find(t=>t.id===C.f)||J_RTEM()[0];return QS.filter(q=>T.f(q)&&(C.lv==="mix"||q.l===+C.lv))}
function jReuStart(C){
  const pool=jReuPool(C),need=C.nT*C.rd,seen=new Set(Array.isArray(D.reuSeen)?D.reuSeen:[]);
  let fresh=shuffle(pool.filter(q=>!seen.has(q.id)));
  if(fresh.length<need){fresh=[...fresh,...shuffle(pool.filter(q=>seen.has(q.id)))]} /* ya se usaron todas: se vuelve a empezar */
  const qs=[];while(qs.length<need&&fresh.length){qs.push(...fresh.slice(0,need-qs.length))}
  if(!qs.length){toast("No hay preguntas para ese tema.");return}
  const ids=qs.map(q=>q.id);D.reuSeen=[...(D.reuSeen||[]).filter(x=>!ids.includes(x)),...ids].slice(-900);
  J_RE={t:C.names.slice(0,C.nT).map((n,k)=>({n,c:J_RCOL[k].c,p:0,ok:0,rb:0})),qs:ids,i:0,tm:C.tm,reb:C.reb,tv:C.tv,ph:"q",o:null,wr:[],rt:-1,t0:Date.now()};
  jReuSave();pushView();wake(true);Snd.play("click");jReuQ()}
/* ---------- la pregunta ---------- */
const jReuCur=S=>S.i%S.t.length;
function jReuSB(S,hi){const n=S.t.length;return`<div class="jrn-sb${n>3?" two":""}" style="--cols:${n<=3?n:n===4?2:3};--all:${n}" role="list" aria-label="Marcador">${S.t.map((t,k)=>`<div role="listitem" class="jrn-tm${k===hi?" on":""}" style="--tc:${t.c}"><b>${esc(t.n)}</b><span>${t.p}</span></div>`).join("")}</div>`}
function jReuQ(){
  const S=J_RE;if(!S)return jReunion();if(S.i>=S.qs.length)return jReuEnd();
  const q=jQById()[S.qs[S.i]],cur=jReuCur(S),tm=S.t[cur];J_RSCR="q";
  if(!S.o||S.o.length!==4){S.o=shuffle([q.a,...q.d]);S.ph="q";S.wr=[];S.rt=-1}
  if(S.tv)jReuDev(1);jReuSave();
  const k=BLK[q.b]||BLK[5],rd=Math.floor(S.i/S.t.length)+1,nr=Math.ceil(S.qs.length/S.t.length);
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Pausa">${ico("close")}</button><div class="ttl">Ronda ${rd} de ${nr} · pregunta ${S.i+1} de ${S.qs.length}</div>
    ${S.tm?`<div class="ring" id="ring" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="16"/><circle class="pg" id="pg" cx="20" cy="20" r="16"/></svg><b id="rn">${S.tm}</b></div>`:`<span class="jrn-sp"></span>`}</div>
  ${jReuSB(S,cur)}
  <div class="jrn-turn" id="jrnTurn" style="--tc:${tm.c}">Turno de <b>${esc(tm.n)}</b></div>
  <div class="jrn-play"><div class="qcard jrn-q"><div class="qhead"><div><span class="qn">${k.e} ${esc(k.n)}</span>${["Fácil","Intermedio","Difícil"][q.l]||""}</div>${Tts.ok?`<button type="button" class="ibtn jrn-tts" id="jrnTts" aria-label="Leer la pregunta en voz alta">${ico("sound")}</button>`:""}</div><p class="q">${esc(q.q)}</p></div>
  <div><div class="opts" role="group" aria-label="Respuestas">${S.o.map((o,j)=>`<button class="opt${S.wr.includes(j)?" bad":""}" data-i="${j}" ${S.wr.includes(j)?"disabled":""}><span class="ltr">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`).join("")}</div>
  <div class="jrn-reb" id="jrnReb" hidden></div></div></div>`,"reu","jreu"+(S.tv?" tv":""));
  $("#ex").onclick=jReuPause;
  if($("#jrnTts"))$("#jrnTts").onclick=()=>Tts.toggle(q.q+". "+S.o.map((o,j)=>"ABCD"[j]+": "+o).join(". "),$("#jrnTts"));
  $$(".opts .opt").forEach(b=>b.onclick=()=>jReuPick(+b.dataset.i));
  if(S.ph==="reb"||S.ph==="rebT"){jReuRebUI();return}
  if(S.tm)Tm.start(S.tm,ringTick,()=>jReuPick(-1))}
function jReuPick(j){
  const S=J_RE;if(!S||S.lock)return;const q=jQById()[S.qs[S.i]],cur=jReuCur(S);
  if(j>=0&&S.wr.includes(j))return;
  const good=j>=0&&S.o[j]===q.a;Tm.stop();
  if(S.ph==="q"){
    if(good){S.t[cur].p+=10;S.t[cur].ok++;return jReuReveal(j,true,cur,10)}
    if(j>=0){S.wr.push(j);const b=$(`.opt[data-i="${j}"]`);if(b){b.classList.add("bad");b.disabled=true}}
    Snd.play("bad");vib([60,40,60]);
    if(S.reb&&S.t.length>1&&S.wr.length<3){S.ph="reb";jReuSave();jReuRebUI(j<0);return}
    return jReuReveal(j,false,-1,0,j<0)}
  if(S.ph==="rebT"){
    if(good){S.t[S.rt].p+=5;S.t[S.rt].rb++;return jReuReveal(j,true,S.rt,5)}
    if(j>=0)S.wr.push(j);return jReuReveal(j,false,-1,0)}}
/* rebote: primero se elige el equipo, después su respuesta */
function jReuRebUI(late){
  const S=J_RE,cur=jReuCur(S),box=$("#jrnReb");if(!box)return;box.hidden=false;
  $$(".opts .opt").forEach(b=>b.disabled=S.ph!=="rebT"||S.wr.includes(+b.dataset.i));
  if(S.ph==="reb"){
    box.innerHTML=`<p><b>${late?"¡Se acabó el tiempo!":"¡No era esa!"}</b> ¿Otro equipo quiere responder? <small>(+5)</small></p><div class="jrn-rbs">${S.t.map((t,k)=>k===cur?"":`<button type="button" class="jrn-rb" data-k="${k}" style="--tc:${t.c}">${esc(t.n)}</button>`).join("")}</div><button type="button" class="btn ghost sm" id="jrnNo">Nadie · ver la respuesta</button>`;
    $$(".jrn-rb",box).forEach(b=>b.onclick=()=>{Snd.play("click");S.rt=+b.dataset.k;S.ph="rebT";jReuSave();jReuRebUI()});
    $("#jrnNo").onclick=()=>{Snd.play("click");jReuReveal(-1,false,-1,0)};
    $("#jrnTurn").innerHTML=`Rebote`;return}
  const t=S.t[S.rt];$("#jrnTurn").style.setProperty("--tc",t.c);$("#jrnTurn").innerHTML=`Responde <b>${esc(t.n)}</b> · rebote`;
  $$(".jrn-tm").forEach((e,k)=>e.classList.toggle("on",k===S.rt));
  box.innerHTML=`<p>Toca la respuesta de <b>${esc(t.n)}</b>.</p><button type="button" class="btn ghost sm" id="jrnBack">Elegir otro equipo</button>`;
  $("#jrnBack").onclick=()=>{Snd.play("click");S.ph="reb";S.rt=-1;$$(".jrn-tm").forEach((e,k)=>e.classList.toggle("on",k===cur));jReuSave();jReuRebUI()}}
function jReuReveal(j,good,who,pts,late){
  const S=J_RE,q=jQById()[S.qs[S.i]];S.lock=1;
  $$(".opts .opt").forEach(b=>{const i=+b.dataset.i;b.disabled=true;if(S.o[i]===q.a)b.classList.add("ok");else if(i===j)b.classList.add("bad")});
  const box=$("#jrnReb");if(box)box.hidden=true;
  if(good){Snd.play("ok");vib(30);burstAt($(".opt.ok"))}
  const sc=$$(".jrn-tm span");S.t.forEach((t,k)=>{if(sc[k])sc[k].textContent=t.p});if(who>=0&&sc[who])sc[who].parentNode.classList.add("jrn-up");
  /* se avanza ya: si se cierra la app ahora, al volver sigue la próxima pregunta */
  S.i++;S.o=null;S.wr=[];S.ph="q";S.rt=-1;S.lock=0;const last=S.i>=S.qs.length;jReuSave();S.lock=1;
  showSheet({good,title:good?`¡Correcto! <b>+${pts}</b> para ${esc(S.t[who].n)}`:late?"¡Se acabó el tiempo!":"Nadie acertó",q,
    btn:last?"Ver los ganadores 🏆":"Siguiente: "+esc(S.t[jReuCur(S)].n),btnCls:good?"green":"blue",next:()=>{S.lock=0;last?jReuEnd():jReuQ()}})}
function jReuPause(){
  const S=J_RE;if(!S)return jHome();const run=!!Tm.id;if(run)Tm.pause();
  modal(`<h3>⏸ Pausa</h3><p>La reunión queda guardada: puedes seguirla después desde el inicio.</p>`,
    [{t:"Salir",cls:"ghost",fn:()=>{Tm.stop();jReuSave();goHome()}},{t:"Terminar ya",cls:"blue",fn:()=>modal(`<h3>Terminar la reunión</h3><p>Se termina acá y se ven los ganadores con los puntos que hay.</p>`,[{t:"Volver",cls:"ghost",fn:()=>{if(run)Tm.unpause()}},{t:"Terminar",cls:"gold",fn:()=>{Tm.stop();jReuEnd()}}])},
     {t:"Seguir",cls:"gold",fn:()=>{if(run)Tm.unpause()}}])}
function jReuBack(){if(J_RSCR==="q")jReuPause();else jHome()} /* botón «atrás» del celular */
/* ---------- final: el podio ---------- */
function jReuEnd(){
  const S=J_RE;if(!S)return jHome();Tm.stop();J_RSCR="end";
  const done=S.i>0,ord=S.t.map((t,k)=>({...t,k})).sort((a,b)=>b.p-a.p||b.ok-a.ok);
  let rk=0;ord.forEach((t,i)=>{if(i===0||t.p!==ord[i-1].p)rk=i+1;t.r=rk});
  const top=ord.filter(t=>t.r===1),win=top.length===1?`¡Ganó <b>${esc(top[0].n)}</b>!`:`¡Empate entre ${top.map(t=>`<b>${esc(t.n)}</b>`).join(" y ")}!`;
  jReuClear();if(done){D.reuN=(D.reuN||0)+1;checkMedals();sv()}
  const md=["🥇","🥈","🥉"],pod=ord.slice(0,3);
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Volver al inicio">${ico("back")}</button><div class="ttl">Modo reunión</div><span class="jrn-sp"></span></div>
  <section class="jrn-end">${jScene("#0f5d4a","#062a22",200)}<div class="jrn-hi"><span class="jrn-em" aria-hidden="true">🏆</span><b>${win}</b><small>${S.i} pregunta${S.i===1?"":"s"} jugadas · ${Math.max(1,Math.round((Date.now()-S.t0)/60000))} min</small></div></section>
  <div class="jrn-pod">${pod.map((t,i)=>`<div class="jrn-pd r${Math.min(3,t.r)} p${i}" style="--tc:${t.c}"><span class="jrn-md" aria-hidden="true">${md[t.r-1]||""}</span><b>${esc(t.n)}</b><span class="jrn-pt">${t.p}</span><i></i></div>`).join("")}</div>
  <section class="card jrn-tab"><h3>Marcador final</h3>${ord.map(t=>`<div class="jrn-row" style="--tc:${t.c}"><span class="jrn-rk">${t.r}º</span><span class="jrn-dot" aria-hidden="true"></span><b>${esc(t.n)}</b><small>${t.ok} acierto${t.ok===1?"":"s"}${t.rb?` · ${t.rb} rebote${t.rb===1?"":"s"}`:""}</small><span class="jrn-pt">${t.p}</span></div>`).join("")}</section>
  <button class="btn gold" id="jrnAgain">Otra reunión con los mismos equipos</button><button class="btn ghost" id="jrnShr">📣 Compartir el resultado</button><button class="btn ghost" id="jrnSet">Cambiar equipos o preguntas</button><button class="btn ghost" id="hm">Inicio</button>`,"reu","jreu"+(S.tv?" tv":""));
  if(done){Snd.play("win");confetti()}
  $("#ex").onclick=$("#hm").onclick=()=>{Snd.play("click");jHome()};
  $("#jrnSet").onclick=()=>{Snd.play("click");jReunion()};
  $("#jrnAgain").onclick=()=>{const C=jReuCfg();jReuStart(C)};
  $("#jrnShr").onclick=()=>shareTxt(`👥 Modo reunión · Trivia Bíblica\n${ord.map(t=>`${md[t.r-1]||t.r+"º"} ${t.n}: ${t.p} puntos`).join("\n")}\n✝️ ¡Jugamos y aprendimos de la Biblia!`,APPURL)}

/* =====================================================================
   6.9.0 · VERSÍCULO DEL DÍA (arriba en el inicio)
   - 170 versículos conocidos, en un orden fijo mezclado: el mismo para todos el mismo día.
   - Texto en NTV si la APK la tiene (con «NTV» y el aviso de Tyndale); si no, la Reina-Valera 1909.
   - «Escuchar» lee lo que se ve. «Compartir» arma la imagen con la Reina-Valera 1909, que es de uso libre.
   - «Lo leí»: una vez por día, +5 monedas y la racha de días seguidos (medallas a los 7 y a los 30).
   ===================================================================== */
const jVodRead=()=>{const v=D.vdl&&typeof D.vdl==="object"?D.vdl:{};return{d:typeof v.d==="string"?v.d:"",n:+v.n||0,b:+v.b||0,t:+v.t||0}};
const jVodRun=()=>{const v=jVodRead(),y=day(new Date(Date.now()-864e5));return v.d===todayS()||v.d===y?v.n:0};
function jVodCard(){
  const vr=verseOfDay(),vt=vr.t.replace(/^\(\d+:\d+\)\s*/,""),v=jVodRead(),hoy=v.d===todayS(),run=jVodRun();
  let fe="";try{fe=new Date().toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long"});fe=fe.charAt(0).toUpperCase()+fe.slice(1)}catch(e){}
  return`<section class="vod jvd" id="jvd"><div class="jvdh"><small>Versículo del día</small><span>${esc(fe)}</span></div>
  <div class="jvdb" id="jvdb" data-r="${esc(vr.r)}"><p class="jvdt" id="jvdt">«${esc(vt)}»</p><small class="ntvc" id="jvdc" hidden></small></div>
  <div class="vr"><span class="vref">${esc(vr.r)} · <span id="jvdv">RV 1909</span></span><span class="vact">${Tts.ok?'<button id="vsp" type="button" aria-label="Escuchar el versículo">🔊</button>':""}<button id="vsh" type="button" aria-label="Compartir el versículo como imagen">Compartir</button></span></div>
  <button type="button" class="jvdok${hoy?" on":""}" id="jvdok" ${hoy?'aria-disabled="true"':""}>${hoy?`✓ Leído hoy${run>1?` · ${run} días seguidos`:""}`:`✓ Lo leí <small>+5 🪙${run?` · racha de ${run} día${run>1?"s":""}`:""}</small>`}</button></section>`}
function jVodBind(){
  const box=$("#jvdb");if(!box)return;const vr=verseOfDay(),vt=vr.t.replace(/^\(\d+:\d+\)\s*/,"");
  if($("#vsp"))$("#vsp").onclick=()=>Tts.toggle(ttsVerse(vr.r,box.dataset.ntvText||vt),$("#vsp"));
  $("#vsh").onclick=()=>{const nt=!!box.dataset.ntvText;Promise.resolve(shareVerse(vr.r,vt)).then(()=>{if(nt)toast("La imagen va con la Reina-Valera 1909, que se puede compartir libremente.",{ms:4000})}).catch(()=>{})};
  $("#jvdok").onclick=()=>{const v=jVodRead();if(v.d===todayS())return;
    const y=day(new Date(Date.now()-864e5)),n=v.d===y?v.n+1:1;D.vdl={d:todayS(),n,b:Math.max(v.b,n),t:v.t+1};D.coins+=5;
    checkMedals();sv();Snd.play("ok");vib(25);
    const b=$("#jvdok");b.classList.add("on");b.setAttribute("aria-disabled","true");b.innerHTML=`✓ Leído hoy${n>1?` · ${n} días seguidos`:""}`;burstAt(b);
    if($(".jcoins b"))$(".jcoins b").textContent=D.coins.toLocaleString("es");
    toast(`¡Amén! +5 🪙${n>1?` · ${n} días seguidos leyendo la Palabra`:""}`,{ms:2600});};
  jVodFill(box)}
/* la NTV: lo guardado se muestra enseguida; se vuelve a pedir a los 14 días */
function jVodFill(box){
  if(typeof ntvOn!=="function"||!ntvOn())return;const pid=ntvPid(box.dataset.r);if(!pid)return;
  const put=x=>{if(!box.isConnected||!x||!x.t)return;$("#jvdt").textContent="«"+x.t+"»";box.dataset.ntvText=x.t;$("#jvdv").textContent="NTV";
    const c=$("#jvdc");c.textContent=x.c||ntvC().cp||"Santa Biblia, Nueva Traducción Viviente. Usado con permiso.";c.hidden=false;ntvFums(x.f)};
  const c=ntvC().v[pid];if(c){put(c);if(Date.now()-c.ts<NTV_TTL)return}
  ntvGet(pid).then(x=>{if(x&&!(c&&c.t===x.t&&c.c===x.c))put(x)}).catch(()=>{})}

/* =====================================================================
   6.11.0 · INICIO NUEVO, más ordenado y con cara de videojuego
   - Arriba: la barra del jugador (igual que antes).
   - El botón grande «JUGAR» (partida rápida del Desafío del Saber) y el desafío del día.
   - Cuatro accesos redondos: Ruletas, Misiones, Historia y Reunión (antes eran cuatro tarjetas largas).
   - El versículo del día, las partidas para seguir y los eventos, como antes.
   - Los juegos en una sola grilla con pestañas: Todos · Clásicos · Nuevos.
   Ninguna función se quitó: todo lo que estaba en el inicio sigue teniendo su botón.
   ===================================================================== */
let J_HTAB="all";
function jHome(){if(D.set&&D.set.hv==="v6")return jHomeV6();return jHomeN()}
function jHomeN(){
  stopAll();jProg();
  const me=D.name||"Jugador",L=jLevel(),M=jMisToday(),md=M.l.filter(m=>m.p>=m.n).length,toClaim=M.l.filter(m=>m.p>=m.n&&!m.cl).length;
  const rec=J_G[(hstr("rec"+todayS())>>>0)%J_G.length];
  const last=(D.hist||[])[0],lg=last&&jG(last.g);
  const cont=D.tower>0&&D.tower<10?{t:"Torre del Conocimiento",s:"Sigue en el piso "+(D.tower+1)+(D.tower+1===5||D.tower+1===10?" · ¡jefe!":""),g:"torre"}:lg&&lg.id!==rec.id?{t:lg.t,s:"Tu última partida: "+last.s.toLocaleString("es")+" puntos",g:lg.id}:null;
  const meds=MEDALS.filter(m=>D.medals[m.id]).sort((a,b)=>String(D.medals[b.id]).localeCompare(String(D.medals[a.id]))).slice(0,3);
  let spins=0;try{spins=["d","t","c","l"].reduce((a,k)=>a+(+jSpinsOf(k)||0),0)}catch(e){}
  const qa=(id,t,ic,c,c2,badge)=>`<button type="button" class="nqb" id="${id}" style="--gc:${c};--gc2:${c2}"><span class="nqi" aria-hidden="true">${ic}${badge?`<em>${badge}</em>`:""}</span><span class="nqt">${t}</span></button>`;
  const hr=new Date().getHours(),sal=hr<12?"¡Buen día":hr<20?"¡Buenas tardes":"¡Buenas noches";
  view(`<header class="jtop"><button class="ibtn mnu" id="mnu" aria-label="Abrir el menú">${ico("menu")}</button>
    <button type="button" class="jme" id="jme" aria-label="Mi perfil: ${esc(me)}, nivel ${L.n}"><span class="${avCls(jMyPic())}${jMyFr()}" style="--avc:${avc(me)}">${avIn(me,jMyPic())}</span><span class="jmn"><b>${esc(me)}</b><small>Nivel ${L.n}</small><span class="jxp"><i style="width:${L.pct}%"></i></span><small class="jxt">${L.cur.toLocaleString("es")} / ${L.need.toLocaleString("es")}</small></span></button>
    ${jCoins()}<button class="ibtn" id="pers" aria-label="Configuración">${ico("gear")}</button></header>
  <section class="nhero">${jScene("#2b2f9c","#0a0d38",230)}
    <div class="nhl">${jArt("book","nhb")}<div class="nht"><small>Trivia Bíblica</small><b>${sal}, ${esc(me)}!</b></div></div>
    <button type="button" class="nplay" id="nplay"><span class="npi" aria-hidden="true">${ico("play")}</span><span class="npt"><b>JUGAR</b><small>Partida rápida · 10 preguntas</small></span></button>
    <button type="button" class="nday" id="jrp" style="--gc:${rec.c};--gc2:${rec.c2}">${jArt(rec.art,"ndaya")}<span><small>Desafío del día</small><b>${rec.t}</b></span><span class="jchev" aria-hidden="true">›</span></button>
  </section>
  <nav class="nqa" aria-label="Accesos rápidos">
    ${qa("jwhc","Ruletas",jWheelSVG(J_WH[0].segs,{id:"nqwh",ptr:"nqwp",label:"Ruletas"}),"#d23f9a","#5a0f43",spins?spins:"")}
    ${qa("jmis","Misiones","🎯","#2f7de0","#0f2d6b",toClaim?"!":md+"/3")}
    ${qa("jhis","Historia","📖","#e08a1f","#6b3a05","")}
    ${qa("jreuc","Reunión","👥","#15956f","#053a2b",D.reuN?"":"✦")}
  </nav>
  ${jVodCard()}
  ${jEvCard()}
  ${jRunCard()}
  ${jReuCard()}
  ${cont?`<button type="button" class="jcont" id="jcont" style="--gc:${jG(cont.g).c};--gc2:${jG(cont.g).c2}">${jArt(jG(cont.g).art,"jca")}<span><small>Continuar</small><b>${cont.t}</b><small>${cont.s}</small></span><span class="jchev" aria-hidden="true">›</span></button>`:""}
  <div class="nsec"><h2 class="h2">Juegos</h2><div class="ntabs" role="tablist" aria-label="Qué juegos mostrar">${[["all","Todos"],["cla","Clásicos"],["new","Nuevos"]].map(([k,t])=>`<button type="button" role="tab" data-t="${k}" aria-selected="${J_HTAB===k}" class="${J_HTAB===k?"on":""}">${t}</button>`).join("")}</div></div>
  <div class="jgrid ngrid" id="ngrid">${jHomeTiles()}</div>
  <button type="button" class="lnk nall" id="allg">Ver la lista de juegos con su récord ›</button>
  <h2 class="h2">Más formas de jugar</h2>
  <div class="jmore">${J_MORE.filter(id=>!["rl","onl","reu"].includes(id)).map(qItem).filter(Boolean).map(m=>`<button type="button" class="jch" data-m="${m.id}" style="--tc:${m.c}"><span class="qi">${ico(m.i)}</span><span>${m.s}</span></button>`).join("")}</div>
  ${meds.length?`<h2 class="h2">Últimos logros <button type="button" class="lnk" id="allmed">Ver todos</button></h2><div class="jlog">${meds.map(m=>`<div class="jlg"><i aria-hidden="true">${m.e}</i><b>${m.t}</b></div>`).join("")}</div>`:""}
  <p class="hlp"><button type="button" id="hlp" class="lnk">❓ Cómo jugar</button></p>`,"home");
  $("#mnu").onclick=drawer;$("#pers").onclick=()=>{Snd.play("click");settings("ap")};$("#jme").onclick=()=>{Snd.play("click");stats()};
  $("#nplay").onclick=()=>{Snd.play("click");jCover("saber")};
  $("#jmis").onclick=()=>{Snd.play("click");jMissions()};$("#jhis").onclick=()=>{Snd.play("click");jHistoria()};$("#jreuc").onclick=()=>{Snd.play("click");jReunion()};$("#jwhc").onclick=()=>{Snd.play("click");jWheels(jSpinsOf("d")?"d":J_WSEL)};
  if($("#jevc"))$("#jevc").onclick=()=>{Snd.play("click");jEvento()};$("#jrp").onclick=()=>{Snd.play("click");jCover(rec.id)};
  jRunBind();jReuBind();jVodBind();
  if($("#jcont"))$("#jcont").onclick=()=>{Snd.play("click");cont.g==="torre"?jTower():jCover(cont.g)};
  $("#allg").onclick=()=>{Snd.play("click");modos()};if($("#allmed"))$("#allmed").onclick=()=>{Snd.play("click");stats()};
  $$(".ntabs button").forEach(b=>b.onclick=()=>{if(J_HTAB===b.dataset.t)return;Snd.play("click");J_HTAB=b.dataset.t;$$(".ntabs button").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b)});$("#ngrid").innerHTML=jHomeTiles();jHomeTileBind()});
  jHomeTileBind();
  $$(".jmore [data-m]").forEach(b=>b.onclick=()=>{const m=qItem(b.dataset.m);if(m)m.go()});
  $("#hlp").onclick=help}
function jHomeTiles(){
  const t=(g,i)=>`<button type="button" class="jcard" data-g="${g.id}" style="--gc:${g.c};--gc2:${g.c2};--i:${i}">${J_N10<=J_G.indexOf(g)&&J_HTAB!=="new"?'<span class="nnew">NUEVO</span>':""}${jArt(g.art)}<b>${g.t}</b></button>`;
  const ex=i=>`<button type="button" class="jcard" data-m="rl" style="--gc:#c2308f;--gc2:#4a0d35;--i:${i}"><span class="jart jwh">${miniWheel()}</span><b>Ruleta de coronas</b></button><button type="button" class="jcard" data-m="onl" style="--gc:#127850;--gc2:#06301f;--i:${i+1}"><span class="jart jgl">${ico("globe")}</span><b>Con amigos en línea</b></button>`;
  if(J_HTAB==="new")return J_G.slice(J_N10).map(t).join("");
  if(J_HTAB==="cla")return J_G.slice(0,J_N10).map(t).join("")+ex(J_N10);
  return J_G.map(t).join("")+ex(J_G.length)}
function jHomeTileBind(){
  $$("#ngrid .jcard[data-g]").forEach(b=>b.onclick=()=>{Snd.play("click");jCover(b.dataset.g)});
  $$("#ngrid [data-m]").forEach(b=>b.onclick=()=>{const m=qItem(b.dataset.m);if(m)m.go()})}
