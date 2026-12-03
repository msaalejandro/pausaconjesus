/* =====================================================================
   LECCIONES: el contenido de cada sesión (guía, preguntas, dinámica, audio).
   Se preparan una vez y cualquier grupo las puede usar en sus propias fechas.
   La clave (por ejemplo "el-desierto") es la que se pone en el calendario
   del grupo, en datos/grupo.js.
   ===================================================================== */
window.LECCIONES = {
  "el-desierto": {
    imagen: { base: "sesion-el-desierto", foco: "50% 72%", alt: "La silla de papel con el rebozo, sola en medio de dunas de papel arrugado bajo un cielo marfil." },
    tema: "El desierto",
    fuente: "Apuntes sobre la oración · Capítulo VI",
    categoria: "Oración",
    lectura: "12 min de lectura",
    idea: "El desierto es el lugar donde Dios, quitándonos los apoyos de siempre, nos habla al corazón y nos muestra su verdadero rostro: no el de un amo, sino el de un esposo que tiene sed de nosotros.",
    puntos: [
      { t: "Donde se caen los apoyos",
        p: ["La palabra misma lo dice: el desierto es un lugar abandonado, donde falta el pan, el agua y la compañía que normalmente nos sostienen. Ahí nadie sobrevive por sí mismo.",
            "Por eso el desierto revela nuestra verdad: somos frágiles, dependientes y mortales. El Apocalipsis describe al que se creía rico y en realidad estaba pobre, ciego y desnudo."],
        refs: "Ap 3,17",
        a: "Un desierto puede ser una enfermedad, una pérdida, una soledad que no elegimos o una etapa de sequedad en la oración." },
      { t: "No se va por cuenta propia",
        p: ["Nadie busca el desierto por gusto. Es el Espíritu quien lleva, como llevó a Jesús; san Marcos llega a decir que lo empujó.",
            "El profeta Oseas lo presenta como iniciativa de un Dios enamorado: Él conduce a su esposa al desierto para hablarle al corazón, y ahí la alimenta con su Palabra."],
        refs: "Mt 4,1 · Lc 4,1 · Mc 1,12 · Os 2,16 · Ap 12,6",
        a: "El desierto no es castigo ni señal de que Dios se fue. Puede ser su manera de llevarnos aparte." },
      { t: "Del amo al esposo",
        p: ["Arrastramos, desde Adán, una imagen deformada de Dios: un señor que vigila, exige y castiga. En el desierto esa imagen se rompe.",
            "Oseas lo dice con una imagen fuerte: Dios quiere que dejemos de llamarlo «mi amo» y lo llamemos «esposo mío». Su rostro verdadero es el de alguien enamorado, no el de un déspota."],
        refs: "Os 2,18",
        a: "Cuando fallo, ¿me acerco a Dios con miedo a su reacción o con la confianza de quien se sabe amado?" },
      { t: "El pozo escondido",
        p: ["El autor recuerda a El Principito: lo bello del desierto es que esconde un pozo. Junto a ese pozo está Jesús, sentado y esperando, y es Él quien pide: «Dame de beber». San Agustín ve en la samaritana una figura de toda la Iglesia.",
            "La sorpresa es que Dios también tiene sed: sed de nosotros, una sed que lo lleva hasta la cruz. También Dios tiene su desierto, y es la ausencia del hombre que no responde a su amor."],
        refs: "Jn 4,5-26 · Jn 4,23 · Jn 19,28",
        a: "La oración no empieza por lo que yo le pido, sino por la sed que Él tiene de mí." },
      { t: "Frente a nuestras fieras",
        p: ["Sin los apoyos de siempre salen a la luz lo que escondíamos: vicios, heridas, inclinaciones torcidas. Y sobre todo el orgullo espiritual, ese esfuerzo constante por salvarnos con nuestras propias fuerzas.",
            "Solo cuando ese ruido se apaga podemos oír a Dios como lo oyó Elías: no en el viento ni en el fuego, sino en una brisa suave, una voz hecha de silencio."],
        refs: "1 Re 19,9-13",
        a: "El silencio incomoda porque nos muestra lo que evitamos ver. Ahí mismo es donde Dios habla." },
      { t: "Todo es misericordia",
        p: ["Reconocer nuestra miseria no es para hundirnos. La única razón por la que Dios nos lleva al desierto es que su misericordia es eterna, como repite el salmo. Ahí aprendemos a esperarlo todo de ella y nada de nuestros méritos.",
            "Como Moisés en el Horeb, descalzos y con el rostro cubierto ante la zarza ardiente, recibimos la revelación de su Nombre."],
        refs: "Sal 136 · Ex 3,1-6",
        a: "La humildad no es despreciarse: es aceptar la verdad sobre uno mismo y dejar que Dios la abrace." },
      { t: "La Pascua sucede en silencio",
        p: ["La zarza que arde sin consumirse apunta a la cruz y a la resurrección: Cristo arde en el fuego del Espíritu, en el amor al Padre y a nosotros. Y nadie vio el instante en que resucitó; el pregón pascual dice que solo aquella noche lo supo.",
            "La Iglesia entrará en la gloria siguiendo a su Señor en una última Pascua. El capítulo concluye que toda la vida de oración se resume en dejar que Cristo viva en nosotros su alabanza y su ofrenda al Padre."],
        refs: "Ex 3,2 · CCE 677 · Pregón pascual (Exsultet)",
        a: "Orar es menos hacer cosas para Dios y más dejar que Él haga en mí." }
    ],
    dinamica: {
      duracion: 70,
      agenda: [
        { min: 5,  t: "Apertura en silencio", d: "Dos minutos de silencio total. Luego se lee en voz alta Oseas 2,16-18 (en algunas Biblias es 2,14-16)." },
        { min: 20, t: "Exposición por puntos", d: "Recorrer los 7 puntos de la guía. Idea central primero; un ejemplo concreto por punto." },
        { min: 30, t: "Grupos pequeños", d: "Grupos de 3 o 4 personas. Tres rondas de 10 minutos, una pregunta a la vez." },
        { min: 10, t: "Puesta en común", d: "Cada grupo comparte una sola frase o descubrimiento. Nada de lo personal sale del grupo sin permiso." },
        { min: 5,  t: "Cierre con oración", d: "Leer juntos el Salmo 63 (62), «mi alma tiene sed de ti», y terminar con un Padre Nuestro." }
      ],
      rondas: [
        { t: "Mi desierto", sub: "Puntos 1 y 2", min: 10, q: [
          "¿Qué desierto estoy viviendo, o he vivido? ¿Qué apoyo se me cayó?",
          "¿Lo viví como castigo, como abandono, o como un lugar donde Dios me llevó aparte?" ] },
        { t: "El rostro de Dios", sub: "Puntos 3 y 4", min: 10, q: [
          "Cuando fallo, ¿a qué Dios me dirijo: al amo o al esposo? ¿De dónde me viene esa imagen?",
          "Jesús me dice «dame de beber». ¿Qué creo que me está pidiendo hoy?" ] },
        { t: "El silencio", sub: "Puntos 5 a 7", min: 10, q: [
          "¿Qué ruidos uso para no quedarme en silencio?",
          "¿En qué parte de mi vida sigo intentando salvarme con mis propias fuerzas?" ] }
      ],
      reglas: ["Cada quien habla sin ser interrumpido.", "Se vale decir «paso».", "Escuchar sin aconsejar ni corregir.", "Lo que se comparte en el grupo se queda en el grupo."]
    },
    semana: {
      pregunta: "¿Qué me está diciendo Dios al corazón en el desierto que hoy estoy viviendo?",
      practica: "Cada día, diez minutos de silencio sin teléfono. Sin pedir nada: solo quedarte con Él, como junto al pozo.",
      cierre: "Al final de la semana, escribe una frase con lo que descubriste. La compartimos en la próxima sesión."
    },
    audios: [
      { t: "Salmo 63 (62)", d: "«Mi alma tiene sed de ti»", src: "/audio/salmo-63.mp3", dur: "1:21" }
    ],
    videos: [
      { t: "El desierto", tipo: "Cortometraje · Pausa con Jesús", d: "Una pausa de unos minutos para volver a la reflexión del desierto: dejar los apoyos de siempre y escuchar a Dios hablar al corazón.", yt: "wuQYBxMROLw", destacarHasta: "2026-10-23" }
    ],
    materiales: [
      { tipo: "PDF", t: "Apuntes sobre la oración", d: "Libro completo en Google Drive. Lee el Capítulo VI, «El desierto».", url: "https://drive.google.com/file/d/1NQtbZ2IEXHPJmRNAeYyOb8HkknZFlrjJ/view?usp=drivesdk" }
    ],
    biblia: [
      ["Os 2,16-18", "Te llevaré al desierto"], ["Mc 1,12-13", "Jesús en el desierto"],
      ["Jn 4,5-26", "La samaritana en el pozo"], ["Jn 19,28", "«Tengo sed»"],
      ["1 Re 19,9-13", "Elías y la brisa suave"], ["Ex 3,1-6", "La zarza ardiente"],
      ["Sal 136", "Eterna es su misericordia"], ["Sal 63", "Mi alma tiene sed de ti"],
      ["CCE 677", "La última Pascua de la Iglesia"]
    ],
    notaBiblia: "La numeración de Oseas cambia según la edición."
  },

  "la-amistad-con-jesus": {
    imagen: { base: "sesion-la-amistad-con-jesus", foco: "55% 62%", alt: "Jesús, sentado en una silla de papel bajo un árbol, junto a otra silla vacía con el rebozo: un lugar junto a Él." },
    tema: "La amistad con Jesús",
    fuente: "Imitación de Cristo · Libro II, capítulos VII, VIII y XI",
    categoria: "Vida interior",
    lectura: "18 min de lectura",
    idea: "En el desierto descubrimos que necesitamos a Dios. Ahora descubrimos que Jesús nos llama amigos, y que su amistad es incondicional: no se gana y no se retira, ni siquiera cuando le fallamos. Pero no es barata. Ser su amigo es compartir su vida, también su cruz, y por eso, como decía santa Teresa, tiene tan pocos amigos.",
    puntos: [
      { t: "El Maestro está aquí y te llama",
        p: ["Tomás de Kempis abre el capítulo VIII con una escena del Evangelio: María llora por la muerte de su hermano Lázaro, y Marta se le acerca para decirle en voz baja que el Maestro está ahí y la llama. María se levanta de inmediato y va a su encuentro.",
            "Kempis dice que es una hora feliz aquella en que Jesús nos llama de las lágrimas al gozo. Es el paso que da esta sesión: el desierto no termina con nuestro esfuerzo, sino con alguien que pronuncia nuestro nombre."],
        refs: "Jn 11,28-29",
        ecos: [
          { tipo: "Historia", t: "Quién fue Tomás de Kempis", d: "Monje de los Países Bajos (hacia 1380-1471) que pasó la mayor parte de su vida en el monasterio de Monte Santa Inés, cerca de Zwolle. Formó parte de la Devotio Moderna, un movimiento que buscaba una fe sencilla, interior y vivida en lo cotidiano. Su Imitación de Cristo es uno de los libros cristianos más leídos de la historia." },
          { tipo: "Biblia", t: "Betania, la casa de los amigos", d: "Betania estaba a unos tres kilómetros de Jerusalén (Jn 11,18). Ahí vivían Marta, María y Lázaro, y el Evangelio dice sin rodeos que Jesús los amaba (Jn 11,5). Era también el lugar donde se quedaba a pasar la noche en sus últimos días (Mt 21,17)." }
        ],
        a: "Después del desierto, Jesús no me pide que me levante solo. Me llama, y basta con ir." },
      { t: "Ya no siervos, sino amigos",
        p: ["En la última cena Jesús cambia el nombre de la relación: el siervo no sabe lo que hace su señor; al amigo se le cuenta todo. Y aclara de quién fue la iniciativa: no lo elegimos nosotros a Él, Él nos eligió.",
            "Es la continuación de lo que vimos en el desierto, cuando Dios dejaba de ser «mi amo». Ahora Jesús nos llama amigos, y la prueba que da es que entrega la vida por nosotros."],
        refs: "Jn 15,13-16",
        ecos: [
          { tipo: "Biblia", t: "Amigos de Dios desde antes", d: "La Escritura ya conocía esta palabra: Abraham es llamado amigo de Dios (Is 41,8; St 2,23), y el Señor hablaba con Moisés cara a cara, como un hombre habla con su amigo (Ex 33,11). Jesús abre esa amistad a todos sus discípulos." },
          { tipo: "Historia", t: "«Amigo del César»", d: "En el Imperio romano, «amigo del César» era un título de honor para personas cercanas al poder; el Evangelio lo menciona en el juicio a Jesús (Jn 19,12). Jesús, en cambio, llama amigos a pescadores y gente sencilla." },
          { tipo: "Magisterio", t: "Benedicto XVI", d: "En la Misa Crismal de 2006 explicó que la amistad es comunión de pensamiento y de voluntad: llegar a querer lo que el otro quiere. Y que a Jesús se le conoce escuchándolo en su Palabra y estando con Él en la oración." }
        ],
        a: "No tengo que ganarme la amistad de Jesús. Ya me la ofreció; me toca recibirla y cuidarla." },
      { t: "El amigo que no se va",
        p: ["El capítulo VII empieza con una comparación sencilla: todo lo creado cambia y se nos escapa de las manos, mientras que Jesús es fiel y permanece. Toda carne es hierba, recuerda Kempis con Isaías. Y promete: cuando todos se vayan, Él no te dejará.",
            "Su fidelidad no depende de la nuestra. En el huerto, Jesús todavía llama «amigo» a Judas, que llega a entregarlo. Y a Pedro, que lo negó tres veces, no le pide explicaciones: le pregunta tres veces si lo ama y le confía a los suyos. San Pablo lo resume: Cristo murió por nosotros cuando todavía éramos pecadores."],
        refs: "Is 40,6-8 · Mt 26,50 · Jn 21,15-17 · Rm 5,8",
        ecos: [
          { tipo: "Biblia", t: "«Amigo, ¿a qué vienes?»", d: "Es lo que Jesús dice a Judas cuando llega con los guardias (Mt 26,50). No lo llama traidor: lo llama amigo. Y en la orilla del lago, después de la resurrección, prepara pescado asado para los mismos que lo habían abandonado (Jn 21,9-13)." },
          { tipo: "Santos", t: "Santa Teresa de Jesús", d: "Entre sus papeles se encontró un breve poema que dice: «Nada te turbe, nada te espante; todo se pasa, Dios no se muda». Es el mismo contraste de Kempis entre lo que cambia y Aquel que permanece. Y concluye: «Solo Dios basta»." }
        ],
        a: "Mi fidelidad puede fallar; la suya no. No tengo que ganarme de nuevo su amistad cada vez que caigo: solo volver." },
      { t: "Un corazón con un solo trono",
        p: ["Jesús, dice Kempis, no comparte el centro: quiere reinar en el corazón como en su casa. Cuando hacemos espacio, Él viene a vivir dentro.",
            "Y lo resume en una regla: quien busca a Jesús en todas las cosas lo encuentra; quien se busca a sí mismo, solo encuentra su propio daño. Es lo que Jesús decía: donde está tu tesoro, ahí está tu corazón."],
        refs: "Mt 6,21",
        ecos: [
          { tipo: "Santos", t: "San Agustín", d: "Abre sus Confesiones con una frase que resume este punto: «Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti» (Confesiones I,1). El trono del que habla Kempis es ese lugar que nada más logra llenar." }
        ],
        a: "¿Qué ocupa el centro de mi día cuando nadie me ve?" },
      { t: "Un tesoro que cuesta todo",
        p: ["Kempis lo dice con fuerza: encontrar a Jesús es encontrar un tesoro por encima de todo bien. El más pobre del mundo es el que vive sin Él, y el más rico, el que vive en su gracia. Jesús lo contó en una parábola: un hombre encuentra un tesoro en un campo y, lleno de alegría, vende todo lo que tiene para comprarlo.",
            "Ahí aparece el precio. Un joven rico le pregunta a Jesús qué le falta, y el Evangelio dice que Jesús lo miró con amor antes de responderle: deja lo que tienes y sígueme. El joven se fue triste, porque tenía muchos bienes. El amor de Jesús fue incondicional; la respuesta del joven, no."],
        refs: "Mt 13,44 · Mc 10,17-22",
        ecos: [
          { tipo: "Historia", t: "Un tesoro enterrado", d: "En tiempos de Jesús, lo más seguro para guardar algo valioso era esconderlo bajo tierra, como hace el siervo de la parábola de los talentos (Mt 25,25). Por eso no era raro que alguien, trabajando un campo, encontrara un tesoro que otro había olvidado." },
          { tipo: "Magisterio", t: "Benedicto XVI", d: "En la misa de inicio de su pontificado, en 2005, habló del miedo a que Cristo nos quite algo si lo dejamos entrar del todo, y respondió: «¡No tengáis miedo de Cristo! Él no quita nada, y lo da todo»." }
        ],
        a: "El precio no se paga para que Jesús me quiera: ya me quiere. Se paga porque yo lo quiero a Él, y lo que dejo vale menos que lo que encuentro." },
      { t: "«Por eso tienes tan pocos amigos»",
        p: ["Se cuenta que santa Teresa, en uno de sus viajes para fundar conventos, cayó al agua y al lodo cuando el carro cruzaba un río. Quejándose con el Señor, oyó: «Así trato yo a mis amigos». Y ella, con su buen humor de siempre, respondió: «¡Por eso tienes tan pocos!». La anécdota viene de la tradición, no de sus escritos, pero retrata bien su trato con Jesús: libre, confiado y sincero.",
            "Kempis dice lo mismo sin humor en el capítulo XI: Jesús tiene muchos que lo siguen hasta partir el pan, pero pocos hasta beber el cáliz de su pasión; muchos que lo aman mientras reciben consuelos, y pocos que lo aman por Él mismo. Cuando muchos lo dejaron, Jesús preguntó a los Doce si también querían irse. Pedro respondió: «Señor, ¿a quién iremos? Tú tienes palabras de vida eterna»."],
        refs: "Jn 6,66-68 · Mt 20,22 · Lc 9,23",
        ecos: [
          { tipo: "Santos", t: "Teresa de Jesús, 15 de octubre", d: "Carmelita de Ávila (1515-1582). Reformó el Carmelo y fundó diecisiete monasterios, viajando en carro por caminos difíciles y a menudo enferma. Es doctora de la Iglesia desde 1970 y su fiesta es el 15 de octubre, la víspera de esta sesión." },
          { tipo: "Biblia", t: "¿Pueden beber el cáliz?", d: "Santiago y Juan le pidieron a Jesús los primeros lugares en su Reino, y Él les preguntó si podían beber el cáliz que Él iba a beber (Mt 20,22). Dijeron que sí sin saber lo que pedían; años después, Santiago fue el primero de los Doce en morir por Él (Hch 12,2)." }
        ],
        a: "La pregunta de fondo de esta sesión: ¿busco a Jesús por lo que me da, o por quien es?" },
      { t: "Cuidar la amistad",
        p: ["Para Kempis, saber conversar con Jesús es un gran arte, y saber conservarlo, una gran sabiduría. No da técnicas: da actitudes. Sé humilde y pacífico, y Jesús estará contigo. Como toda amistad, esta se cuida con tiempo, confianza y conversación, como María a los pies de Jesús, que solo lo escuchaba.",
            "Y no nos aísla: Kempis pide amar a los amigos y a los enemigos por amor a Jesús. El capítulo VIII termina con una promesa para los días grises: la gracia viene y parece irse, pero después del invierno llega el verano, y después de la noche, el día. Ahí empezará nuestra próxima sesión: ¿qué pasa cuando no siento a Dios?"],
        refs: "Lc 10,38-42 · Jn 15,12.17",
        ecos: [
          { tipo: "Santos", t: "Santa Teresa y la oración", d: "Definió la oración mental como «tratar de amistad, estando muchas veces tratando a solas con quien sabemos nos ama» (Libro de la Vida 8,5). El Catecismo retoma esta definición (CCE 2709)." },
          { tipo: "Santos", t: "El campesino de Ars", d: "San Juan María Vianney, párroco de Ars, en Francia, se fijó en un campesino que pasaba largos ratos ante el sagrario. Cuando le preguntó qué hacía, respondió: «Yo lo miro y Él me mira» (CCE 2715). Es la amistad que ya no necesita muchas palabras." },
          { tipo: "Santos", t: "Elredo de Rievaulx", d: "Abad cisterciense inglés del siglo XII. Escribió un diálogo sobre la amistad espiritual que empieza diciendo a su amigo: aquí estamos tú y yo, y espero que Cristo esté entre nosotros como un tercero. Para él, la amistad humana empieza, crece y llega a su plenitud en Cristo." }
        ],
        a: "Orar puede ser tan sencillo como platicar con un amigo que ya me conoce. Y esa amistad me enseña a querer mejor a los demás." }
    ],
    dinamica: {
      duracion: 70,
      agenda: [
        { min: 5,  t: "Apertura en silencio", d: "Dos minutos de silencio total. Luego se lee en voz alta Juan 11,28-29 y se plantean las dos caras de la sesión: Jesús nos llama amigos sin condiciones, y esa amistad tiene un precio. ¿Cómo se vive una amistad así con alguien a quien no veo?" },
        { min: 20, t: "Exposición por puntos", d: "Dos movimientos: la amistad incondicional (puntos 1 a 4) y su precio (puntos 5 a 7). Por cada punto, un ejemplo de la amistad humana y uno de los textos de «Para profundizar». La víspera fue la fiesta de santa Teresa: buen pretexto para contar su anécdota en el punto 6." },
        { min: 30, t: "Grupos pequeños", d: "Grupos de 3 o 4 personas. Tres rondas de 10 minutos, una pregunta a la vez." },
        { min: 10, t: "Puesta en común", d: "Cada grupo comparte una sola frase o descubrimiento. Nada de lo personal sale del grupo sin permiso." },
        { min: 5,  t: "Cierre con oración", d: "Leer despacio Juan 15,9-17, «los llamo amigos». Un minuto de silencio para decirle a Jesús algo como se le dice a un amigo. Rezar juntos el Salmo 16 (15), que llama al Señor «mi copa»: el mismo cáliz del punto 6. Terminar con un Padre Nuestro." }
      ],
      rondas: [
        { t: "Me llama", sub: "Puntos 1 y 2", min: 10, q: [
          "María se levantó en cuanto supo que Jesús la llamaba. Recuerda un momento en que sentiste a Jesús cerca, o que te llamaba: ¿qué estaba pasando?",
          "Dios hablaba con Moisés como un hombre habla con su amigo. ¿Me sale hablarle así a Jesús, o lo siento más lejano: un juez, un maestro, alguien a quien acudo solo en apuros?" ] },
        { t: "Un amor que no se retira", sub: "Puntos 3 y 4", min: 10, q: [
          "Jesús llamó «amigo» a Judas, y a Pedro, después de que lo negó, solo le preguntó si lo amaba. ¿Me cuesta creer que su amistad sigue en pie cuando le fallo?",
          "Santa Teresa escribió: «todo se pasa, Dios no se muda». ¿Le estoy pidiendo a alguien, o a algo, lo que solo Dios me puede dar?" ] },
        { t: "El precio de la amistad", sub: "Puntos 5 a 7", min: 10, q: [
          "Santa Teresa le reclamó a Jesús: «por eso tienes tan pocos amigos». ¿Qué me ha costado, o me costaría hoy, ser de verdad su amigo?",
          "Kempis dice que muchos siguen a Jesús hasta partir el pan y pocos hasta beber el cáliz. ¿Hasta dónde lo sigo yo? ¿Lo busco por lo que me da, o por quien es?" ] }
      ],
      reglas: ["Cada quien habla sin ser interrumpido.", "Se vale decir «paso».", "Escuchar sin aconsejar ni corregir.", "Lo que se comparte en el grupo se queda en el grupo."]
    },
    preparar: {
      pregunta: "Si tuviera que describir mi relación con Jesús como una amistad, ¿cómo sería hoy?",
      practica: "Lee el capítulo VIII y, si puedes, el XI, «Cuán pocos son los que aman la cruz de Cristo». Quédate con una frase que te toque.",
      cierre: "Llévala a la sesión: puede ser tu punto de partida en la conversación."
    },
    semana: {
      pregunta: "Si Jesús me llama amigo, ¿qué lugar real le estoy dando en mis días, y qué estoy dispuesto a que me cueste?",
      practica: "Una vez al día, cuéntale a Jesús algo de tu día, bueno o malo, antes de contárselo a nadie más. Y elige en la quincena un gesto que te cueste —un perdón, una renuncia, una visita— y ofréceselo como se hace algo por un amigo.",
      cierre: "Cada noche pregúntate: ¿dónde estuviste hoy conmigo? Trae una frase de lo que descubriste a la próxima sesión."
    },
    audios: [
      { t: "Salmo 16 (15)", d: "«Tú eres mi bien»", src: "/audio/salmo-16.mp3", dur: "1:10" }
    ],
    videos: [
      { t: "La amistad con Jesús", tipo: "Cortometraje · Pausa con Jesús", d: "Una pausa en imágenes para preparar la sesión y volver a la reflexión sobre nuestra amistad con Jesús.", yt: "pK3men65aus", destacarHasta: "2026-10-30" }
    ],
    materiales: [
      { tipo: "Libro", h: "Lee los capítulos", t: "Imitación de Cristo", d: "Texto completo en textos.info, gratis. Lee en el Libro II los capítulos VII, «Del amor de Jesús sobre todas las cosas», VIII, «De la familiar amistad con Jesús», y XI, «Cuán pocos son los que aman la cruz de Cristo». Son cortos.", url: "https://www.textos.info/tomas-de-kempis/imitacion-de-cristo/ebook" }
    ],
    biblia: [
      ["Jn 11,28-29", "El Maestro está aquí y te llama"], ["Jn 15,9-17", "Los llamo amigos"],
      ["Ex 33,11", "Cara a cara, como un amigo"], ["Is 41,8", "Abraham, mi amigo"],
      ["Is 40,6-8", "Toda carne es hierba"], ["Mt 26,50", "«Amigo, ¿a qué vienes?»"],
      ["Jn 21,15-17", "¿Me amas?"], ["Rm 5,8", "Cuando aún éramos pecadores"],
      ["Mt 6,21", "Donde está tu tesoro"], ["Mt 13,44", "El tesoro escondido"],
      ["Mc 10,17-22", "El joven rico"], ["Jn 6,66-68", "¿A quién iremos?"],
      ["Mt 20,22", "¿Pueden beber el cáliz?"], ["Lc 9,23", "Tome su cruz y sígame"],
      ["Lc 10,38-42", "María a los pies de Jesús"], ["Sal 16", "Tú eres mi bien, mi copa"]
    ]
  },

  "la-amistad-que-ilumina": {
  "imagen": { "base": "sesion-la-amistad-que-ilumina", "foco": "40% 62%", "alt": "De noche, la silla con el rebozo y una lamparita encendida junto a un camino de piedras que sube hacia las casas iluminadas del pueblo." },
  "tema": "La amistad que ilumina",
  "fuente": "Evangelio · Juan 8,12 y Mateo 5,14-16",
  "categoria": "Vida interior",
  "lectura": "12 min de lectura",
  "idea": "Después del desierto y del encuentro con Jesús como amigo, descubrimos cómo su amistad transforma nuestra vida: recibimos su luz, aprendemos a mirar con Él y compartimos su amor en lo cotidiano.",
  "preguntaCentral": "¿Qué empieza a cambiar en mi manera de ver y de vivir cuando dejo que Jesús sea mi amigo?",
  "objetivo": "Reconocer a Jesús como la luz que recibimos y permitir que su amistad transforme nuestra mirada, nuestras decisiones y nuestro trato con los demás.",
  "lecturaBase": "Juan 8,12 y Mateo 5,14-16",
  "puntos": [
    {
      "id": "P1",
      "t": "Una luz nos encuentra",
      "refs": "Jn 1,4-9 · Ex 13,21-22",
      "p": [
        "En el desierto, la columna de fuego permitía al pueblo avanzar de noche. La oscuridad seguía alrededor, pero Dios ofrecía una presencia que orientaba el camino.",
        "Quizá todavía cargamos preguntas, dificultades o incertidumbre. La amistad con Jesús puede comenzar precisamente ahí, cuando le permitimos acompañarnos sin exigirnos haber resuelto primero toda nuestra vida.",
        "En el prólogo de Juan, la luz procede del Verbo. Antes de preguntarnos cuánto estamos haciendo por Dios, podemos reconocer cómo se ha acercado Él a nosotros."
      ],
      "a": "Reconoce con gratitud una forma concreta en la que has recibido ayuda para caminar.",
      "pregunta": "¿Recuerdas una persona, una palabra o un momento que te ayudó a encontrar dirección cuando no sabías cómo seguir?",
      "transicion": "Si Jesús se acerca para acompañarnos, ¿qué significa dejar que sea Él quien nos oriente?",
      "ecos": [
        {
          "tipo": "Magisterio",
          "t": "Lumen fidei, 4",
          "d": "Francisco explica que la fe nace del encuentro con Dios y con un amor que nos precede. Ese encuentro abre una nueva mirada sobre nuestra existencia."
        }
      ]
    },
    {
      "id": "P2",
      "t": "El amigo nos enseña a mirar",
      "refs": "Jn 8,12 · Jn 9,35-41",
      "p": [
        "La amistad nos permite conocer la mirada del otro: qué considera valioso, qué le duele y qué espera. En nuestra relación con Jesús también hay un aprendizaje: acercarnos a las personas desde lo que Él nos revela del Padre.",
        "En Juan 9, el encuentro del hombre que había sido ciego culmina en reconocer a Jesús y creer en Él. La visión física y el descubrimiento de quién es Jesús forman parte del relato, pero no son idénticos.",
        "Ser iluminados por Cristo implica revisar nuestros criterios. Quizá hemos medido a alguien por su utilidad, sus errores, su apariencia o su éxito. Conocer a Jesús nos invita a descubrir qué estamos dejando de ver."
      ],
      "a": "Detén un juicio apresurado y escucha antes de sacar una conclusión.",
      "pregunta": "¿Sobre qué persona o situación necesitas pedirle a Jesús que te ayude a mirar de otra manera?",
      "transicion": "Aprender a mirar también supone reconocer que nuestra propia mirada necesita cambiar.",
      "ecos": [
        {
          "tipo": "Padres de la Iglesia",
          "t": "San Agustín · Tratado sobre Juan 34,8-9",
          "d": "Agustín relaciona la promesa de la luz con seguir a Cristo y necesitar su ayuda para hacerlo. Es una interpretación espiritual que invita a caminar con Él."
        }
      ]
    },
    {
      "id": "P3",
      "t": "Dejarnos iluminar",
      "refs": "Mt 6,19-24",
      "p": [
        "Jesús habla del ojo como lámpara del cuerpo dentro de una enseñanza que incluye el tesoro, el corazón y el servicio a Dios o al dinero. Nuestra manera de mirar está relacionada con aquello a lo que damos valor.",
        "Podemos preguntarnos qué está orientando nuestras decisiones. El deseo de reconocimiento, la comparación o el miedo pueden ocupar tanto espacio que terminamos viendo todo desde ellos.",
        "La amistad con Jesús abre un espacio para hablar con verdad: reconocer lo que nos mueve, lo que nos cuesta y lo que necesita conversión. Esta es una aplicación pastoral del pasaje; no significa que cualquier confusión, tristeza o falta de emoción religiosa sea consecuencia de una culpa personal."
      ],
      "a": "Lleva a la oración una decisión concreta y pregúntate qué estás tratando de proteger o conseguir con ella.",
      "pregunta": "¿Qué suele pesar más en tus decisiones: la aprobación, la seguridad, el miedo, el amor, la confianza…?",
      "transicion": "Cuando permitimos que esa luz transforme nuestro interior, empieza a notarse en nuestra manera de vivir.",
      "ecos": [
        {
          "tipo": "Contexto bíblico",
          "t": "La mirada y el tesoro",
          "d": "Conviene leer Mateo 6,22-23 dentro de Mateo 6,19-24: la lámpara del cuerpo aparece entre la enseñanza sobre el tesoro y la advertencia sobre servir a dos señores."
        }
      ]
    },
    {
      "id": "P4",
      "t": "Una amistad que se vuelve visible",
      "refs": "Mt 5,14-16",
      "p": [
        "La lámpara está puesta para alumbrar a quienes se encuentran en la casa. Jesús vincula la luz de los discípulos con unas obras que llevan a reconocer al Padre.",
        "Podemos comenzar por nuestra propia casa: las relaciones y responsabilidades cercanas. ¿Qué ocurre con las personas cuando convivimos con ellas? ¿Encuentran escucha, honestidad, paciencia y disposición para ayudar?",
        "Recibimos de Cristo la luz que compartimos. Su amistad puede hacerse visible al cumplir una promesa, reconocer un error o tratar con dignidad a una persona que otros ignoran."
      ],
      "a": "Elige una respuesta concreta de escucha, honestidad, paciencia o reparación en una relación cercana.",
      "pregunta": "¿En qué relación cercana podría hacerse más visible tu amistad con Jesús?",
      "transicion": "Las obras que iluminan tienen una forma reconocible: el amor al otro.",
      "ecos": [
        {
          "tipo": "Catecismo",
          "t": "CCE 748 · Una luz recibida",
          "d": "El Catecismo explica que la Iglesia recibe de Cristo la luz que comunica y la compara con la luna que refleja la luz del sol. Nuestra aplicación personal parte de esa dependencia de Él."
        }
      ]
    },
    {
      "id": "P5",
      "t": "La luz toma forma de amor",
      "refs": "Is 58,6-10 · 1 Jn 2,9-11",
      "p": [
        "Isaías relaciona la luz con compartir el pan, acoger y liberar de la opresión. La primera carta de Juan vincula permanecer en la luz con amar al hermano.",
        "Podemos disfrutar mucho una reunión o una lectura espiritual; la pregunta posterior es cómo ese encuentro afecta nuestra disponibilidad para los demás.",
        "El amor puede tomar una forma sencilla y exigente: dedicar tiempo, atender una necesidad que habíamos ignorado, reparar un daño o acompañar a alguien sin pretender resolverle toda la vida. Ayudar requiere escuchar qué necesita la otra persona."
      ],
      "a": "Escoge una ayuda posible para esta semana, proporcionada y respetuosa de lo que la otra persona necesita.",
      "pregunta": "¿Qué necesidad cercana has visto, pero todavía no has atendido?",
      "transicion": "Para sostener esa disponibilidad también necesitamos cuidar nuestra relación con Jesús.",
      "ecos": [
        {
          "tipo": "Magisterio",
          "t": "Benedicto XVI · Ángelus del 6 de febrero de 2011",
          "d": "Relaciona Isaías 58 con Mateo 5: unidos a Cristo, los discípulos pueden comunicar el amor de Dios en medio de la indiferencia y del egoísmo."
        }
      ]
    },
    {
      "id": "P6",
      "t": "Cuidar el aceite",
      "refs": "Mt 25,1-13",
      "p": [
        "Las diez jóvenes esperan al esposo. Todas se adormecen; la diferencia es que cinco han llevado aceite de reserva. El centro de la parábola es la preparación para el encuentro.",
        "Desde ahí podemos relacionarla con la amistad que venimos trabajando: hay disposiciones que se cultivan con tiempo y no pueden improvisarse en el último momento.",
        "Francisco propone cuidar la vida interior mediante el silencio, la escucha de la Palabra y el tiempo dedicado al Señor. Seguimos esa aplicación pastoral; no afirmamos que el aceite tenga un único significado simbólico obligatorio.",
        "Cuidar esta relación puede incluir oración, sacramentos, comunidad y servicio. Cada uno puede reconocer qué espacio necesita recuperar, sin medir la cercanía con Dios por la intensidad de sus emociones."
      ],
      "a": "Elige una práctica pequeña y sostenible y un momento concreto para realizarla.",
      "pregunta": "¿Qué espacio de tu relación con Jesús quisieras cuidar con mayor constancia?",
      "transicion": "Esa amistad nos dispone a seguirlo también cuando amar se vuelve difícil.",
      "ecos": [
        {
          "tipo": "Aplicación pastoral",
          "t": "Francisco · Ángelus del 12 de noviembre de 2023",
          "d": "El comentario de Francisco invita a cuidar con constancia la vida interior, dando tiempo al silencio, a la Palabra y al Señor. La preparación para encontrarse con Jesús sigue siendo el centro."
        }
      ]
    },
    {
      "id": "P7",
      "t": "Seguir la luz hasta la entrega",
      "refs": "Jn 12,24-36 · Jn 15,13-15",
      "p": [
        "En Juan 12 aparecen, dentro de un mismo desarrollo, el grano que muere para dar fruto, el anuncio de Jesús elevado y la invitación a caminar en la luz. Esta cercanía ofrece un puente bíblico hacia la siguiente sesión sobre la Cruz.",
        "Aprender a amar como Jesús puede pedirnos tiempo, renuncias, reconciliación y fidelidad cuando desaparece la comodidad inicial.",
        "El mismo Jesús que llama amigos a sus discípulos habla de entregar la vida por ellos. En la próxima sesión contemplaremos con mayor profundidad qué nos revela su Cruz sobre ese amor.",
        "Seguir a Jesús no significa buscar el sufrimiento ni permanecer en una situación de violencia. La reflexión se dirige a la entrega amorosa y al seguimiento."
      ],
      "a": "Reconoce un paso posible de generosidad, sin imponerte una promesa pública.",
      "pregunta": "¿Qué te cuesta entregar cuando intentas amar de verdad?",
      "transicion": "Ahora vamos a conversar sobre lo que este recorrido toca en nuestra vida.",
      "ecos": [
        {
          "tipo": "Continuidad bíblica",
          "t": "De la luz a la Cruz",
          "d": "Juan 12,24-36 reúne el grano que muere, la elevación de Jesús y la invitación a creer en la luz. Luz y entrega pertenecen al mismo camino de seguimiento."
        }
      ]
    }
  ],
  "preparar": {
    "pregunta": "¿En qué parte de mi vida necesito que Jesús me ayude a ver con más claridad?",
    "practica": "Busca unos minutos de tranquilidad y lee Juan 8,12 y Mateo 5,14-16. Quédate con una palabra o imagen. Recuerda a una persona que te haya ayudado a descubrir algo de la cercanía de Dios.",
    "cierre": "Lleva una pregunta abierta al encuentro. No necesitas preparar una respuesta para compartir."
  },
  "semana": {
    "pregunta": "¿Qué empieza a cambiar en mi manera de ver y de vivir cuando dejo que Jesús sea mi amigo?",
    "practica": "Elige un gesto concreto de amor y un momento para encontrarte con Jesús. Procura que ambos sean posibles dentro de tu vida actual.",
    "cierre": "Vuelve al punto que más te acompañó. Puedes retomar estas preguntas personalmente o con alguien de confianza."
  },
  "dinamica": {
    "duracion": 60,
    "grupos": "En grupos de 3 a 5 personas. Conversen con calma; cada quien puede compartir hasta donde se sienta cómodo.",
    "agenda": [
      {
        "min": 7,
        "t": "Apertura y lectura",
        "d": "Recuperar el camino del desierto a la amistad con Jesús. Escuchar dos o tres intervenciones y leer Juan 8,12 y Mateo 5,14-16. Los tiempos son una propuesta ajustable."
      },
      {
        "min": 28,
        "t": "Exposición por puntos",
        "d": "Cuatro minutos por punto. Recibir la luz, aprender a mirar, dejarnos transformar, compartir el amor, cuidar la amistad y abrir el paso hacia la Cruz."
      },
      {
        "min": 15,
        "t": "Grupos pequeños",
        "d": "Grupos de 3 a 5 personas. Una sola ronda con cuatro preguntas; se puede pasar una pregunta y escuchar."
      },
      {
        "min": 4,
        "t": "Puesta en común",
        "d": "Una idea voluntaria por grupo. No relatar experiencias personales ajenas. Recoger dos o tres coincidencias sin comentar cada intervención."
      },
      {
        "min": 6,
        "t": "Cierre, oración y puente",
        "d": "Leer Salmo 27,1. Un minuto de silencio: Jesús, ¿qué parte de mi vida quiero poner hoy delante de ti? Rezar juntos y abrir la pregunta hacia la Cruz."
      }
    ],
    "rondas": [
      {
        "t": "La amistad que ilumina",
        "sub": "Puntos 1 a 7",
        "min": 15,
        "q": [
          "¿Qué parte del recorrido se parece más al momento que estás viviendo?",
          "¿Qué te gustaría aprender a mirar de otra manera con Jesús?",
          "¿Dónde podría convertirse esa nueva mirada en un gesto de amor esta semana?",
          "¿Qué te ayudaría a cuidar tu amistad con Él para sostener ese paso?"
        ]
      }
    ],
    "reglas": [
      "Cada quien comparte hasta donde se sienta cómodo.",
      "Se puede pasar una pregunta y simplemente escuchar.",
      "Escuchar sin juzgar ni ofrecer consejos que no se hayan pedido.",
      "Lo personal que alguien comparta se queda en el grupo."
    ]
  },
  "coordinacion": {
    "preparacion": [
      "Lee previamente Juan 8,12; Mateo 5,14-16; Isaías 58,6-10 y Mateo 25,1-13. Para comprender el cierre, revisa Juan 12,24-36.",
      "Intención: ayudar a descubrir cómo la amistad con Jesús transforma nuestra mirada y se expresa en amor concreto.",
      "Recibimos de Cristo la luz que compartimos (CCE 748). Las diez vírgenes hablan de prepararse para el encuentro; el cuidado de la vida interior es una aplicación pastoral.",
      "No interpretes las dificultades de los participantes como falta de fe. Ofrece preguntas y espacio para escuchar. Permite que alguien guarde silencio.",
      "Los 60 minutos y su reparto son una propuesta. Conserva espacio real para la conversación en pequeños grupos."
    ],
    "apertura": [
      "En el desierto reconocimos algunas de las cosas que cargamos y nuestra necesidad de Dios. Después nos encontramos con Jesús ofreciéndonos su amistad.",
      "Hoy queremos preguntarnos qué empieza a cambiar cuando lo dejamos acercarse: cómo vemos nuestra vida, cómo decidimos y cómo tratamos a quienes caminan con nosotros."
    ],
    "preguntaInicial": "¿Recuerdas una ocasión en la que alguien te ayudó a ver con más claridad una situación que no comprendías?",
    "indicacionLectura": "Escucha dos o tres intervenciones. Introduce las lecturas: hay personas cuya cercanía nos ayuda a mirar de otra manera; escuchemos cómo habla Jesús de la luz y qué nos invita a vivir. Lean Juan 8,12 y Mateo 5,14-16 en la Biblia que utilice la comunidad. Deja unos segundos de silencio.",
    "instruccionesGrupos": "Cada quien puede compartir hasta donde se sienta cómodo. También pueden pasar una pregunta y simplemente escuchar. Procuremos comprender a quien habla, sin juzgar ni ofrecer consejos que no nos haya pedido. Lo personal que alguien comparta se queda en el grupo.",
    "puestaComun": "Invita a cada grupo a compartir voluntariamente una idea del tema que les haya ayudado, sin relatar experiencias personales ajenas. Recoge dos o tres coincidencias; no hace falta comentar cada intervención.",
    "cierre": "Hoy hemos recorrido un camino: reconocer la luz que recibimos, permitir que transforme nuestra mirada y compartirla en nuestra manera de amar. Cada uno puede llevarse una pregunta y un paso pequeño para esta semana.",
    "silencio": "Lee Salmo 27,1. Deja un minuto de silencio con esta invitación: Jesús, ¿qué parte de mi vida quiero poner hoy delante de ti?"
  },
  "oracion": [
    "Jesús, amigo nuestro,",
    "gracias por acercarte a nuestra vida.",
    "Enséñanos a reconocer tu presencia,",
    "a mirar con verdad y con misericordia,",
    "y a recibir la ayuda que necesitamos.",
    "Que nuestra amistad contigo",
    "se haga visible en el cuidado de los demás.",
    "Ayúdanos a darte tiempo",
    "y a seguir caminando contigo",
    "también cuando amar nos cueste.",
    "Amén."
  ],
  "oracionPublica": [
    "Jesús, amigo nuestro,",
    "ilumina nuestra mirada.",
    "Ayúdanos a reconocer tu presencia,",
    "a escuchar con atención",
    "y a cuidar a quienes tenemos cerca.",
    "Que el amor que recibimos de ti",
    "encuentre lugar en nuestras decisiones",
    "y en nuestra manera de vivir.",
    "Amén."
  ],
  "puente": "La Cruz: ¿qué descubrimos de la amistad de Jesús cuando contemplamos hasta dónde llega su amor?",
  "audios": [],
  "videos": [],
  "materiales": [
    {
      "tipo": "Biblia",
      "h": "Lee los pasajes",
      "t": "Juan 8,12 y Mateo 5,14-16",
      "d": "Lectura base: busca ambos pasajes en tu Biblia. En el enlace puedes consultar Juan 8; Mateo 5 también está enlazado en las fuentes al final de la guía.",
      "url": "https://bible.usccb.org/bible/john/8",
      "boton": "Abrir Juan 8"
    }
  ],
  "biblia": [
    [
      "Jn 8,12",
      "Jesús, luz del mundo"
    ],
    [
      "Mt 5,14-16",
      "La lámpara que ilumina la casa"
    ],
    [
      "Jn 1,4-9",
      "Recibir la luz y dar testimonio"
    ],
    [
      "Ex 13,21-22",
      "Dios guía en el desierto"
    ],
    [
      "Jn 9,35-41",
      "Reconocer a Jesús y aprender a ver"
    ],
    [
      "Mt 6,19-24",
      "El tesoro y la mirada"
    ],
    [
      "Is 58,6-10",
      "La luz y el amor concreto"
    ],
    [
      "1 Jn 2,9-11",
      "Amar al hermano"
    ],
    [
      "Mt 25,1-13",
      "Prepararse para el encuentro"
    ],
    [
      "Jn 12,24-36",
      "La luz y la entrega"
    ],
    [
      "Jn 15,13-15",
      "Amigos y entrega de la vida"
    ],
    [
      "Sal 27,1",
      "El Señor, luz y salvación"
    ]
  ],
  "notaBiblia": "La lectura base es Juan 8,12 y Mateo 5,14-16. Los demás pasajes son apoyos; no hace falta leerlos todos durante el encuentro.",
  "fuentes": [
    {
      "t": "Biblia · Juan 8",
      "d": "Juan 8,12: Jesús se presenta como luz del mundo.",
      "url": "https://bible.usccb.org/bible/john/8"
    },
    {
      "t": "Biblia · Mateo 5",
      "d": "Mateo 5,14-16: lámpara, obras y gloria del Padre.",
      "url": "https://bible.usccb.org/bible/matthew/5"
    },
    {
      "t": "Biblia · Juan 12",
      "d": "Juan 12,24-36: grano, elevación y luz; puente hacia la Cruz.",
      "url": "https://bible.usccb.org/bible/john/12"
    },
    {
      "t": "Catecismo de la Iglesia Católica · 748",
      "d": "La Iglesia recibe de Cristo la luz que comunica.",
      "url": "https://www.vatican.va/archive/catechism_sp/p1s2c3a9_sp.html"
    },
    {
      "t": "Francisco · Lumen fidei, 4",
      "d": "29 de junio de 2013. El encuentro con Dios abre una mirada transformada.",
      "url": "https://www.vatican.va/content/francesco/es/encyclicals/documents/papa-francesco_20130629_enciclica-lumen-fidei.html"
    },
    {
      "t": "San Agustín · Tratados sobre Juan 34,8-9",
      "d": "Extracto reproducido por las Obras Misionales Pontificias, 16 de marzo de 2023. Interpretación patrística sobre la luz y el seguimiento.",
      "url": "https://www.ppoomm.va/es/documentazioni/documenti-pum/meditaciones-misioneras/cuaresma-2023/cuarto-domingo-cuaresma-2023.html"
    },
    {
      "t": "Benedicto XVI · Ángelus del 6 de febrero de 2011",
      "d": "Mateo 5, Isaías 58 y el testimonio cristiano.",
      "url": "https://www.vatican.va/content/benedict-xvi/es/angelus/2011/documents/hf_ben-xvi_ang_20110206.html"
    },
    {
      "t": "Francisco · Ángelus del 12 de noviembre de 2023",
      "d": "Preparación para el encuentro y cuidado de la vida interior: aplicación pastoral de las diez vírgenes.",
      "url": "https://www.vatican.va/content/francesco/es/angelus/2023/documents/20231112-angelus.html"
    }
  ]
},

  "la-amistad-que-se-entrega": {
  "imagen": { "base": "sesion-la-amistad-que-se-entrega", "foco": "50% 62%", "alt": "Al amanecer, la silla de papel vacía junto al camino de piedras; el rebozo quedó doblado en el escalón de la casita más humilde, junto a un pan y un jarrito, y al fondo se alza una cruz sencilla." },
  "tema": "La amistad que se entrega",
  "fuente": "Evangelio · Mateo 25,31-46 y Lucas 23,39-43",
  "categoria": "Vida interior",
  "lectura": "12 min de lectura",
  "idea": "La amistad que ilumina nos llevó hasta la Cruz. Ahí descubrimos que el amigo es también el Rey: un Rey con corazón de pastor, cuyo trono es la Cruz, que recuerda a un ladrón en su último momento y que se esconde en el más pequeño para seguir encontrándonos.",
  "preguntaCentral": "Si Jesús reina dando la vida, ¿dónde me está esperando hoy para que lo reconozca?",
  "objetivo": "Contemplar en la Cruz hasta dónde llega el amor de Jesús, reconocerlo como un Rey que sirve y descubrir que su amistad nos envía a encontrarlo en los más pequeños.",
  "lecturaBase": "Mateo 25,31-46 y Lucas 23,39-43",
  "puntos": [
    {
      "id": "P1",
      "t": "Hasta dónde llega su amor",
      "refs": "Jn 13,1 · Jn 15,13-15",
      "p": [
        "La sesión pasada terminó con una pregunta: ¿qué descubrimos de la amistad de Jesús cuando contemplamos hasta dónde llega su amor? Juan responde al comenzar la Pasión: Jesús amó a los suyos hasta el extremo.",
        "En la Última Cena, Jesús une dos palabras: amigos y entrega. No hay amor más grande que dar la vida por los amigos, y Él nos llama amigos justo antes de darla.",
        "Toda amistad verdadera tiene un momento en que cuesta. La Cruz no es el final de la amistad de Jesús, sino el lugar donde se ve completa."
      ],
      "a": "Recuerda a una persona que te quiso cuando le costaba hacerlo, y da gracias por ella.",
      "pregunta": "¿Cuándo has sentido que alguien te quiso hasta el extremo, más allá de lo cómodo?",
      "transicion": "Quien se entrega así no es solo un amigo: la liturgia de esta semana lo llama Rey.",
      "ecos": [
        {
          "tipo": "Catecismo",
          "t": "CCE 609 · Amó hasta el extremo",
          "d": "El Catecismo relee la Pasión desde Juan 13,1 y Juan 15,13: Jesús acoge libremente su entrega como expresión del amor del Padre. Nadie le quita la vida; Él la da."
        }
      ]
    },
    {
      "id": "P2",
      "t": "Un Rey con corazón de pastor",
      "refs": "Ez 34,11-17 · Sal 23 · Jn 10,11",
      "p": [
        "La primera lectura del domingo presenta a Dios que sale a buscar a sus ovejas dispersas en un día de niebla y oscuridad: busca a la perdida, cura a la herida, fortalece a la débil.",
        "El salmo lo dice desde la oveja: el Señor es mi pastor, nada me falta. Prepara la mesa, llena la copa, acompaña todos los días.",
        "Antes de hablar de juicio, la Palabra muestra cuidado. Jesús retoma esta imagen al decir que el buen pastor da la vida por sus ovejas: el Rey que viene a juzgar es el mismo que primero salió a buscarnos."
      ],
      "a": "Lee despacio el Salmo 23 y quédate en la frase que más necesites esta semana.",
      "pregunta": "¿En qué parte de tu vida necesitas que Jesús te busque, te cure o te fortalezca?",
      "transicion": "Este pastor reina de una forma que nadie esperaba.",
      "ecos": [
        {
          "tipo": "Contexto bíblico",
          "t": "El rey como pastor",
          "d": "En Israel y en los pueblos vecinos se llamaba pastores a los reyes. Ezequiel 34 empieza denunciando a los pastores que se apacentaban a sí mismos (34,1-10); por eso Dios anuncia que Él mismo cuidará de su rebaño."
        }
      ]
    },
    {
      "id": "P3",
      "t": "Un trono inesperado",
      "refs": "Jn 18,36-37 · Jn 19,19 · Flp 2,6-8",
      "p": [
        "Ante Pilato, Jesús dice que su Reino no es de este mundo y que vino a dar testimonio de la verdad. Poco después, sobre la Cruz, colocan un letrero que lo llama Rey de los judíos. Lo que pretendía ser burla dice la verdad.",
        "Pablo lo resume en Filipenses: Jesús no se aferró a su condición divina; se hizo servidor y se humilló hasta la muerte de cruz.",
        "Nuestros reyes se sientan en tronos para ser servidos. Este Rey reina sirviendo y amando. Su corona es de espinas y su trono, la Cruz."
      ],
      "a": "Identifica un lugar donde te toca servir sin que se note, y hazlo esta semana con gusto.",
      "pregunta": "¿Qué cambia en mi idea de poder, de éxito o de grandeza cuando miro a este Rey?",
      "transicion": "Desde ese trono, el Rey todavía tiene tiempo de ofrecer su amistad a alguien más.",
      "ecos": [
        {
          "tipo": "Magisterio",
          "t": "Pío XI · Quas primas (1925)",
          "d": "Con esta encíclica se instituyó la fiesta de Cristo Rey. Pío XI subraya que Cristo reina en la mente, en la voluntad y en el corazón de las personas, no a la manera de los poderes de este mundo."
        }
      ]
    },
    {
      "id": "P4",
      "t": "El Rey que recuerda a un ladrón",
      "refs": "Lc 23,39-43",
      "p": [
        "Junto a Jesús crucifican a dos malhechores. Uno se burla; el otro reconoce su culpa y le pide a Jesús que se acuerde de él cuando llegue a su Reino. Jesús le promete que ese mismo día estará con Él en el paraíso.",
        "Es la primera persona a la que el Rey crucificado le abre su Reino: alguien sin méritos que mostrar, en su último momento, que solo pide ser recordado.",
        "La amistad de Jesús no se gana; se recibe. Nunca es tarde para pedirla, y Él no la regatea."
      ],
      "a": "Dile a Jesús, con tus palabras, lo que le dijo el ladrón: acuérdate de mí.",
      "pregunta": "¿Hay algo en tu vida que sientes que llega tarde para entregárselo a Jesús?",
      "transicion": "El Rey que recuerda al último también se deja encontrar en los últimos.",
      "ecos": [
        {
          "tipo": "Liturgia",
          "t": "Cristo Rey en los tres ciclos",
          "d": "La solemnidad cambia de evangelio cada año: el ciclo A lee el juicio de las naciones (Mt 25), el ciclo B el diálogo con Pilato (Jn 18) y el ciclo C el buen ladrón (Lc 23). Juntos dibujan el mismo rostro: un Rey que sirve, da testimonio y perdona."
        }
      ]
    },
    {
      "id": "P5",
      "t": "El Rey escondido en el más pequeño",
      "refs": "Mt 25,31-40",
      "p": [
        "En el evangelio del domingo, el Rey dice a los de su derecha que tuvo hambre, sed, fue forastero, estuvo desnudo, enfermo y en la cárcel, y que ellos lo atendieron.",
        "Lo sorprendente es que no lo sabían: preguntan cuándo lo vieron. Lo trataron como amigo sin reconocerlo. Lo que hicieron con el más pequeño de sus hermanos, lo hicieron con Él.",
        "La sesión pasada hablamos de aprender a mirar con Jesús. Aquí esa mirada llega a su punto más alto: el Rey se identifica con quien nadie voltea a ver. Las obras que cuentan son pequeñas y nadie las aplaude."
      ],
      "a": "Elige una de las seis obras del evangelio y haz un gesto concreto esta semana, sin contarlo.",
      "pregunta": "¿Quién es hoy, cerca de ti, el más pequeño al que nadie voltea a ver?",
      "transicion": "El evangelio también pregunta por lo que no vimos.",
      "ecos": [
        {
          "tipo": "Santos",
          "t": "San Martín de Tours",
          "d": "Según su biógrafo, Sulpicio Severo, Martín, siendo soldado, partió su capa para cubrir a un pobre que temblaba de frío. Esa noche soñó a Cristo vestido con la mitad de la capa, diciendo que Martín lo había vestido."
        },
        {
          "tipo": "Catecismo",
          "t": "CCE 2447 · Las obras de misericordia",
          "d": "El Catecismo enumera las obras de misericordia corporales y espirituales: acciones caritativas con las que socorremos al prójimo en sus necesidades, del cuerpo y del alma."
        }
      ]
    },
    {
      "id": "P6",
      "t": "¿Cuándo te vimos?",
      "refs": "Mt 25,41-46",
      "p": [
        "Los de la izquierda hacen la misma pregunta que los justos: ¿cuándo te vimos? Tampoco sabían. La diferencia no está en lo que sabían de Jesús, sino en si se detuvieron ante el que sufría.",
        "El evangelio es serio: nuestras omisiones importan. Pero no se lee para tener miedo, sino para despertar. Lo más común no es hacer daño a propósito; es pasar de largo porque vamos ocupados o porque no miramos.",
        "La pregunta del Rey no busca culpables; nos abre los ojos mientras todavía hay tiempo de detenernos."
      ],
      "a": "Pídele a Jesús que te muestre a alguien junto a quien has pasado de largo.",
      "pregunta": "¿Qué suele impedirme detenerme: la prisa, la comodidad, el miedo, no saber qué hacer…?",
      "transicion": "Detenernos es posible porque el Rey ya venció lo que más nos detiene.",
      "ecos": [
        {
          "tipo": "Aplicación pastoral",
          "t": "Un juicio que es amor",
          "d": "El juicio de Mateo 25 se mide por el amor concreto, no por méritos religiosos. Leído desde Ezequiel 34, el Juez es el Pastor que primero buscó a cada oveja. No se presenta para amenazar a nadie, sino para tomar en serio el amor."
        }
      ]
    },
    {
      "id": "P7",
      "t": "Un Reino que vence a la muerte",
      "refs": "1 Co 15,20-28",
      "p": [
        "Pablo presenta a Cristo resucitado como el primero de muchos: así como en Adán todos mueren, en Cristo todos volverán a la vida. Su Reino avanza hasta vencer al último enemigo, la muerte.",
        "La Cruz no fue la derrota del amigo. Fue el camino por el que el Rey venció. Por eso cada gesto de amor con el más pequeño es una forma de participar en su victoria: devolver un poco de vida donde hay hambre, soledad o abandono.",
        "Con este domingo termina el año litúrgico. La próxima semana comienza el Adviento: esperamos al Rey que vendrá en gloria y que ya viene, escondido, en cada persona que nos necesita."
      ],
      "a": "Haz un pequeño balance del año: ¿dónde reconociste a Jesús y dónde se te pasó?",
      "pregunta": "¿Qué esperanza me da saber que el amor de Jesús tiene la última palabra?",
      "transicion": "Ahora vamos a conversar sobre lo que este recorrido toca en nuestra vida.",
      "ecos": [
        {
          "tipo": "Liturgia",
          "t": "El último domingo del año",
          "d": "Pío XI fijó la fiesta en el último domingo de octubre. Con la reforma litúrgica posterior al Concilio Vaticano II pasó al último domingo del tiempo ordinario, como cumbre del año: el año termina contemplando a Cristo, Rey del universo."
        }
      ]
    }
  ],
  "preparar": {
    "pregunta": "¿Qué imagen tengo de un rey, y qué tiene que ver con Jesús?",
    "practica": "Busca unos minutos de tranquilidad y lee Lucas 23,39-43 y Mateo 25,31-40. Quédate con una palabra o imagen. Piensa en una persona que pocas veces recibe atención en tu entorno.",
    "cierre": "Lleva una pregunta abierta al encuentro. No necesitas preparar una respuesta para compartir."
  },
  "semana": {
    "pregunta": "Si Jesús reina dando la vida, ¿dónde me está esperando hoy para que lo reconozca?",
    "practica": "Elige una de las obras de misericordia y una persona concreta. Haz un gesto pequeño, sin anunciarlo, y al final del día dile a Jesús: acuérdate de mí.",
    "cierre": "Vuelve al punto que más te acompañó. Puedes retomar estas preguntas personalmente o con alguien de confianza."
  },
  "dinamica": {
    "duracion": 60,
    "grupos": "En grupos de 3 a 5 personas. Conversen con calma; cada quien puede compartir hasta donde se sienta cómodo.",
    "agenda": [
      {
        "min": 7,
        "t": "Apertura y lectura",
        "d": "Recuperar el camino: el desierto, la amistad, la luz y ahora la Cruz. Escuchar dos o tres intervenciones y leer Lucas 23,39-43. Los tiempos son una propuesta ajustable."
      },
      {
        "min": 28,
        "t": "Exposición por puntos",
        "d": "Cuatro minutos por punto. Hasta dónde llega su amor, el Rey pastor, el trono de la Cruz, el buen ladrón, el Rey escondido, la pregunta por lo que no vimos y la victoria sobre la muerte. Leer Mateo 25,31-46 al llegar al punto 5."
      },
      {
        "min": 15,
        "t": "Grupos pequeños",
        "d": "Grupos de 3 a 5 personas. Una sola ronda con cuatro preguntas; se puede pasar una pregunta y escuchar."
      },
      {
        "min": 4,
        "t": "Puesta en común",
        "d": "Una idea voluntaria por grupo. No relatar experiencias personales ajenas. Recoger dos o tres coincidencias sin comentar cada intervención."
      },
      {
        "min": 6,
        "t": "Cierre, oración y puente",
        "d": "Leer el Salmo 23. Un minuto de silencio: Jesús, ¿dónde me estás esperando esta semana? Rezar juntos y abrir la pregunta hacia el Adviento."
      }
    ],
    "rondas": [
      {
        "t": "La amistad que se entrega",
        "sub": "Puntos 1 a 7",
        "min": 15,
        "q": [
          "¿Qué te dice de Jesús que su trono sea la Cruz?",
          "¿Con qué personaje te identificas hoy: la oveja que buscan, el ladrón que pide ser recordado o quien pregunta «¿cuándo te vimos?»?",
          "¿Quién es, cerca de ti, el más pequeño en quien Jesús te está esperando?",
          "¿Qué gesto pequeño podrías hacer esta semana sin que nadie lo sepa?"
        ]
      }
    ],
    "reglas": [
      "Cada quien comparte hasta donde se sienta cómodo.",
      "Se puede pasar una pregunta y simplemente escuchar.",
      "Escuchar sin juzgar ni ofrecer consejos que no se hayan pedido.",
      "Lo personal que alguien comparta se queda en el grupo."
    ]
  },
  "coordinacion": {
    "preparacion": [
      "Lee previamente Mateo 25,31-46; Lucas 23,39-43; Ezequiel 34,11-17 y Juan 15,13-15. Para el cierre, revisa 1 Corintios 15,20-28.",
      "Intención: contemplar en la Cruz hasta dónde llega la amistad de Jesús y descubrir que el Rey crucificado nos espera en los más pequeños.",
      "Es la sesión previa a la solemnidad de Cristo Rey (domingo 22 de noviembre), último domingo del año litúrgico; el 29 comienza el Adviento.",
      "Mateo 25 habla de juicio. No lo uses para generar miedo ni culpa: subraya la sorpresa de ambos grupos y que el Juez es el Pastor que primero buscó a cada oveja.",
      "Los 60 minutos y su reparto son una propuesta. Conserva espacio real para la conversación en pequeños grupos."
    ],
    "apertura": [
      "En el desierto reconocimos nuestra necesidad de Dios. Después Jesús nos ofreció su amistad y vimos cómo esa amistad ilumina nuestra mirada.",
      "La sesión pasada terminó mirando hacia la Cruz. Hoy contemplamos hasta dónde llega su amor, y descubrimos que el amigo que se entrega es también el Rey que celebramos este domingo."
    ],
    "preguntaInicial": "Cuando oyes la palabra «rey», ¿qué imagen te viene a la mente?",
    "indicacionLectura": "Escucha dos o tres intervenciones. Introduce la lectura: el Rey que celebramos este domingo no está en un palacio, sino en una cruz, junto a dos malhechores. Lean Lucas 23,39-43 en la Biblia que utilice la comunidad. Deja unos segundos de silencio.",
    "instruccionesGrupos": "Cada quien puede compartir hasta donde se sienta cómodo. También pueden pasar una pregunta y simplemente escuchar. Procuremos comprender a quien habla, sin juzgar ni ofrecer consejos que no nos haya pedido. Lo personal que alguien comparta se queda en el grupo.",
    "puestaComun": "Invita a cada grupo a compartir voluntariamente una idea del tema que les haya ayudado, sin relatar experiencias personales ajenas. Recoge dos o tres coincidencias; no hace falta comentar cada intervención.",
    "cierre": "Hoy recorrimos el camino del amigo que se entrega: el Pastor que nos busca, el Rey que reina desde la Cruz, que recuerda al último y que se esconde en el más pequeño. Cada uno puede llevarse una pregunta y un gesto pequeño para esta semana.",
    "silencio": "Lee el Salmo 23. Deja un minuto de silencio con esta invitación: Jesús, ¿dónde me estás esperando esta semana?"
  },
  "oracion": [
    "Jesús, amigo y Rey nuestro,",
    "que reinas desde la Cruz",
    "y nos amaste hasta el extremo,",
    "búscanos cuando nos dispersamos,",
    "cura lo que está herido",
    "y fortalece lo que está débil.",
    "Acuérdate de nosotros en tu Reino.",
    "Ábrenos los ojos para reconocerte",
    "en quien tiene hambre, está solo o sufre,",
    "y danos un corazón que se detenga.",
    "Amén."
  ],
  "oracionPublica": [
    "Jesús, Rey y amigo,",
    "que diste la vida por nosotros,",
    "acuérdate de nosotros en tu Reino.",
    "Enséñanos a reconocerte",
    "en las personas que más lo necesitan",
    "y a servir como tú sirves.",
    "Amén."
  ],
  "puente": "Adviento: ¿cómo esperamos al Rey que vendrá en gloria y que ya viene, escondido, en los demás?",
  "audios": [],
  "videos": [],
  "materiales": [
    {
      "tipo": "Biblia",
      "h": "Lee los pasajes",
      "t": "Mateo 25,31-46 y Lucas 23,39-43",
      "d": "Lectura base: busca ambos pasajes en tu Biblia. Son el evangelio de Cristo Rey de este año y el del buen ladrón.",
      "url": "https://bible.usccb.org/bible/matthew/25",
      "boton": "Abrir Mateo 25"
    }
  ],
  "notaBiblia": "La lectura base es Mateo 25,31-46 y Lucas 23,39-43. El salmo de la misa aparece como 22 en algunas Biblias y como 23 en otras. Los demás pasajes son apoyos; no hace falta leerlos todos durante el encuentro.",
  "fuentes": [
    { "t": "Biblia · Mateo 25", "d": "Mateo 25,31-46: el juicio de las naciones; evangelio de Cristo Rey, ciclo A.", "url": "https://bible.usccb.org/bible/matthew/25" },
    { "t": "Biblia · Lucas 23", "d": "Lucas 23,39-43: el buen ladrón pide ser recordado en el Reino.", "url": "https://bible.usccb.org/bible/luke/23" },
    { "t": "Biblia · Ezequiel 34", "d": "Ezequiel 34,11-17: Dios mismo busca y cuida a sus ovejas.", "url": "https://bible.usccb.org/bible/ezekiel/34" },
    { "t": "Biblia · 1 Corintios 15", "d": "1 Corintios 15,20-28: Cristo, primicia de la resurrección; la muerte, último enemigo.", "url": "https://bible.usccb.org/bible/1corinthians/15" },
    { "t": "Biblia · Juan 15", "d": "Juan 15,13-15: dar la vida por los amigos.", "url": "https://bible.usccb.org/bible/john/15" },
    { "t": "Catecismo de la Iglesia Católica · 609 y 2447", "d": "El amor de Jesús hasta el extremo y las obras de misericordia.", "url": "https://www.vatican.va/archive/catechism_sp/index_sp.html" },
    { "t": "Pío XI · Quas primas", "d": "11 de diciembre de 1925. Encíclica que instituye la fiesta de Cristo Rey.", "url": "https://www.vatican.va/content/pius-xi/en/encyclicals.index.2.html" }
  ],
  "biblia": [
    ["Mt 25,31-46", "El Rey escondido en el más pequeño"],
    ["Lc 23,39-43", "Acuérdate de mí en tu Reino"],
    ["Jn 15,13-15", "Dar la vida por los amigos"],
    ["Jn 13,1", "Los amó hasta el extremo"],
    ["Ez 34,11-17", "Dios mismo busca a sus ovejas"],
    ["Sal 23", "El Señor es mi pastor"],
    ["Jn 10,11", "El buen pastor da la vida"],
    ["Jn 18,36-37", "Mi Reino no es de este mundo"],
    ["Jn 19,19", "El letrero sobre la Cruz"],
    ["Flp 2,6-8", "Se humilló hasta la muerte de cruz"],
    ["1 Co 15,20-28", "El último enemigo: la muerte"]
  ]
},

  "las-bendiciones-que-no-vemos": {
  "tema": "Las bendiciones que no vemos",
  "fuente": "Biblia · Job 1,21; 42,5 y Filipenses 4,10-13",
  "categoria": "Oración",
  "lectura": "18 min de lectura",
  "idea": "Las bendiciones de Dios son el regalo de quien mira nuestra historia entera cuando nosotros apenas alcanzamos a ver una página. Por eso la bendición más honda no es solo la abundancia ni que todo salga como esperábamos, sino que Dios no aparte su rostro de nosotros: está presente en la vida y en la muerte, en la abundancia y en la escasez, en la compañía y en la soledad, en la salud y en la enfermedad; en lo sencillo de cada día tanto como en lo grandioso.",
  "preguntaCentral": "¿Puedo decirle a Dios «gracias» también por lo que todavía no entiendo?",
  "objetivo": "Despertar la mirada más allá de lo inmediato y de la mera abundancia, reconocer la gracia que nos sostiene tanto en la prueba como en lo cotidiano, y aprender a hacer la oración difícil: pedir con total confianza de hijos dejando en manos del Padre la última palabra.",
  "lecturaBase": "Filipenses 4,10-13 y Job 1,20-22; 42,5",
  "puntos": [
    {
      "id": "P1",
      "t": "Lo que todavía no alcanzamos a ver",
      "refs": "Is 55,8-9 · 2 Pe 3,8-9 · Gn 50,20",
      "p": [
        "Un niño habita solo la inmediatez de su mundo: la vacuna le duele hoy, el «no» a algo que le haría daño le parece injusto y cualquier espera se le vuelve interminable, porque todavía no alcanza a ver el cuidado de sus padres. Pero al crecer no dejamos del todo ese límite: ante el tiempo seguimos mirando nuestra vida como el reverso de un bordado, lleno de nudos e hilos cortados, sin ver aún el dibujo que se forma del otro lado.",
        "Isaías recuerda que los pensamientos y caminos de Dios son más altos que los nuestros, y la segunda lectura de este domingo de Adviento explica por qué: para el Señor un día es como mil años y mil años como un día. Si a veces parece tardar, añade san Pedro, no es por frialdad ni olvido, sino porque tiene paciencia con nosotros y no quiere que nadie se pierda.",
        "José tardó más de veinte años —entre el pozo al que lo arrojaron sus hermanos, la esclavitud y una cárcel injusta en Egipto— en comprender por qué estaba ahí. Solo al final, mirando atrás, pudo decirles sin rencor: «Ustedes pensaron hacerme mal, pero Dios lo pensó para bien, para dar vida a un pueblo numeroso». Dios lee la obra entera mientras nosotros deletreamos una página."
      ],
      "a": "Recuerda un momento de tu pasado que en su día te pareció un callejón sin salida y que con los años comprendiste de otra manera.",
      "pregunta": "¿Qué situación de mi vida estoy juzgando hoy únicamente por la página de este momento?",
      "transicion": "Si apenas alcanzamos a ver una página, no es raro que también llamemos bendición a muy poco.",
      "ecos": [
        {
          "tipo": "Liturgia",
          "t": "II domingo de Adviento · La paciencia de Dios",
          "d": "Las lecturas del domingo 6 de diciembre (Ciclo B) son Isaías 40,1-5.9-11; Salmo 85; 2 Pedro 3,8-14 y Marcos 1,1-8. Pedro responde a quienes sentían que la promesa de Dios se demoraba: lo que parece tardanza es paciencia misericordiosa (2 Pe 3,9)."
        },
        {
          "tipo": "Biblia",
          "t": "José en Egipto: veinte años sin ver el desenlace",
          "d": "Vendido a los diecisiete años (Gn 37,2) y olvidado en prisión (Gn 40,23), José no recibió explicaciones mientras sufría. Recién en el reencuentro con su familia descubrió que Dios lo había enviado por delante para preservarles la vida (Gn 45,5-8; 50,20)."
        }
      ]
    },
    {
      "id": "P2",
      "t": "La bendición no es solo abundancia",
      "refs": "Job 1,20-22 · Job 42,1-6 · Nm 6,24-26",
      "p": [
        "Casi siempre oramos pidiendo cosas buenas y necesarias: salud, sustento, trabajo, paz para los nuestros. Pedirlo está bien. La trampa aparece cuando, sin darnos cuenta, reducimos la palabra «bendición» a que nos vaya bien y leemos cualquier pérdida o contratiempo como señal de que Dios se alejó.",
        "El libro de Job rompe esa contabilidad religiosa. Al perderlo todo en un día, Job se rasga el manto, llora en tierra y pronuncia una frase sobrecogedora: «El Señor dio, el Señor quitó; ¡bendito sea el nombre del Señor!». Pero la Escritura no lo pinta de piedra: en los capítulos siguientes Job grita su angustia, pregunta «¿por qué?» y rechaza la explicación fácil de sus amigos, que insistían en que toda prosperidad es premio y todo dolor es castigo. Al final, Dios reprueba a los amigos y declara que Job habló con verdad, porque aun llorando nunca dejó de hablar con Él.",
        "Lo más hondo ocurre antes de que Job recupere un solo bien material. Todavía enfermo y sentado sobre ceniza, le dice a Dios: «Yo te conocía solo de oídas; ahora te han visto mis ojos». Como en la antigua bendición sacerdotal de Números —que no promete graneros llenos, sino que el Señor vuelva su rostro hacia nosotros y nos conceda la paz—, la bendición verdadera no es el regalo, sino la presencia de Aquel que no se va cuando las cosas se van."
      ],
      "a": "Haz una lista breve de bendiciones de este año y agrega una que, cuando llegó, no tenía forma de bendición.",
      "pregunta": "¿Sigo midiendo cuánto me quiere Dios según qué tan bien me salen las cosas?",
      "transicion": "Ese rostro de Dios tampoco espera momentos espectaculares para hacerse presente.",
      "ecos": [
        {
          "tipo": "Contexto bíblico",
          "t": "Qué significa «bendecir» en la Escritura",
          "d": "En la bendición de Aarón (Nm 6,24-26), ser bendecido es que Dios nos guarde, haga brillar su rostro sobre nosotros y nos dé su paz. El Catecismo (CCE 1078) subraya que toda bendición es ante todo don de la vida y cercanía de Dios mismo (Ef 1,3)."
        },
        {
          "tipo": "Padres de la Iglesia",
          "t": "San Juan Crisóstomo · «Gloria a Dios por todo»",
          "d": "Obispo de Constantinopla, murió camino al destierro en el año 407, cerca de Comana. Según Paladio (Diálogo sobre la vida de san Juan Crisóstomo, cap. XI), sus últimas palabras en el agotamiento final fueron la oración que repetía en días buenos y malos: «Gloria a Dios por todo»."
        }
      ]
    },
    {
      "id": "P3",
      "t": "Dios en lo sencillo y en lo grandioso",
      "refs": "Is 40,1-11 · Sal 85,9-14 · Mc 1,1-8",
      "p": [
        "No solo nos cuesta reconocer las bendiciones cuando algo duele; también dejamos de verlas cuando nada extraordinario ocurre. Despertar respirando, el pan en la mesa, una voz amiga al teléfono, el perdón silencioso de quien convive con nosotros o los tropiezos de los que fuimos librados sin enterarnos se vuelven invisibles por pura costumbre.",
        "El evangelio de este domingo abre con un título solemne —«Comienzo de la Buena Noticia de Jesús, el Mesías, Hijo de Dios»— e inmediatamente enfoca el desierto y la sencillez austera de Juan Bautista. Isaías hace el mismo movimiento: el Dios ante quien los imperios pasan como hierba seca es también un pastor que levanta en brazos a los corderos. Y el salmo dominical une cielo y suelo: la fidelidad brota de la tierra mientras la justicia de Dios mira desde lo alto.",
        "Regresamos así al desierto con el que iniciamos nuestras sesiones, pero dando un paso más: allá descubrimos a Dios cuando se caían los apoyos; hoy reconocemos que su presencia lo abraza todo, tanto el asombro de lo grandioso como la fidelidad callada de cada día."
      ],
      "a": "Antes de terminar el día, nombra una bendición tan cotidiana que normalmente ni siquiera agradeces.",
      "pregunta": "¿Qué bendición silenciosa de mis días he empezado a dar por sentada?",
      "transicion": "Ahora bien: cuando esa vida cotidiana se quiebra y llega el sufrimiento, hablar de bendición exige mucho cuidado y mucha verdad.",
      "ecos": [
        {
          "tipo": "Contexto bíblico",
          "t": "Consuelen a mi pueblo (Isaías 40)",
          "d": "Isaías 40 abre el Libro de la Consolación para los desterrados en Babilonia. A un pueblo cansado que creía haber perdido su futuro, Dios no le empieza pidiendo cuentas: le habla al corazón y le promete llevarlo en su regazo."
        },
        {
          "tipo": "Santos",
          "t": "Fray Lorenzo y santa Teresita · «Todo es gracia»",
          "d": "El hermano Lorenzo de la Resurrección (siglo XVII) escribía que poseía a Dios con igual tranquilidad entre el ruido de la cocina del convento que de rodillas ante el Santísimo. Dos siglos después, santa Teresita de Lisieux resumió esa misma mirada desde su cama de enferma: «Todo es gracia»."
        }
      ]
    },
    {
      "id": "P4",
      "t": "No es que Dios quiera el dolor",
      "refs": "Rom 8,28 · 2 Co 12,7-10 · CCE 312-313, 324",
      "p": [
        "Decir que Dios está presente en la enfermedad, la escasez o la muerte jamás significa creer que Él diseñe nuestro dolor para castigarnos ni que debamos fingir alegría cuando algo nos rompe. El mal sigue siendo mal, y el Catecismo enseña con hondura que su permisión es un misterio que solo se ilumina mirando a Jesús crucificado.",
        "Lo que san Pablo afirma es distinto y mucho más firme: «Dios dispone todas las cosas para el bien de quienes lo aman». No dice que todo lo que pasa sea bueno de suyo, sino que nada queda fuera del alcance de su amor creador; hasta de las consecuencias de un mal, Dios sabe abrir un camino de vida, como hizo con la Cruz de su propio Hijo.",
        "El mismo Pablo cuenta que suplicó tres veces al Señor que le quitara un «aguijón» que lo hería sin tregua. Dios no suprimió el aguijón, pero le respondió con otra clase de bendición: «Te basta mi gracia, porque mi fuerza se realiza en la debilidad». En la prueba, la bendición nunca es el golpe: es la mano que nos sostiene por dentro para que el golpe no nos destruya."
      ],
      "a": "Si hoy atraviesas algo pesado, no te fuerces a llamarlo bueno; pídele sencillamente a Jesús reconocer cómo te está sosteniendo en medio de ello.",
      "pregunta": "¿Cuándo experimenté que Dios no quitó de inmediato un problema, pero sí me dio fuerza para atravesarlo?",
      "transicion": "Ese mismo Pablo aprendió, ya encadenado, a vivir libre tanto cuando falta como cuando sobra.",
      "ecos": [
        {
          "tipo": "Catecismo",
          "t": "CCE 312-313 y 324 · La providencia y el misterio del mal",
          "d": "El Catecismo recuerda a José en Egipto y la Pasión de Cristo para mostrar que Dios puede sacar un bien de las consecuencias de un mal (312), cita Romanos 8,28 junto al testimonio de los santos (313) y afirma que este misterio solo se esclarece en Cristo muerto y resucitado (324)."
        },
        {
          "tipo": "Biblia",
          "t": "El aguijón de san Pablo (2 Co 12,7-10)",
          "d": "Pablo pide tres veces ser librado —como Jesús ora tres veces en Getsemaní— y recibe una respuesta que transforma su debilidad en lugar de encuentro con la fuerza de Cristo."
        }
      ]
    },
    {
      "id": "P5",
      "t": "Saber vivir con mucho y con poco",
      "refs": "Flp 4,10-14 · Prov 30,8-9 · Dt 8,11-18",
      "p": [
        "Desde la prisión, Pablo escribe a los filipenses que ha sido «iniciado en el secreto» de estar saciado y de tener hambre, de vivir en la abundancia y en la privación: «Todo lo puedo en Aquel que me fortalece». No es el orgullo estoico de quien dice no necesitar a nadie; líneas antes y después agradece con ternura la ayuda que esa comunidad le envió. A menudo, la bendición escondida en la estrechez llega a través de las manos concretas de los hermanos.",
        "Pero fijémonos en la otra mitad de la frase: Pablo dice que también tuvo que aprender a vivir en la abundancia. El Deuteronomio advertía a Israel que la tentación más silenciosa llegaría cuando tuviera casas cómodas y mesas llenas, y empezara a pensar: «Mi propio poder y la fuerza de mi mano me dieron esta riqueza». La escasez duele, pero la abundancia suele anestesiarnos.",
        "Por eso el libro de los Proverbios guarda una oración tan lúcida: «No me des pobreza ni riquezas; concédeme solo el pan necesario, no sea que, saciado, reniegue de ti diciendo \"¿quién es el Señor?\", o que, necesitado, robe». La cuestión decisiva no es cuánto tenemos hoy, sino hacia dónde inclina nuestro corazón lo que tenemos."
      ],
      "a": "Revisa con honestidad tu momento actual: ¿lo que hoy tienes —mucho o poco— te despierta gratitud y cercanía, o te encierra en ti mismo?",
      "pregunta": "¿Mi paz interior depende hoy de que mis cuentas y planes estén bajo control, o de saber con quién camino?",
      "transicion": "De esta libertad interior brota una oración que todos conocemos de memoria, pero que cuesta la vida pronunciar de verdad.",
      "ecos": [
        {
          "tipo": "Padres de la Iglesia",
          "t": "San Agustín · Carta 130, a Proba",
          "d": "Una viuda acaudalada de Roma le pregunta a Agustín cómo y qué debe pedir en la oración. Él le recuerda Proverbios 30,8 y el «danos hoy nuestro pan», enseñándole que la verdadera riqueza es desear la vida bienaventurada en Dios y dejar que el Espíritu eduque nuestros deseos (Carta 130, 4,9; 6,12; 12,22)."
        },
        {
          "tipo": "Santos",
          "t": "San Ignacio · Principio y fundamento",
          "d": "En los Ejercicios Espirituales (n. 23) invita a la libertad interior para no buscar de nuestra parte «más salud que enfermedad, riqueza que pobreza, honor que deshonor, vida larga que corta», eligiendo en todo aquello que más nos conduce al amor para el que fuimos creados."
        }
      ]
    },
    {
      "id": "P6",
      "t": "La oración difícil",
      "refs": "Lc 22,39-44 · Mc 14,35-36 · CCE 2824",
      "p": [
        "En el huerto de los Olivos, Jesús no esconde su miedo ni ahorra su súplica: cae en tierra, suda como gotas de sangre y pide que, si es posible, pase de Él esa copa. Pero san Marcos conserva la palabra con la que abre esa oración: «Abbá, Padre». Solo después de llamarlo así entrega el desenlace: «No se haga mi voluntad, sino la tuya». Nadie puede entregar su voluntad a un juez frío; solo se entrega así quien sabe que cae en manos de un Padre.",
        "Tampoco nosotros tenemos que dejar de pedir salud, trabajo o consuelo creyendo que pedir es falta de fe. La oración difícil no cancela el deseo humano: lo dice entero y sin máscaras, y luego afloja el puño para dejarle a Dios la última palabra.",
        "Y san Lucas anota en medio de la noche un detalle que casi siempre pasamos de largo: «Se le apareció un ángel del cielo que lo confortaba». El Padre no retiró el cáliz de la Pasión, pero tampoco abandonó a su Hijo solo en la agonía; le envió el aliento necesario para levantarse y seguir amando. Cuántas veces esa paz inexplicable en plena tormenta ha sido la bendición que no supimos nombrar."
      ],
      "a": "Pon nombre a lo que hoy pides con más insistencia y entrégaselo despacio al Padre añadiendo: «Tú ves más lejos que yo; hágase tu voluntad».",
      "pregunta": "¿Qué petición concreta me cuesta más soltar hoy en manos de Dios?",
      "transicion": "En el corazón del Adviento, una joven de Nazaret nos muestra el rostro luminoso de esa entrega.",
      "ecos": [
        {
          "tipo": "Santos",
          "t": "Santa Teresa y Tomás de Kempis",
          "d": "Santa Teresa rezaba en su poema «Vuestra soy»: «Dadme riqueza o pobreza, dad consuelo o desconsuelo… ¿Qué mandáis hacer de mí?». Y Kempis (Imitación de Cristo III,15) proponía empezar cada deseo diciendo: «Señor, tú sabes qué es lo mejor; haz esto o aquello según te agrade»."
        },
        {
          "tipo": "Santos",
          "t": "San Carlos de Foucauld · Oración de abandono",
          "d": "Meditando las palabras de Jesús en Getsemaní y en la Cruz, Carlos de Foucauld escribió en el desierto del Sahara: «Padre, me pongo en tus manos; haz de mí lo que quieras. Sea lo que sea, te doy gracias… con una infinita confianza, porque tú eres mi Padre»."
        }
      ]
    },
    {
      "id": "P7",
      "t": "Hágase en mí",
      "refs": "Lc 1,26-38.42.45 · Lc 2,19 · CCE 2827",
      "p": [
        "En vísperas de la Inmaculada Concepción volvemos la mirada a Nazaret. El anuncio del ángel cambia por completo la vida de María: ella se turba, pregunta con entera libertad cómo sucederá aquello y no recibe un calendario con todos los pasos resueltos —ni cómo lo entenderá José, ni el censo hacia Belén, ni el destierro en Egipto—. Recibe una sola promesa: el Espíritu vendrá sobre ella y para Dios nada es imposible.",
        "Cuando María responde «hágase en mí según tu palabra», el verbo griego del evangelio no expresa una resignación triste de quien dice «ni modo, me aguanto», sino un deseo vivo y entero: ¡qué alegría que se cumpla en mí tu palabra! Aceptar la voluntad de Dios no apaga nuestras fuerzas; nos pone en camino confiando en el amigo que en la Cruz ya nos mostró cuánto nos ama.",
        "Poco después, cuando nada externo delata todavía el milagro, Isabel la saluda uniéndolo todo: «Bendita tú entre las mujeres… y dichosa tú que has creído». María guarda y medita en su corazón lo que aún no alcanza a descifrar, hasta que en la pequeñez de un pesebre nace la bendición más grande de la historia. Así entramos también nosotros al Adviento: aprendiendo a bendecir a un Dios que ya está obrando aunque apenas veamos el comienzo."
      ],
      "a": "Antes de dormir, repasa tu día con María y di sin prisa: «Hágase en mí según tu palabra».",
      "pregunta": "¿Qué parte de mi futuro o de mi presente sigo reteniendo por miedo a lo que Dios pueda hacer con ella?",
      "transicion": "Antes de pasar a los grupos pequeños, escuchemos en silencio la oración de hoy para dejar que sus palabras abran nuestra conversación.",
      "ecos": [
        {
          "tipo": "Liturgia",
          "t": "La Inmaculada Concepción en pleno Adviento",
          "d": "La solemnidad del 8 de diciembre proclama Lucas 1,26-38. Al explicar la petición «hágase tu voluntad» del Padre Nuestro, el Catecismo une la oración de Jesús en Getsemaní con el sí de María en Nazaret (CCE 2824 y 2827)."
        },
        {
          "tipo": "Contexto bíblico",
          "t": "Un «hágase» de deseo, no de resignación",
          "d": "En Lucas 1,38 María emplea el modo optativo griego (génoitó moi), que expresa acogida deseosa y confiada, no sometimiento pasivo. Y en Lucas 1,45 y 2,19 aparece la bienaventuranza de creer antes de ver el desenlace, guardando la obra de Dios en el corazón."
        }
      ]
    }
  ],
  "preparar": {
    "pregunta": "¿Qué le pido a Dios con más frecuencia, y qué pasa en mi corazón cuando su respuesta tarda o llega distinta?",
    "practica": "Busca unos minutos de calma y lee Filipenses 4,10-13 junto con Job 1,20-22 y 42,1-6. Trae a la memoria una etapa que en su momento viviste como pérdida o demora y que hoy miras con otros ojos.",
    "cierre": "Lleva una pregunta honesta al encuentro; no hace falta tener todo resuelto para compartir."
  },
  "semana": {
    "pregunta": "¿Puedo decirle a Dios «gracias» también por lo que todavía no entiendo?",
    "practica": "Cada noche nombra tres cosas concretas del día: una bendición cotidiana que sueles dar por sentada, un momento donde necesitaste que te bastara su gracia y una petición que quieras soltar en sus manos. Termina diciendo: «Gloria a Dios por todo».",
    "cierre": "Vuelve al punto o a la línea de la oración que más te tocó. Puedes retomarlo a solas o conversarlo con alguien de confianza."
  },
  "dinamica": {
    "duracion": 60,
    "grupos": "En grupos de 3 a 5 personas. Conversen con calma; cada quien puede compartir hasta donde se sienta cómodo.",
    "agenda": [
      {
        "min": 7,
        "t": "Apertura y lectura",
        "d": "Recuperar el hilo del camino: desierto, amistad, luz, entrega en la Cruz y ahora confianza en lo que no vemos. Escuchar dos o tres intervenciones y leer Filipenses 4,10-13. Los tiempos son una propuesta ajustable."
      },
      {
        "min": 28,
        "t": "Exposición en tres movimientos",
        "d": "Cuatro minutos por punto: abrir la mirada más allá del instante y de la abundancia (puntos 1 a 3), sostenerse en la herida y en el tener (puntos 4 y 5), y pasar de la oración difícil al «hágase» de María (puntos 6 y 7). Al cerrar el punto 7, leer una primera vez en voz alta la oración del encuentro."
      },
      {
        "min": 15,
        "t": "Grupos pequeños",
        "d": "Grupos de 3 a 5 personas. Una sola ronda con cuatro preguntas, dejando resonar también la oración recién escuchada; se puede pasar una pregunta y escuchar."
      },
      {
        "min": 4,
        "t": "Puesta en común",
        "d": "Una idea o descubrimiento voluntario por grupo, sin contar confidencias ajenas. Recoger dos o tres ecos comunes sin comentar cada intervención."
      },
      {
        "min": 6,
        "t": "Oración de entrega",
        "d": "Un minuto de silencio para poner en manos del Padre aquello de lo que conversamos. Volver a rezar juntos, despacio y a una sola voz, la oración de la sesión, cerrando con «Gloria a Dios por todo»."
      }
    ],
    "rondas": [
      {
        "t": "Las bendiciones que no vemos",
        "sub": "Puntos 1 a 7",
        "min": 15,
        "q": [
          "¿Qué bendición reconoces hoy en tu historia que, cuando llegó, no parecía bendición?",
          "¿Dónde te cuesta más descubrir a Dios: cuando algo falta y duele, o cuando todo va bien y la costumbre te adormece?",
          "En lo que estás viviendo hoy, ¿dónde necesitas pedir ese «te basta mi gracia» o ese consuelo en el huerto aunque el problema aún siga ahí?",
          "De la oración que acabamos de escuchar, ¿qué línea te da más paz hoy y cuál te costaría más decir de corazón?"
        ]
      }
    ],
    "reglas": [
      "Cada quien comparte hasta donde se sienta cómodo.",
      "Se puede pasar una pregunta y simplemente escuchar.",
      "Escuchar sin juzgar ni ofrecer consejos que no se hayan pedido.",
      "Lo personal que alguien comparta se queda en el grupo."
    ]
  },
  "coordinacion": {
    "preparacion": [
      "Lee previamente Filipenses 4,10-14; Job 1,20-22 y 42,1-6; 2 Corintios 12,7-10; Lucas 22,39-44 y Lucas 1,26-38.45. Para el marco litúrgico del domingo, revisa Isaías 40,1-11 y 2 Pedro 3,8-14.",
      "Cuida el hilo narrativo en tres movimientos para que los 7 puntos suenen como un solo viaje: 1) despertar la mirada más allá del instante, de la prosperidad y de la costumbre (P1–P3); 2) descubrir cómo nos sostiene Dios en el dolor y cómo vivir libres con mucho o con poco (P4–P5); 3) responder con la oración confiada de Jesús en Getsemaní y el «hágase» activo de María (P6–P7).",
      "Es la sesión previa al II domingo de Adviento del Ciclo B (6 de diciembre) y a la solemnidad de la Inmaculada Concepción (8 de diciembre).",
      "Cuidado pastoral indispensable: puede haber en el grupo personas enfermas, en duelo, buscando trabajo o atravesando sequedad. Nunca presentes el dolor como castigo ni como algo que haya que celebrar. Recuerda que Job lloró y preguntó «¿por qué?», que Jesús pidió apartar el cáliz y que la bendición en la prueba no es la herida, sino que Dios no nos suelta en ella.",
      "Lee la oración de la sesión dos veces en momentos distintos: primero tú en voz alta justo antes de los grupos pequeños (para que alimente la cuarta pregunta) y al final todos juntos como oración de entrega."
    ],
    "apertura": [
      "En el desierto reconocimos nuestra fragilidad y necesidad de Dios. Después Jesús nos llamó amigos, dejó que su luz transformara nuestra mirada y, en la Cruz, nos mostró que su amistad llega hasta dar la vida.",
      "Hoy, ya dentro del Adviento, entramos en una pregunta muy real: si ese amigo nos ama así, ¿cómo aprender a reconocer sus bendiciones cuando nuestra historia tarda, cuando lo cotidiano nos distrae o cuando algo nos duele y no lo entendemos?"
    ],
    "preguntaInicial": "Cuando escuchas a alguien decir «Dios me bendijo mucho», ¿en qué solemos pensar casi de inmediato?",
    "indicacionLectura": "Escucha dos o tres respuestas breves. Introduce la lectura: vamos a escuchar a alguien que habla de bendición y fortaleza no desde la comodidad, sino encadenado en una prisión, agradeciendo a la comunidad que no lo dejó solo. Lean Filipenses 4,10-13 en la Biblia que use el grupo y guarda unos segundos de silencio.",
    "instruccionesGrupos": "Antes de pasar a los grupos, lee en voz alta, despacio, la oración completa de esta sesión e invita a notar qué frase les da paz y cuál les cuesta pronunciar. Luego recuerda los acuerdos: cada quien comparte hasta donde se sienta cómodo, se vale decir «paso», y escuchamos sin aconsejar ni corregir las heridas del otro.",
    "puestaComun": "Invita a cada grupo a regalar voluntariamente una sola luz o descubrimiento que les haya ayudado, cuidando siempre la confidencialidad de las historias personales. Recoge dos o tres resonancias comunes sin alargar comentarios.",
    "cierre": "Hoy recorrimos un camino hacia las bendiciones que no vemos: del reverso lleno de nudos a la paciencia de Dios; del regalo material al Rostro que permanece como descubrió Job; de la distracción cotidiana a la gracia que sostiene en la debilidad, hasta decir «Abbá» en el huerto y «hágase» con María en Nazaret.",
    "silencio": "Invita a un minuto de silencio para poner nombre a aquello que hoy cada quien quiere confiar por completo a la voluntad del Padre. Después recen juntos, sin prisa, la oración del encuentro, ahora haciéndola propia después de haber conversado."
  },
  "oracion": [
    "Señor, tú que ves más allá de lo que yo alcanzo a ver,",
    "como un padre ve lo que su hijo todavía no entiende:",
    "te pido con confianza salud, sustento y luz para mi camino,",
    "y quiero aprender a orar como tu Hijo:",
    "que no se haga mi voluntad, sino la tuya.",
    "Si está en ti que, siendo yo adinerado, honre tu Reino,",
    "te lo agradezco;",
    "si es siendo pobre en esta tierra,",
    "también te lo agradezco.",
    "Si me das salud, que la gaste sirviendo;",
    "si llega la enfermedad, no me sueltes de la mano.",
    "En la compañía y en la soledad,",
    "en la vida y en la muerte,",
    "enséñame a reconocer que estás conmigo.",
    "Dame la fe de María para decir: hágase en mí según tu palabra,",
    "y la confianza de tus santos para decir:",
    "gloria a Dios por todo.",
    "Amén."
  ],
  "puente": "Navidad: ¿qué nos revela de Dios que su bendición más grande haya llegado escondida en la pobreza de Belén?",
  "audios": [],
  "videos": [],
  "materiales": [
    {
      "tipo": "Biblia",
      "h": "Lee los pasajes",
      "t": "Filipenses 4,10-13 y Job 1,20-22; 42,1-6",
      "d": "Lectura base: Pablo es iniciado desde la cárcel en el secreto de vivir con mucho y con poco; Job pasa de bendecir entre lágrimas a ver a Dios con sus propios ojos.",
      "url": "https://bible.usccb.org/bible/philippians/4",
      "boton": "Abrir Filipenses 4"
    }
  ],
  "notaBiblia": "La lectura base para abrir el encuentro es Filipenses 4,10-13, acompañada en la guía por Job 1,20-22 y 42,1-6. El salmo del domingo aparece como 84 en algunas Biblias y como 85 en otras. Los demás pasajes sostienen el recorrido; no hace falta leerlos todos en la reunión.",
  "fuentes": [
    { "t": "Biblia · Filipenses 4", "d": "Filipenses 4,10-14: el secreto de Pablo en la abundancia y en la escasez, sostenido por Cristo y por la comunidad.", "url": "https://bible.usccb.org/bible/philippians/4" },
    { "t": "Biblia · Job 1 y Job 42", "d": "Del despojo inicial (1,20-22) al encuentro cara a cara antes de recuperar sus bienes (42,1-6).", "url": "https://bible.usccb.org/bible/job/42" },
    { "t": "Biblia · Génesis 50", "d": "Génesis 50,20 (y 45,5-8): José descubre tras veinte años cómo Dios transformó el mal en salvación.", "url": "https://bible.usccb.org/bible/genesis/50" },
    { "t": "Biblia · 2 Corintios 12", "d": "2 Corintios 12,7-10: el aguijón de Pablo y la gracia cuya fuerza se realiza en la debilidad.", "url": "https://bible.usccb.org/bible/2corinthians/12" },
    { "t": "Biblia · Lucas 22 y Lucas 1", "d": "La agonía y el ángel en Getsemaní (Lc 22,39-44) y el «hágase» confiado de María (Lc 1,26-38.45).", "url": "https://bible.usccb.org/bible/luke/22" },
    { "t": "Lecturas del II domingo de Adviento (Ciclo B)", "d": "6 de diciembre de 2026: Isaías 40,1-11; Salmo 85; 2 Pedro 3,8-14 y Marcos 1,1-8.", "url": "https://www.ewtn.com/es/catolicismo/lecturas/2026-12-06" },
    { "t": "Catecismo de la Iglesia Católica · 312-313 y 324", "d": "La providencia divina, José en Egipto, la Cruz y el misterio de la permisión del mal.", "url": "https://www.vatican.va/archive/catechism_sp/p1s2c1p1_sp.html" },
    { "t": "Catecismo de la Iglesia Católica · 2824-2827", "d": "«Hágase tu voluntad»: la oración de Jesús en Getsemaní y la respuesta de María en la Anunciación.", "url": "https://www.vatican.va/archive/catechism_sp/p4s2a3_sp.html" },
    { "t": "San Agustín · Carta 130, a Proba", "d": "Cómo educar el deseo en la oración a la luz de Proverbios 30,8 y del Padre Nuestro (en inglés, New Advent).", "url": "https://www.newadvent.org/fathers/1102130.htm" },
    { "t": "Paladio · Diálogo sobre la vida de san Juan Crisóstomo", "d": "Cap. XI: su destierro final y su oración constante: «Gloria a Dios por todo» (en inglés).", "url": "https://tertullian.org/fathers/palladius_dialogus_02_text.htm" },
    { "t": "San Ignacio de Loyola · Principio y fundamento", "d": "Ejercicios Espirituales, n. 23: libertad interior ante salud o enfermedad, riqueza o pobreza.", "url": "https://loyola.global/es/descargas/send/4-oraciones/63-principio-y-fundamento-san-ignacio-de-loyola" },
    { "t": "Santa Teresa de Jesús · «Vuestra soy, para vos nací»", "d": "Poema de entrega plena: «¿Qué mandáis hacer de mí?».", "url": "https://www.diocesisdesalamanca.com/wp-content/uploads/2023/01/santa-teresa2.pdf" },
    { "t": "San Carlos de Foucauld · Oración de abandono", "d": "«Padre, me pongo en tus manos; haz de mí lo que quieras. Sea lo que sea, te doy gracias».", "url": "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20051113_de-foucauld_sp.html" }
  ],
  "biblia": [
    ["Flp 4,10-14", "Iniciado en vivir con mucho y con poco"],
    ["Job 1,20-22", "El Señor dio, el Señor quitó"],
    ["Job 42,1-6", "Ahora te han visto mis ojos"],
    ["Nm 6,24-26", "El Señor vuelva su rostro hacia ti"],
    ["Is 55,8-9", "Mis caminos son más altos"],
    ["2 Pe 3,8-9", "La paciencia del Señor"],
    ["Gn 50,20", "Dios lo pensó para bien"],
    ["Is 40,1-11", "Consuelen a mi pueblo"],
    ["Sal 85,9-14", "La fidelidad brota de la tierra"],
    ["Mc 1,1-8", "Comienzo de la Buena Noticia en el desierto"],
    ["Rom 8,28", "Todo coopera al bien de quienes lo aman"],
    ["2 Co 12,7-10", "Te basta mi gracia en la debilidad"],
    ["Prov 30,8-9", "Ni pobreza ni riquezas"],
    ["Dt 8,11-18", "No olvidar a Dios en la abundancia"],
    ["Lc 22,39-44", "No mi voluntad, sino la tuya; el ángel en el huerto"],
    ["Lc 1,26-38.45", "Hágase en mí · Dichosa la que creyó"]
  ]
}
};
