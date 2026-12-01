<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

const leyendas = [
  {
    "id": "curva",
    "titulo": "La niña de la curva",
    "origen": "España · tradición de carretera",
    "historia": [
      "Vas por una carretera de noche cuando los faros alumbran a una chica en el arcén. Paras. Ella sube, se sienta y te pide que sigas. Durante unos kilómetros apenas habla. Al acercarte a una curva, de pronto te dice que frenes.",
      "En una de las versiones, añade que murió en esa misma curva. Te vuelves y el asiento está vacío. En otra, deja que conduzcas hasta su casa. Allí, alguien abre la puerta y te dice que la joven a la que acabas de traer lleva años muerta.",
      "En España, la misma historia se ha contado en carreteras distintas. En el Bajo Deba, por ejemplo, se asocia con la curva de la Pólvora. Cada versión tiene su propio tramo de carretera y el mismo instante en que el conductor se queda solo."
    ],
    "registros": [
      {
        "titulo": "Jerry Palus · variante de Chicago",
        "texto": "En una entrevista grabada en 1986, Palus recordó que en 1939 conoció a una mujer en un salón de baile. Aseguró que la llevó en coche y la vio desaparecer cerca del cementerio de Resurrection. Su historia pertenece a una variante estadounidense de la autoestopista fantasma.",
        "fuente": "https://www.cbsnews.com/chicago/news/chicago-hauntings-resurrection-mary-most-famous-ghost/",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Ralph, taxista · variante de Chicago",
        "texto": "Contó al columnista Bill Geist que recogió a una mujer con vestido blanco en Archer Road. Dijo que, al llegar a la altura del cementerio, desapareció del taxi. Su declaración se publicó en 1979.",
        "fuente": "https://www.cbsnews.com/chicago/news/chicago-hauntings-resurrection-mary-most-famous-ghost/",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Taxista sin identificar · Chicago, 1973",
        "texto": "Según el relato recogido por CBS, un taxista dijo que una pasajera vestida de blanco había desaparecido sin pagar.",
        "fuente": "https://www.cbsnews.com/amp/chicago/news/chicago-hauntings-resurrection-mary-most-famous-ghost/",
        "tipo": "Testimonio publicado"
      }
    ],
    "fotos": [
      "curva-1.jpg",
      "curva-2.jpg",
      "curva-3.jpg"
    ],
    "miru": {
      "pose": "asustada",
      "frase": "Si alguien dice que conoce la curva, yo bajo la ventanilla y le pregunto desde cuándo."
    },
    "fuenteHistoria": "https://funjdiaz.net/folklore/07ficha.php?ID=2313&NUM=231"
  },
  {
    "id": "llorona",
    "titulo": "La Llorona",
    "origen": "México y otras comunidades hispanohablantes · tradición oral",
    "historia": [
      "En una de las versiones mexicanas, la mujer se llama María. Tiene dos hijos y el hombre con el que los tuvo acaba abandonándola. Una noche, en un momento de desesperación, los lleva al río. Cuando el agua se los lleva, María sale tras ellos. En el relato, muere sin encontrarlos y desde entonces vuelve a la orilla, llamándolos.",
      "En Parral, Chihuahua, había quien situaba aquel llanto en el río y en los canales del pueblo. Otras familias le daban a María otra razón para llegar al agua. En unas versiones la mueve la rabia tras el abandono y en otras pesa la pobreza o el arrepentimiento. El lugar exacto depende de quién lo cuenta.",
      "En casa, la historia podía empezar como una advertencia para que los niños volvieran antes de oscurecer. Fuera, junto al agua, bastaba oír llorar a alguien para recordarla. La banshee irlandesa también se oye antes de verse, aunque su lamento cumple otra función en su propia tradición."
    ],
    "registros": [
      {
        "titulo": "Marina · río Magdalena, México",
        "texto": "En una entrevista recogida por el archivo de folclore de USC, Marina afirmó haber oído a La Llorona varias veces. Recordó una madrugada en que vio junto al río a una mujer de aspecto harapiento que lloraba. Corrió de vuelta al campamento.",
        "fuente": "https://folklore.usc.edu/marinas-la-llorona/",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Informante entrevistado en el archivo de USC · Colima",
        "texto": "El informante dijo que de niño oyó, junto a su madre, un llanto que ambos asociaron con La Llorona. La ficha del archivo recoge su experiencia como un recuerdo personal.",
        "fuente": "https://folklore.usc.edu/author/garc101usc-edu/",
        "tipo": "Testimonio publicado"
      },
      {
        "tipo": "Artículo",
        "titulo": "Los relatos junto al río en Parral",
        "texto": "Stephen Winick recoge el recuerdo de un informante que creció oyendo la historia en Chihuahua. Explica que en su entorno se hablaba de gritos y de figuras entre la niebla de los canales. El artículo documenta lo que se contaba en esa comunidad.",
        "fuente": "https://blogs.loc.gov/folklife/2021/10/growing-up-with-la-llorona/"
      }
    ],
    "fotos": [
      "llorona-1.jpg",
      "llorona-2.jpg",
      "llorona-3.jpg"
    ],
    "miru": {
      "pose": "mirando-abajo",
      "frase": "Cada pueblo le presta un río distinto. A veces eso da más miedo que saber dónde empezó."
    },
    "fuenteHistoria": "https://blogs.loc.gov/folklife/2021/10/growing-up-with-la-llorona/"
  },
  {
    "id": "chupacabras",
    "titulo": "El Chupacabras",
    "origen": "Puerto Rico · 1995",
    "historia": [
      "En Puerto Rico empiezan a aparecer animales muertos en los corrales. En 1995, las noticias sobre los ataques corren de un pueblo a otro. Los vecinos intentan averiguar qué ha pasado y los periódicos le dan un nombre al supuesto responsable: el Chupacabras.",
      "En Canóvanas, Madelyne Tolentino dice que vio algo extraño cerca de su casa. Tenía patas traseras potentes y se movía erguido. Misael Negrón habla de ojos rojos y espinas. Sus relatos dan a la gente algo concreto que imaginar la próxima vez que un corral amanece revuelto.",
      "Cuando la historia sale de Puerto Rico, aparecen descripciones de animales que corren a cuatro patas y casi no tienen pelo. Algunos resultaron ser cánidos con sarna. El nombre ya viajaba por su cuenta, y dos personas podían decir «Chupacabras» pensando en figuras muy distintas."
    ],
    "registros": [
      {
        "titulo": "Madelyne Tolentino · Canóvanas, 1995",
        "texto": "Declaró que vio una figura de dos patas desde su casa. En una entrevista describió sus ojos y sus extremidades, y señaló que su madre estaba con ella.",
        "fuente": "https://pome-mag.com/wp-content/uploads/2017/01/MadelyneTolentinoInterview.pdf",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Misael Negrón · Canóvanas, 1995",
        "texto": "Dijo al periodista Karl Ross que, desde el balcón, vio una figura de ojos rojos y espinas salir de una luz intensa en el patio. También atribuyó a esa figura un ataque contra la cabra de su familia.",
        "fuente": "https://www.washingtonpost.com/archive/politics/1995/12/26/mystery-creature-ravages-puerto-rican-livestock/b7704250-dae0-4fa3-a886-561db637b463/",
        "tipo": "Testimonio publicado"
      },
      {
        "tipo": "Reportaje",
        "titulo": "Puerto Rico en los informativos · AP Archive, 1996",
        "texto": "Este reportaje se hizo mientras circulaban los primeros avisos. Incluye entrevistas sobre los supuestos encuentros y permite ver cómo se hablaba de la criatura en Puerto Rico en aquel momento.",
        "fuente": "https://www.youtube.com/watch?v=PhDbEev8OPM"
      }
    ],
    "fotos": [
      "chupacabras-1.jpg",
      "chupacabras-2.jpg",
      "chupacabras-3.jpg"
    ],
    "miru": {
      "pose": "preguntona",
      "frase": "Encontrar al animal y encontrar las huellas de un ataque son dos cosas distintas. En los titulares se juntaron enseguida."
    },
    "fuenteHistoria": "https://pome-mag.com/wp-content/uploads/2017/01/MadelyneTolentinoInterview.pdf"
  },
  {
    "id": "wendigo",
    "titulo": "Los dos perros del bosque",
    "origen": "Tradición ojibwe · América del Norte",
    "historia": [
      "Una mujer va por el bosque con dos perros. En el relato ojibwe que recoge el Milwaukee Public Museum, los animales se adelantan. Cuando se topan con el perro del windigo, lo matan. La viajera sabe que algo ha cambiado en el camino antes de encontrarse cara a cara con lo que lo recorre.",
      "En esa tradición, el peligro tiene mucho que ver con el hambre y el invierno. El diccionario del pueblo ojibwe recoge el nombre wiindigoo para un ser caníbal asociado a esa estación. Otras comunidades tienen sus propias maneras de contarlo.",
      "En esta versión, los perros llevan la historia. Son los primeros en notar que alguien va por delante. Quien escucha sigue a la mujer por un camino donde cada paso la acerca a algo que sus perros ya conocen."
    ],
    "registros": [
      {
        "tipo": "Archivo de tradición oral",
        "titulo": "La viajera y sus dos perros",
        "texto": "El Milwaukee Public Museum recoge el relato ojibwe que inspira esta ficha. En él, los perros se adelantan a la viajera y se enfrentan al perro del windigo.",
        "fuente": "https://www.mpm.org/index.php/educators/wirp/nations/ojibwe/oral-tradition"
      },
      {
        "tipo": "Diccionario",
        "titulo": "Wiindigoo en la lengua ojibwe",
        "texto": "El Ojibwe People’s Dictionary conserva el nombre wiindigoo y lo asocia con un ser caníbal del invierno. La ficha también permite escuchar la pronunciación.",
        "fuente": "https://ojibwe.lib.umn.edu/main-entry/wiindigoo-na"
      },
      {
        "tipo": "Estudio",
        "titulo": "El windigo en los relatos de Georgian Bay",
        "texto": "Una recopilación histórica canadiense recoge narraciones atribuidas a John Manatuwaba y sitúa al windigo en el contexto del invierno y el hambre.",
        "fuente": "https://publications.gc.ca/collections/collection_2022/rncan-nrcan/NM3-2-78-1935-eng.pdf"
      }
    ],
    "fotos": [
      "wendigo-1.jpg",
      "wendigo-2.jpg",
      "wendigo-3.jpg"
    ],
    "miru": null,
    "fuenteHistoria": "https://www.mpm.org/index.php/educators/wirp/nations/ojibwe/oral-tradition"
  },
  {
    "id": "kelpie",
    "titulo": "El pescador del río",
    "origen": "Escocia · relato de Stanley Robertson",
    "historia": [
      "Un muchacho se acerca al río y ve a un hombre pescando en la otra orilla. Hablan. El pescador consigue que entre en el agua. Al principio el chico hace pie, pero a cada paso el río va cubriéndolo un poco más.",
      "Esa es la versión que contó Stanley Robertson. La señal que delata al pescador son sus pezuñas. El muchacho entiende con quién está hablando y consigue escapar. En otras versiones, el espíritu, conocido como kelpie, espera junto al agua con forma de caballo.",
      "La escena acaba al dar con tierra firme. En la historia del caballo, en cambio, quien lo monta descubre demasiado tarde que no puede bajarse. Las dos versiones arrancan con algo que parece inofensivo en la otra orilla."
    ],
    "registros": [
      {
        "tipo": "Artículo con grabación",
        "titulo": "Stanley Robertson cuenta el encuentro del pescador",
        "texto": "Historic Environment Scotland presenta al narrador de Aberdeen y enlaza su grabación. El muchacho reconoce al desconocido por las pezuñas cuando ya ha entrado en el río.",
        "fuente": "https://blog.historicenvironment.scot/2018/10/supernatural-creatures-scottish-folklore/"
      },
      {
        "tipo": "Diccionario histórico",
        "titulo": "El caballo del río en el diccionario escocés",
        "texto": "El Scottish National Dictionary reúne ejemplos del uso de kelpie. Entre ellos está la descripción del espíritu que vive en el río y toma forma de caballo.",
        "fuente": "https://www.dsl.ac.uk/entry/snd/kelpie"
      },
      {
        "tipo": "Archivo histórico",
        "titulo": "Otras versiones del caballo de agua",
        "texto": "Una recopilación de la Gaelic Society of Inverness reúne historias del caballo de agua, entre ellas la de un ser que se presenta con forma humana en la isla de Skye.",
        "fuente": "https://www.ambaile.org.uk/coo/user/assets/155/46287.pdf"
      }
    ],
    "fotos": [
      "kelpie-1.jpg",
      "kelpie-2.jpg",
      "kelpie-3.jpg"
    ],
    "miru": {
      "pose": "no",
      "frase": "Si un desconocido me dice que el agua no cubre, prefiero que cruce él primero."
    },
    "fuenteHistoria": "https://blog.historicenvironment.scot/2018/10/supernatural-creatures-scottish-folklore/"
  },
  {
    "id": "mascarilla",
    "titulo": "La mujer de la boca cortada",
    "origen": "Japón · rumor de 1979",
    "historia": [
      "En una calle vacía, una mujer con mascarilla te para y te pregunta si es guapa. Antes de que puedas irte, se quita la mascarilla. Tiene la boca cortada. Entonces te hace la misma pregunta otra vez.",
      "En Japón, el rumor sobre Kuchisake-onna se extendió en 1979. Algunas investigaciones vinculan los primeros relatos a Gifu. Entre los niños circulaban respuestas que supuestamente permitían escapar y otras que dejaban a quien contestaba en peligro.",
      "Cada grupo podía situar a la mujer en su propio camino de vuelta de la escuela. Cambiaban las calles y el desenlace. La pregunta seguía siendo la misma."
    ],
    "registros": [
      {
        "tipo": "Experiencia personal",
        "titulo": "El miedo de volver sola de la escuela",
        "texto": "El folclorista Michael Dylan Foster cuenta que una amiga japonesa recordaba haber oído la historia de niña y haber tenido miedo de regresar sola a casa. Su experiencia fue el miedo que le provocó la leyenda.",
        "fuente": "https://content.ucpress.edu/title/9780520271029/9780520271029_one.pdf"
      },
      {
        "tipo": "Artículo",
        "titulo": "Cómo se extendió el rumor en Japón",
        "texto": "El folclorista Yoshiyuki Iikura explica cómo se propagó el relato de Kuchisake-onna y cómo adquirió variantes fuera de Japón.",
        "fuente": "https://www.nippon.com/en/articles/-/15901"
      },
      {
        "tipo": "Estudio",
        "titulo": "Los relatos de Gifu y el auge de 1979",
        "texto": "Noriko T. Reider repasa las investigaciones que vinculan el rumor con Gifu y explica cómo llegó a difundirse por todo Japón en 1979.",
        "fuente": "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/71/98/76/2020719876/2020719876.pdf"
      }
    ],
    "fotos": [
      "mascarilla-1.jpg",
      "mascarilla-2.jpg",
      "mascarilla-3.jpg"
    ],
    "miru": null,
    "fuenteHistoria": "https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/71/98/76/2020719876/2020719876.pdf"
  },
  {
    "id": "compana",
    "titulo": "La Santa Compaña",
    "origen": "Galicia · tradición oral",
    "historia": [
      "Vuelves de noche por un camino conocido y ves unas luces que avanzan juntas. Al principio parecen personas con velas. Al acercarse, la fila pasa en silencio. En los relatos de la Santa Compaña, los que caminan son las ánimas de los muertos.",
      "En una versión, la figura que abre la marcha está viva y carga con la obligación de guiar a la procesión. En otra, las luces anuncian la muerte de alguien de la parroquia. La historia cambia de aldea en aldea, pero casi siempre encuentra al testigo en un camino que pensaba recorrer solo.",
      "Años después, algunos entrevistados describen luces o figuras que asociaron con la Compaña. El relato se sigue contando incluso fuera de Galicia, en lugares donde la gente pone otros nombres a esas procesiones."
    ],
    "registros": [
      {
        "titulo": "Testigos entrevistados por Cuarto Milenio · Galicia",
        "texto": "El programa reúne a personas que aseguran haber presenciado una procesión que interpretaron como la Santa Compaña. Los relatos se presentan en el propio reportaje.",
        "fuente": "https://www.cuatro.com/cuarto-milenio/santa-compana-testigos-galicia_18_3275220571.html?amp=true",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Testigos entrevistados en Villarrubia de los Ojos",
        "texto": "En otro reportaje, entrevistados de un pueblo de Castilla-La Mancha cuentan encuentros que relacionan con una comitiva de figuras. Uno describe a alguien que se acercaba con aspecto de monje.",
        "fuente": "https://www.cuatro.com/television/20241110/apariciones-santa-compana-villarubia-ojos_18_013898704.html",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Entrevistados en Lagunilla · Salamanca",
        "texto": "Vecinos dijeron a Cuarto Milenio que habían visto apariciones que asociaron con la Huestía, una tradición emparentada con la Compaña.",
        "fuente": "https://www.cuatro.com/cuarto-milenio/huestia-procesion-animas-santa-compana_18_2635530024.html",
        "tipo": "Testimonio publicado"
      }
    ],
    "fotos": [
      "compana-1.jpg",
      "compana-2.jpg",
      "compana-3.jpg"
    ],
    "miru": null,
    "fuenteHistoria": "https://emigracion.xunta.gal/files/revistas/2022/05/irmande-galega-rubi-opardao-2022.pdf"
  },
  {
    "id": "espejo",
    "titulo": "Bloody Mary",
    "origen": "Folclore infantil · mundo anglófono",
    "historia": [
      "Cierras la puerta del baño y los demás se quedan fuera. El espejo apenas recoge la luz que entra por debajo de la puerta. Dices el nombre que te han dicho que digas y esperas. El silencio hace que te acerques un poco más al cristal.",
      "Bloody Mary circuló como un reto entre amigos. Los nombres, los desenlaces y la cara que alguien asegura haber visto cambian según el grupo. Para cuando se abre la puerta, quienes estaban fuera ya quieren saber si el grito fue de miedo o si había algo en el espejo.",
      "La historia vuelve a empezar cada vez que otro grupo se atreve a entrar. A menudo, quienes se quedan fuera reconstruyen lo ocurrido antes incluso de que el participante consiga explicarlo."
    ],
    "registros": [
      {
        "titulo": "Oyente anónimo · Believing the Bizarre",
        "texto": "En un relato enviado al programa, una persona dijo que vio por un instante una cara que le pareció de mujer al acercarse a un baño, tiempo después de haber jugado a Bloody Mary. El programa publica su declaración como relato de un oyente.",
        "fuente": "https://believingthebizarre.com/the-urban-legend-of-bloody-mary/",
        "tipo": "Testimonio publicado"
      },
      {
        "tipo": "Estudio",
        "titulo": "Alan Dundes · versiones del reto del espejo",
        "texto": "El folclorista reunió versiones del juego de Bloody Mary y estudió las diferencias en lo que hacen los participantes y lo que, según cada versión, aparece en el cristal.",
        "fuente": "https://home.iscte-iul.pt/~fgvs/Dundes%20bloody.pdf"
      },
      {
        "tipo": "Estudio de campo",
        "titulo": "Julia Bishop · un reto parecido en Sheffield",
        "texto": "Bishop documenta a escolares que fueron a comprobar si había un fantasma en los aseos y volvieron diciendo que lo habían visto. Es un caso emparentado que el estudio distingue del juego de Bloody Mary.",
        "fuente": "https://discovery.ucl.ac.uk/id/eprint/10206508/1/Playing-the-Archive.pdf"
      }
    ],
    "fotos": [
      "espejo-2.jpg",
      "espejo-1.jpg",
      "espejo-3.jpg"
    ],
    "miru": null,
    "fuenteHistoria": "https://discovery.ucl.ac.uk/id/eprint/10206508/1/Playing-the-Archive.pdf"
  },
  {
    "id": "hanako",
    "titulo": "La última puerta del baño",
    "origen": "Japón · leyenda escolar",
    "historia": [
      "La escuela está casi vacía. En el baño, una puerta sigue cerrada. Quien se ha quedado en el pasillo espera oír el pestillo. En algunas versiones, alguien pregunta por Hanako y una voz responde desde dentro.",
      "Los relatos de Hanako-san circulan entre escolares en Japón. A veces la puerta está en otro piso. A veces quien la abre no consigue ver nada. Quien cuenta la historia suele señalar el baño que todos conocen.",
      "El susto se pasa de un grupo a otro. Basta que alguien se retrase un poco al volver del baño para que los que esperan empiecen a construir su propia versión."
    ],
    "registros": [
      {
        "tipo": "Experiencia personal",
        "titulo": "Yoshioka Kazushi · recuerdos de su escuela",
        "texto": "En una entrevista, el investigador recuerda que, cuando era niño, lo invitaron a unirse a un grupo que quería comprobar si Hanako estaba en el baño. También explica cómo los ruidos durante esos retos se incorporan a nuevas versiones.",
        "fuente": "https://www.nippon.com/en/articles/-/16280"
      },
      {
        "tipo": "Estudio de campo",
        "titulo": "Los misterios de la escuela contados por alumnos",
        "texto": "La publicación del Museo Nacional de Etnología de Japón reúne historias que escolares contaban sobre sus propios centros. Hanako aparece entre los nombres asociados a los misterios escolares.",
        "fuente": "https://minpaku.repo.nii.ac.jp/record/3020/files/SES40_012.pdf"
      },
      {
        "tipo": "Estudio",
        "titulo": "Hanako en el folclore contemporáneo",
        "texto": "El libro Haunting Experiences menciona el trabajo de Linda Spetter sobre Hanako y explica por qué las apariciones en baños escolares forman parte de los relatos que circulan entre niños.",
        "fuente": "https://read.upcolorado.com/read/haunting-experiences-ghosts-in-contemporary-folklore/section/44f30611-e723-4750-b20d-dc9a51ad470a"
      }
    ],
    "fotos": [
      "hanako-1.jpg",
      "hanako-2.jpg",
      "hanako-3.jpg"
    ],
    "miru": {
      "pose": "no",
      "frase": "Yo esperaría a que alguien saliera de la última puerta. Y si responde sin abrir, me voy."
    },
    "fuenteHistoria": "https://read.upcolorado.com/read/haunting-experiences-ghosts-in-contemporary-folklore/section/44f30611-e723-4750-b20d-dc9a51ad470a"
  },
  {
    "id": "point-pleasant",
    "titulo": "Los ojos de Point Pleasant",
    "origen": "Virginia Occidental · noviembre de 1966",
    "historia": [
      "La noche del 15 de noviembre de 1966, dos parejas conducen cerca de una antigua zona industrial de Point Pleasant. Los faros iluminan algo con ojos rojos. Al contar lo ocurrido después, los cuatro insisten en que parece alado y que ha seguido al coche.",
      "La prensa local publica su relato. En los días siguientes, otros conductores y vecinos dicen haber visto figuras parecidas. Uno cree primero que se trata de un helicóptero. Otros hablan de un pájaro enorme o de algo con forma humana.",
      "La figura acaba recibiendo un nombre, Mothman. Con los años se vuelve fácil reconocerla en dibujos y estatuas. Al volver a los testimonios de esos primeros días, lo llamativo es cuánto cambia el aspecto de un encuentro a otro."
    ],
    "registros": [
      {
        "titulo": "Linda y Roger Scarberry, Steve y Mary Mallette · 15 de noviembre",
        "texto": "Las dos parejas describieron una figura con ojos rojos cerca de la zona conocida como TNT Area. El encuentro fue publicado por la prensa local.",
        "fuente": "https://www.forteanarchives.org/datasheets-1966-1967/",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Paul Yoder y Benjamin Enochs · 18 de noviembre",
        "texto": "Dos bomberos voluntarios dijeron haber visto un animal enorme parecido a un ave, también con ojos rojos, en la misma zona.",
        "fuente": "https://www.forteanarchives.org/datasheets-1966-1967/",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Thomas Ury · 25 de noviembre",
        "texto": "Mientras iba a trabajar, contó que vio algo volar sobre su coche. Al principio lo confundió con un helicóptero y después lo describió como un ave de gran tamaño.",
        "fuente": "https://www.forteanarchives.org/datasheets-1966-1967/",
        "tipo": "Testimonio publicado"
      }
    ],
    "fotos": [
      "point-pleasant-2.jpg",
      "point-pleasant-1.jpg",
      "point-pleasant-3.jpg"
    ],
    "miru": {
      "pose": "sorprendida",
      "frase": "De todos los detalles, el que acabó en la estatua fueron los ojos."
    },
    "fuenteHistoria": "https://www.forteanarchives.org/datasheets-1966-1967/"
  },
  {
    "id": "bungay",
    "titulo": "La tormenta de Bungay",
    "origen": "Suffolk, Inglaterra · panfleto de 1577",
    "historia": [
      "La tormenta cae sobre Bungay mientras la congregación está dentro de la iglesia. En el relato que se imprimió en 1577, un animal oscuro cruza el lugar entre el ruido y la confusión. Quienes han acudido a refugiarse se encuentran con el peligro dentro.",
      "Abraham Fleming contó el episodio en un panfleto que recoge también lo que se decía de Blythburgh, una localidad cercana. Con el tiempo, ambos lugares quedaron asociados a Black Shuck, un perro espectral que aparece en leyendas del este de Inglaterra.",
      "En testimonios posteriores, el perro reaparece lejos de las iglesias. Un motorista dice que le siguió por una carretera. Una adolescente asegura haber visto una figura pasar junto a unos coches. Los detalles cambian con el paisaje."
    ],
    "registros": [
      {
        "titulo": "Keith Flory · Woodbridge, 1973",
        "texto": "Años después del encuentro, Flory contó que un perro negro de gran tamaño le siguió mientras conducía su moto. El investigador Matt Salusbury publicó un resumen de su relato.",
        "fuente": "https://mattsalusbury.blogspot.com/2021/12/?m=0",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Alice · Suffolk",
        "texto": "El boletín de la Aylsham Local History Society recoge el relato de una adolescente de catorce años. Afirmó ver, mientras viajaba con su familia, una figura negra grande que adelantaba a los coches.",
        "fuente": "https://aylshamhistory.org/wp-content/uploads/2023/04/Vol11.2.pdf",
        "tipo": "Testimonio publicado"
      },
      {
        "titulo": "Graham Grant · Gorleston, 1972",
        "texto": "El guardacostas declaró haber visto un perro negro en la playa. El archivo de Black Shuck remite a una noticia de abril de 1972.",
        "fuente": "https://blackshuck.org/archive",
        "tipo": "Testimonio publicado"
      }
    ],
    "fotos": [
      "bungay-1.jpg",
      "bungay-2.jpg",
      "bungay-3.jpg"
    ],
    "miru": null,
    "fuenteHistoria": "https://ota.bodleian.ox.ac.uk/repository/xmlui/handle/20.500.12024/A00943"
  },
  {
    "id": "slenderman",
    "titulo": "Slender Man",
    "origen": "Internet · creepypasta nacida en 2009",
    "historia": [
      "En junio de 2009, alguien abre un hilo en Something Awful para que los usuarios inventen imágenes paranormales. Eric Knudsen, que firma como Victor Surge, sube dos fotografías manipuladas. Si miras al fondo, entre los árboles y detrás de los niños, distingues una figura demasiado alta y sin cara.",
      "Otros usuarios empiezan a añadir sus propias fotos, expedientes y grabaciones. El juego consiste en presentar cada aportación como si alguien acabara de encontrarla. Así creció esta creepypasta, una historia de terror que se comparte y se transforma en internet.",
      "En 2014, la ficción apareció en la investigación de una agresión real en Waukesha, Wisconsin. Morgan Geyser y Anissa Weier atacaron a su compañera Payton Leutner. Payton sobrevivió. Las declaraciones del caso muestran lo que dijeron sobre el personaje y cómo vivió ella la agresión."
    ],
    "registros": [
      {
        "titulo": "Payton Leutner · entrevista de 2019",
        "texto": "Leutner habló públicamente con ABC News sobre el ataque que sobrevivió y sobre cómo lo recuerda años después. Su testimonio trata de la agresión.",
        "fuente": "https://abcnews.com/US/slender-man-stabbing-victim-speaks-publicly-time-situation/story?id=66268385",
        "tipo": "Caso de Waukesha"
      },
      {
        "titulo": "Anissa Weier · declaración recogida en el expediente",
        "texto": "Según la resolución de apelación, Weier contó a una detective que Geyser le había dicho que tenían que convertirse en servidoras de Slender Man. Es una declaración sobre lo que afirmaron creer, dentro de un caso de agresión real.",
        "fuente": "https://www.courthousenews.com/wp-content/uploads/2020/08/18ap1897-geyser-slenderman-appeals-court-decision-8.12.20.pdf",
        "tipo": "Caso de Waukesha"
      },
      {
        "titulo": "Morgan Geyser · entrevista policial",
        "texto": "Geyser dio a la policía una versión distinta de la de Weier sobre quién le había dicho que tenían que actuar. Su declaración trata de la agresión y del papel que atribuían al personaje ficticio.",
        "fuente": "https://abcnews.com/US/investigators-slender-man-case-discuss-chilling-interviews-12/story?id=66320806",
        "tipo": "Caso de Waukesha"
      }
    ],
    "fotos": [
      "slenderman-1.jpg",
      "slenderman-2.jpg",
      "slenderman-3.jpg"
    ],
    "miru": {
      "pose": "preguntona",
      "frase": "La foto estaba trucada. Lo raro es lo fácil que es seguir mirando el fondo en busca de algo."
    },
    "fuenteHistoria": "https://scholarworks.iu.edu/journals/index.php/cl/article/download/35099/38290/94528"
  }
] as const
const carpeta = import.meta.env.BASE_URL + 'LeyendasUrbanas/'
const carpetaMiru = import.meta.env.BASE_URL + 'Miru/'
const activa = ref<(typeof leyendas)[number]>(leyendas[0])
const candidatas = leyendas.filter(leyenda => leyenda.miru)
const apariciones = new Set<string>()
while (apariciones.size < 4 && candidatas.length) {
  const [elegida] = candidatas.splice(Math.floor(Math.random() * candidatas.length), 1)
  if (elegida) apariciones.add(elegida.id)
}
const mostrarMiru = computed(() => apariciones.has(activa.value.id))
const indiceFoto = ref(0)
const reproduccion = ref(false)

onMounted(() => {
  reproduccion.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

watch([activa, reproduccion], ([, reproducir], _, onCleanup) => {
  if (!reproducir) return
  const intervalo = window.setInterval(() => moverFoto(1), 5000)
  onCleanup(() => window.clearInterval(intervalo))
})

function abrir(leyenda: (typeof leyendas)[number]) {
  activa.value = leyenda
  indiceFoto.value = 0
}

function moverFoto(paso: number) {
  const total = activa.value.fotos.length
  indiceFoto.value = (indiceFoto.value + paso + total) % total
}
</script>

<template>
  <main class="cronica">
    <div class="volumen">
      <header class="cabecera">
        <RouterLink class="volver" to="/">← Volver a la madriguera</RouterLink>
        <h1>Leyendas urbanas</h1>
        <p>Doce historias que cambiaron cada vez que alguien volvió a contarlas, desde una pasajera que desaparece hasta una figura escondida en una fotografía de internet.</p>
      </header>

      <nav class="selector" aria-label="Elegir una leyenda">
        <button v-for="leyenda in leyendas" :key="leyenda.id" type="button"
          :aria-pressed="activa.id === leyenda.id" aria-controls="ficha-leyenda" @click="abrir(leyenda)">
          <span>{{ leyenda.titulo }}</span>
        </button>
      </nav>

      <article id="ficha-leyenda" class="lectura" aria-labelledby="titulo-leyenda">
        <div class="composicion">
          <header class="titulo-leyenda">
            <p class="origen">{{ activa.origen }}</p>
            <h2 id="titulo-leyenda" aria-live="polite">{{ activa.titulo }}</h2>
          </header>
          <figure class="galeria">
            <div class="foto">
              <img
                v-for="(imagen, indice) in activa.fotos"
                :key="imagen"
                :class="{
                  visible: indice === indiceFoto,
                  'enfoque-chupacabras': imagen === 'chupacabras-1.jpg',
                  'enfoque-bungay': imagen === 'bungay-1.jpg',
                }"
                :src="carpeta + imagen"
                :alt="indice === indiceFoto ? 'Imagen de ambiente para ' + activa.titulo : ''"
                :aria-hidden="indice !== indiceFoto"
                decoding="async"
              />
            </div>
            <figcaption class="mandos">
              <button type="button" @click="reproduccion = !reproduccion">
                {{ reproduccion ? 'Pausar fotos' : 'Reproducir fotos' }}
              </button>
            </figcaption>
          </figure>
          <section class="historia" aria-label="La historia">
            <h3>La historia</h3>
            <p v-for="parrafo in activa.historia" :key="parrafo">{{ parrafo }}</p>
            <a :href="activa.fuenteHistoria">Fuente del relato ↗</a>
          </section>
        </div>

        <aside v-if="mostrarMiru && activa.miru" class="miru" aria-label="Comentario de Miru">
          <img :src="carpetaMiru + 'miru-' + activa.miru.pose + '.png'" alt="" loading="lazy" />
          <p><strong>Miru</strong>{{ activa.miru.frase }}</p>
        </aside>

        <section class="archivo" aria-labelledby="archivo-titulo">
          <h2 id="archivo-titulo">{{ activa.id === 'slenderman' ? 'El caso de Waukesha' : 'Testimonios y referencias' }}</h2>
          <article v-for="registro in activa.registros" :key="registro.titulo" class="registro">
            <span class="tipo-registro">{{ registro.tipo }}</span>
            <h3>{{ registro.titulo }}</h3>
            <p>{{ registro.texto }}</p>
            <a :href="registro.fuente">Consultar la fuente ↗</a>
          </article>
        </section>
      </article>
    </div>
  </main>
</template>

<style scoped>
@reference "tailwindcss";

.cronica {
  @apply [min-height:100vh];
  @apply [padding:clamp(.9rem,_3vw,_3rem)];
  color: #f2dde4;
  background: radial-gradient(ellipse at 55% 0%, #3b1c26, transparent 34rem), #120c11;
}
.volumen { @apply [max-width:88rem]; @apply mx-auto; }
a { color: #ffbdd9; @apply [text-decoration:underline]; @apply [text-underline-offset:.2em]; }
:focus-visible { outline: 2px solid #ffd6e7; outline-offset: 3px; }
.cabecera { @apply [padding-bottom:1rem]; }
.cabecera h1 {
  @apply [margin-top:.9rem];
  color: #ffdcdf;
  font: bold clamp(2rem, 5vw, 4.1rem)/1 Georgia, serif;
  @apply [letter-spacing:-.035em];
}
.cabecera p { @apply [margin-top:.6rem]; @apply w-full; @apply [line-height:1.6]; }

.selector { @apply flex; @apply flex-wrap; @apply [gap:.4rem]; @apply [margin-block:1rem_1.4rem]; }
.selector button { border: 1px solid #976680; @apply [padding:.5rem_.7rem]; background: #281522; color: #ffe1ee; @apply cursor-pointer; }
.selector button:hover, .selector button[aria-pressed='true'] { background: #523044; border-color: #ffbcd8; }
.lectura { border: 1px solid #926079; border-radius: 1.1rem; @apply [padding:clamp(.85rem,_2.8vw,_2.5rem)]; background: #211421; }
.composicion { @apply grid; @apply items-start; @apply [gap:clamp(1rem,_2vw,_2rem)]; }
.origen { color: #f1aacb; @apply [font-size:.85rem]; }
.titulo-leyenda h2 { @apply [margin-top:.45rem]; color: #fff0e9; font: 900 clamp(2rem, 4vw, 4.8rem)/.95 'Arial Narrow', Impact, sans-serif; @apply [text-transform:uppercase];  }
.galeria { @apply min-w-0; @apply [margin:0]; }
.foto { @apply relative; @apply [aspect-ratio:4_/_5]; border-radius: .8rem; @apply overflow-hidden; background: #130c15; }
.foto img { @apply absolute; @apply [inset:0]; @apply w-full; @apply h-full; @apply object-contain; }
.mandos { @apply flex; @apply items-center; @apply justify-between; @apply [gap:.55rem]; @apply [margin-top:.55rem]; }
.mandos button { @apply [min-width:2.75rem]; @apply [min-height:2.75rem]; border: 1px solid #a06d89; border-radius: .35rem; color: #ffe4ec; background: #331c2c; @apply cursor-pointer; }
.mandos button:hover { background: #63364d; }
.historia h3, .archivo h2 { color: #ffcede; font: bold clamp(1.3rem, 2.6vw, 2rem) Georgia, serif; }
.lectura p { @apply [line-height:1.7]; }
.historia p, .registro p, .nota { @apply [margin-top:.65rem]; }
.historia a, .registro a { @apply [display:inline-block]; @apply [margin-top:.65rem]; @apply [font-size:.87rem]; }
.registro p, .nota { @apply [max-width:72ch]; }
.archivo { @apply [margin-top:1.7rem]; @apply [padding-top:1.2rem]; border-top: 1px solid #805269; }
.registro { @apply [margin-top:.8rem]; @apply [padding-block:.75rem]; border-bottom: 1px solid #6c435a; }
.registro h3 { color: #ffc2d7; @apply [font-weight:700]; }
.miru { @apply flex; @apply [justify-content:flex-end]; @apply [align-items:flex-start]; @apply [gap:.65rem]; @apply [margin-top:1rem]; }
.miru img { @apply [width:clamp(5rem,_12vw,_9rem)]; @apply [flex:0_0_auto]; }
.miru p { @apply relative; @apply [max-width:29ch]; @apply [padding:.6rem_.8rem]; border: 1px solid #ad7696; border-radius: .75rem; background: #422639; @apply [line-height:1.45]; }
.miru p::before { @apply absolute; @apply [top:.75rem]; @apply [left:-.35rem]; @apply [width:.6rem]; @apply [height:.6rem]; border-left: 1px solid #ad7696; border-bottom: 1px solid #ad7696; background: #422639; @apply [transform:rotate(45deg)]; content: ''; }
.miru strong { @apply block; color: #ffbdd7; }
@media (min-width: 1080px) {
  .composicion { @apply [grid-template-columns:minmax(0,_.8fr)_minmax(0,_1.15fr)_minmax(0,_1.36fr)]; }
}
@media (min-width: 680px) and (max-width: 1079px) {
  .composicion { @apply [grid-template-columns:minmax(0,_1fr)_minmax(0,_1.3fr)]; }
  .titulo-leyenda { @apply [grid-column:1_/_-1]; }
}

.cabecera { @apply text-center; }
.cabecera p { @apply w-full; @apply [max-width:none]; @apply mx-auto; @apply text-center; }
.selector { @apply justify-center; }
.selector button { border: 0; border-bottom: 1px solid transparent; background: transparent; }
.selector button:hover, .selector button[aria-pressed='true'] {
  background: transparent;
  color: #ffc6df;
  border-color: currentColor;
}
.lectura { border: 0; border-radius: 0; background: transparent; @apply [padding-inline:0]; }
.titulo-leyenda h2 {
  @apply [font-size:clamp(1.85rem,_3.05vw,_3.4rem)];
  @apply [line-height:1.02];
  @apply [letter-spacing:-.022em];
  @apply [overflow-wrap:normal];
  word-break: normal;
  hyphens: none;
  @apply [text-wrap:balance];
  @apply [text-transform:none];
}
.foto { border: 0; border-radius: 0; background: transparent; @apply [overflow:visible]; @apply [isolation:isolate]; }
.foto img {
  @apply object-cover;
  @apply [opacity:0];
  mask-image: radial-gradient(ellipse 67% 65% at center, #000 32%, #000e 49%, #0008 65%, transparent 84%);
  transition: opacity 800ms ease;
}
.foto img.visible { @apply [opacity:.96]; }
.mandos { @apply justify-center; @apply [margin-top:0]; }
.mandos button {
  @apply [width:auto];
  @apply [min-height:0];
  @apply [padding:.35rem_.5rem];
  border: 0;
  color: #edb7d1;
  background: transparent;
  @apply [font-size:.8rem];
  @apply [text-decoration:underline];
  @apply [text-underline-offset:.2em];
}
.mandos button:hover { color: #ffecf5; background: transparent; }
@media (min-width: 1080px) {
  .composicion { @apply [grid-template-columns:minmax(13rem,_.9fr)_minmax(0,_1.2fr)_minmax(0,_1.4fr)]; }
}
@media (max-width: 1079px) { .titulo-leyenda { @apply text-center; } }
@media (max-width: 679px) {
  .foto { @apply [width:min(100%,_25rem)]; @apply mx-auto; }
}
@media (prefers-reduced-motion: reduce) { .foto img { transition: none; } }

.selector {
  @apply justify-center;
  @apply [gap:.55rem];
}
.selector button {
  @apply [min-height:2.65rem];
  border: 1px solid #a46485;
  border-radius: .45rem;
  @apply [padding:.45rem_.75rem];
  background: #3a2032;
  color: #f2c5d9;
  font: 650 .86rem/1.25 system-ui, sans-serif;
  @apply text-center;
}
.selector button:hover {
  border-color: #f0a9c9;
  background: #583249;
  color: #ffe1ed;
}
.selector button[aria-pressed='true'] {
  border-color: #ffcee2;
  background: #efb5ce;
  color: #351523;
}
.titulo-leyenda, .historia { @apply text-center; }
.titulo-leyenda h2, .historia p { @apply mx-auto; }
.historia p { @apply [max-width:52ch]; }
@media (min-width: 1080px) {
  .composicion { @apply items-center; }
}

.foto img.enfoque-chupacabras { @apply [object-position:32%_50%]; }
.foto img.enfoque-bungay {
  @apply [object-position:left_center];
  mask-image: radial-gradient(ellipse 62% 67% at 44% 46%, #000 27%, #000e 43%, #0007 62%, transparent 87%);
}

.tipo-registro {
  @apply [display:inline-block];
  @apply [margin-bottom:.3rem];
  color: #e9a8c8;
  @apply [font-size:.78rem];
  @apply [letter-spacing:.06em];
}
</style>
