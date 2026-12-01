<script setup lang="ts">
import { nextTick, reactive } from 'vue'
import { RouterLink } from 'vue-router'
import PaginacionCatalogo from '@/components/PaginacionCatalogo.vue'
import { useCarrusel } from '@/composables/useCarrusel'

const objetos = [
  [
    {
      "id": "annabelle",
      "titulo": "Annabelle",
      "tipo": "Muñeca de trapo",
      "historia": "Todo empezó con una Raggedy Ann, una muñeca de tela con pelo rojo. Según la versión difundida por la sociedad de los Warren, dos compañeras de piso empezaron a encontrarla en posiciones y lugares distintos de donde recordaban haberla dejado. Buscaron a una médium, que atribuyó lo que ocurría a una niña llamada Annabelle.",
      "contexto": "Los Warren dieron otra interpretación al relato y se llevaron la muñeca. Con el tiempo, su vitrina se convirtió en la imagen más reconocible de la colección. La pieza exhibida es de trapo, mientras que las películas le dieron una cara y un cuerpo distintos.",
      "url": "https://warrens.net/about/",
      "fuente": "Relato publicado por NESPR",
      "ubicacion": "Colección de los Warren. Su vitrina se documentó en el antiguo museo de Monroe, Connecticut.",
      "atribucion": "Una Raggedy Ann que, según las compañeras de piso, cambiaba de sitio.",
      "fotos": [
        {
          "archivo": "anabelle.jpg",
          "pie": "Fotografía 1 · selección del catálogo",
          "credito": ""
        },
        {
          "archivo": "anabelle2.jpg",
          "pie": "Fotografía 2 · selección del catálogo",
          "credito": ""
        }
      ]
    },
    {
      "id": "sombras",
      "titulo": "La Muñeca de las Sombras",
      "tipo": "Figura compuesta",
      "historia": "Durante una visita de prensa al museo, Tony Spera presentó una figura hecha de materiales dispares, entre ellos plumas. La historia que circula con la pieza dice que su imagen puede volver en sueños, incluso después de que quien la vio se haya marchado.",
      "contexto": "La colección la exhibe como Shadow Doll. El relato de las pesadillas forma parte de cómo se presenta la pieza y las fuentes consultadas ofrecen pocos detalles sobre su origen o sobre quién habría vivido esas experiencias.",
      "url": "https://www.ctpost.com/living/article/Ed-Lorraine-Warren-Occult-Museum-Annabelle-CT-17430532.php",
      "fuente": "Visita a la colección con Tony Spera",
      "ubicacion": "Colección de los Warren. La figura se ha mostrado en exhibiciones de la colección.",
      "atribucion": "Se le atribuye aparecer en sueños después de haberla visto.",
      "fotos": [
        {
          "archivo": "muñecasombras.jpg",
          "pie": "Fotografía 1 · selección del catálogo",
          "credito": ""
        },
        {
          "archivo": "muñecasombras2.jpg",
          "pie": "Fotografía 2 · selección del catálogo",
          "credito": ""
        }
      ]
    },
    {
      "id": "espejo",
      "titulo": "El espejo de Myrtles Plantation",
      "tipo": "Vestíbulo de The Myrtles · Luisiana",
      "historia": "El relato lo vincula con Sara Woodruff y sus hijos. Según una versión de la leyenda, al cubrir los espejos tras las muertes de la familia, alguien pasó por alto el del vestíbulo. No está documentado que el espejo actual estuviera allí en esa época.",
      "contexto": "Las marcas también se han interpretado como huellas en el plateado del espejo. La tradición del cristal y la historia documentada de la casa tienen recorridos distintos.",
      "url": "https://www.iopar.org/reports/myrtles-plantation",
      "fuente": "Investigación sobre el espejo y la casa",
      "ubicacion": "The Myrtles, en St. Francisville, Luisiana. La leyenda lo sitúa en el vestíbulo de la casa principal.",
      "atribucion": "Se dice que quedaron presencias atrapadas en el cristal y que, al mirarlo, aparecen huellas o figuras en el reflejo.",
      "fotos": [
        {
          "archivo": "mirror.jpg",
          "pie": "Espejo del vestíbulo",
          "credito": ""
        },
        {
          "archivo": "mirror2.jpg",
          "pie": "Reflejo señalado en la fotografía",
          "credito": ""
        }
      ]
    },
    {
      "id": "idolo",
      "titulo": "El ídolo del bosque",
      "tipo": "Figura de madera",
      "historia": "Tony Spera sitúa el hallazgo en un bosque de Sandy Hook, Connecticut, alrededor de 1991. En su relato, una persona que recorría la zona se encontró con una figura de madera apartada entre los árboles. La escultura acabó en la colección.",
      "contexto": "El museo presenta el objeto como Satanic Idol. La historia del hallazgo se conoce por el relato del entorno de la colección. Su procedencia anterior y el uso que se le habría dado quedan poco documentados.",
      "url": "https://www.ctpost.com/living/article/Ed-Lorraine-Warren-Occult-Museum-Annabelle-CT-17430532.php",
      "fuente": "Relato de Tony Spera durante la visita",
      "ubicacion": "Colección de los Warren. El relato sitúa su hallazgo en Sandy Hook, Connecticut.",
      "atribucion": "El lugar del hallazgo y el supuesto uso ritual dieron fama a la figura. Su función original queda abierta.",
      "fotos": [
        {
          "archivo": "idolobosque.jpg",
          "pie": "Fotografía 1 · selección del catálogo",
          "credito": ""
        },
        {
          "archivo": "idolobosque2.jpg",
          "pie": "Fotografía 2 · selección del catálogo",
          "credito": ""
        }
      ]
    },
    {
      "id": "vestido",
      "titulo": "El vestido de novia de Anna Baker",
      "tipo": "Baker Mansion · Pensilvania",
      "historia": "La leyenda dice que Anna Baker quiso casarse con un trabajador de la fundición y que su padre se opuso. El vestido que se mostraba en la mansión quedó ligado a aquella boda que, según el relato, nunca se celebró. La pieza exhibida se ha atribuido a Elizabeth Dysart.",
      "contexto": "Entre las explicaciones que se han ofrecido están las vibraciones del suelo y el movimiento de aire dentro de la vitrina.",
      "url": "https://www.odpsi.com/map/baker-mansion-altoona",
      "fuente": "Ficha histórica y leyenda de Baker Mansion",
      "ubicacion": "El vestido asociado al relato se exhibió en Baker Mansion, en Altoona. Su exposición actual queda sin confirmar.",
      "atribucion": "Quienes difundieron la historia decían que la tela oscilaba o golpeaba los lados de la vitrina.",
      "fotos": [
        {
          "archivo": "dress.jpg",
          "pie": "Vestido asociado a la leyenda",
          "credito": ""
        },
        {
          "archivo": "dress2.jpg",
          "pie": "Retrato nupcial de referencia · identidad sin confirmar",
          "credito": ""
        }
      ]
    },
    {
      "id": "robert",
      "titulo": "Robert, el muñeco",
      "tipo": "Colección de Key West",
      "historia": "Robert perteneció al artista Gene Otto y pasó años en la casa familiar de Eaton Street. Su última dueña particular, Myrtle Reuter, dijo que el muñeco cambiaba de lugar dentro de la casa.",
      "contexto": "La historia de sus supuestos movimientos lo convirtió en una atracción. El museo también conserva cartas de personas que le piden perdón por haberlo fotografiado o por haberlo tratado con irreverencia.",
      "url": "https://robertthedoll.org/",
      "fuente": "Historia y colección de Robert",
      "ubicacion": "Fort East Martello Museum, Key West, Florida.",
      "atribucion": "Se le atribuyen movimientos y percances de visitantes.",
      "fotos": [
        {
          "archivo": "robert.jpg",
          "pie": "Fotografía 1 · selección del catálogo",
          "credito": ""
        },
        {
          "archivo": "robert2.jpg",
          "pie": "Fotografía 2 · selección del catálogo",
          "credito": ""
        }
      ]
    },
    {
      "id": "busby",
      "titulo": "La silla de Busby",
      "tipo": "Colección de Thirsk",
      "historia": "La silla se asocia a la posada Busby Stoop, en Yorkshire. El relato local atribuye la maldición a Thomas Busby, ejecutado en 1702 por asesinato.",
      "contexto": "Según la leyenda, sentarse en ella traía una muerte temprana. La silla terminó expuesta en el museo de Thirsk, donde el visitante puede ver el objeto que dio fama a la historia.",
      "url": "https://www.thirskmuseum.org/displays.html",
      "fuente": "Ficha de la exposición de Thirsk",
      "ubicacion": "Thirsk Museum, Yorkshire, Inglaterra.",
      "atribucion": "Se decía que quienes se sentaban en ella sufrirían una muerte prematura.",
      "fotos": [
        {
          "archivo": "busby.jpg",
          "pie": "Fotografía 1 · selección del catálogo",
          "credito": ""
        },
        {
          "archivo": "busby2.jpg",
          "pie": "Fotografía 2 · selección del catálogo",
          "credito": ""
        }
      ]
    }
  ],
  [
    {
      "id": "organo",
      "titulo": "El órgano que tocaba solo",
      "tipo": "Instrumento musical",
      "historia": "La historia del órgano empieza con un sonido fuera de lugar. Según las descripciones del antiguo museo, el instrumento podía oírse aunque no hubiera nadie sentado ante el teclado.",
      "contexto": "La prensa lo mencionó al comparar los objetos de la colección con los que aparecen en las películas. Los detalles públicos sobre cuándo sonó, quién lo oyó y cómo llegó al museo son escasos.",
      "url": "https://www.radiotimes.com/movies/inside-the-warrens-artefact-room-the-occult-museum-where-real-life-annabelle-is-locked-up/",
      "fuente": "Descripción publicada por Radio Times",
      "ubicacion": "Documentado en el antiguo museo de Monroe. Su ubicación actual queda sin confirmar en la fuente consultada.",
      "atribucion": "Se decía que sonaba con la sala vacía.",
      "fotos": [
        {
          "archivo": "warrenorgano.jpg",
          "pie": "Órgano de referencia · identificación sin confirmar",
          "credito": ""
        },
        {
          "archivo": "warrenorgano2.jpg",
          "pie": "Anuncio de Clough & Warren · imagen de contexto",
          "credito": ""
        }
      ]
    },
    {
      "id": "hope",
      "titulo": "El diamante Hope",
      "tipo": "Colección del Smithsonian",
      "historia": "La piedra azul procede de la India. Pasó por manos del comerciante Jean-Baptiste Tavernier y pasó a la corona francesa. El diamante actual se vinculó más tarde con la gema francesa robada en 1792.",
      "contexto": "La leyenda fue asociando desgracias de sus propietarios con la joya. El Smithsonian sigue su recorrido documentado y recoge cómo la idea de una maldición terminó formando parte de su fama.",
      "url": "https://naturalhistory.si.edu/explore/collections/hope-diamond-history",
      "fuente": "Historia del diamante en el Smithsonian",
      "ubicacion": "National Museum of Natural History, Smithsonian, Washington D. C.",
      "atribucion": "La leyenda vincula los infortunios de algunos dueños con la posesión de la piedra.",
      "fotos": [
        {
          "archivo": "hope.jpg",
          "pie": "Fotografía 1 · selección del catálogo",
          "credito": ""
        },
        {
          "archivo": "hope2.jpg",
          "pie": "Fotografía 2 · selección del catálogo",
          "credito": ""
        }
      ]
    },
    {
      "id": "momia",
      "titulo": "El llamado sarcófago de Amón Ra",
      "tipo": "Tapa funeraria egipcia · EA22542",
      "ubicacion": "British Museum, Londres · EA22542.",
      "historia": "El relato suele llamar a esta pieza el sarcófago de una sacerdotisa de Amón Ra. El British Museum la cataloga como una tabla funeraria de madera pintada, procedente de Tebas, hecha para una mujer sin identificar. Ingresó en 1889.",
      "atribucion": "La leyenda la culpó de accidentes y muertes. Una versión la colocó incluso en el Titanic.",
      "contexto": "La ficha del museo documenta la pieza como una tapa interior de ataúd. El supuesto viaje en el Titanic pertenece a la leyenda.",
      "url": "https://www.britishmuseum.org/collection/object/Y_EA22542",
      "fuente": "Ficha del British Museum",
      "fotos": [
        {
          "archivo": "amonra.jpg",
          "pie": "Imagen asociada al relato de la tapa funeraria",
          "credito": ""
        },
        {
          "archivo": "amonra2.jpg",
          "pie": "Interior de piezas funerarias egipcias · imagen de contexto",
          "credito": ""
        }
      ]
    },
    {
      "id": "dybbuk",
      "titulo": "La caja Dybbuk",
      "tipo": "Armario de madera · Leyenda contemporánea",
      "ubicacion": "La caja que popularizó el caso pasó a The Haunted Museum de Zak Bagans, en Las Vegas.",
      "historia": "Kevin Mannis ofreció un pequeño armario para vino en eBay con una historia sobre un dybbuk, un espíritu del folclore judío. El anuncio dio pie a nuevas versiones contadas por propietarios posteriores y a la película The Possession.",
      "atribucion": "El anuncio ligaba la caja a pesadillas, olores extraños y desgracias tras abrirla.",
      "contexto": "En 2021, Mannis dijo en una entrevista que había creado la historia de la caja.",
      "url": "https://www.inverse.com/input/features/dybbuk-box-dibbuk-kevin-mannis-zak-bagans-haunted-hoax-revealed/amp",
      "fuente": "Entrevista con Kevin Mannis",
      "fotos": [
        {
          "archivo": "dybukk.jpg",
          "pie": "Vista del interior de la caja",
          "credito": ""
        },
        {
          "archivo": "dybukk2.jpg",
          "pie": "La caja cerrada y abierta",
          "credito": ""
        }
      ]
    },
    {
      "id": "nino-lloron",
      "titulo": "Los cuadros de los niños que lloran",
      "tipo": "Lámina impresa · Italia y Reino Unido",
      "ubicacion": "Rowtons’ Museum conserva una de las copias.",
      "historia": "Giovanni Bragolin, seudónimo de Bruno Amadio, pintó una serie de retratos de niños llorando. Las reproducciones de distintos retratos se vendieron en gran número. En 1985, la prensa británica contó que una de aquellas láminas había aparecido aparentemente intacta después de un incendio en Yorkshire.",
      "atribucion": "Se decía que colgar una copia atraía incendios y que el retrato sobrevivía al fuego.",
      "contexto": "La historia se extendió a distintas copias y versiones del motivo. Las cuatro imágenes muestran retratos que circulan asociados a la leyenda, con atribuciones que pueden variar.",
      "url": "https://rowtonsmuseum.co.uk/collection/crying-boy-print/",
      "fuente": "Ficha de Rowtons’ Museum",
      "fotos": [
        {
          "archivo": "lloron1.jpg",
          "pie": "Imagen 1 del catálogo",
          "credito": ""
        },
        {
          "archivo": "lloron2.jpg",
          "pie": "Imagen 2 del catálogo",
          "credito": ""
        },
        {
          "archivo": "lloron3.jpg",
          "pie": "Imagen 3 del catálogo",
          "credito": ""
        },
        {
          "archivo": "lloron4.jpg",
          "pie": "Imagen 4 del catálogo",
          "credito": ""
        }
      ]
    },
    {
      "id": "muramasa",
      "titulo": "Las espadas malditas de Muramasa",
      "tipo": "Hojas japonesas · Escuela Muramasa",
      "ubicacion": "Existen varias piezas firmadas Muramasa. El Tokugawa Art Museum y el Shusui Museum of Art conservan ejemplos.",
      "historia": "Muramasa es el nombre asociado a una escuela de forjadores de la provincia de Ise. Con el tiempo, las crónicas y relatos vincularon algunas de sus hojas con heridas y muertes en la familia Tokugawa.",
      "atribucion": "La leyenda las llamó yōtō, espadas hechizadas que traerían desgracia al clan Tokugawa.",
      "contexto": "El Tokugawa Art Museum conserva una katana con esa firma. La leyenda se refiere a un conjunto de hojas y no a una sola espada.",
      "url": "https://www.shusui-museum.jp/en/collection/tantou-sword-signed-muramasa/",
      "fuente": "Ficha del Shusui Museum of Art",
      "fotos": [
        {
          "archivo": "muramasa.jpg",
          "pie": "Katana expuesta · imagen de referencia",
          "credito": ""
        }
      ]
    },
    {
      "id": "pascualita",
      "titulo": "La Pascualita",
      "tipo": "Maniquí de novia · Chihuahua",
      "ubicacion": "Su escaparate histórico es el de La Popular, en la ciudad de Chihuahua, México.",
      "historia": "El maniquí llegó a la tienda de vestidos de novia en 1930, según la versión local. El realismo de las manos y el parecido que algunos encontraban con la dueña dieron pie al rumor de que la figura era una persona embalsamada.",
      "atribucion": "Una versión oral cuenta que baja de su pedestal de noche y recorre la tienda. Otra dice que sigue con la mirada a quienes se detienen ante el escaparate.",
      "contexto": "Ese relato forma parte del folclore de Chihuahua. El rumor sobre su identidad sigue sin confirmación.",
      "url": "https://serviciosrh.chihuahua.gob.mx/serh/publicaciones/panteon/panteon_2.aspx",
      "fuente": "Leyenda publicada por el Gobierno de Chihuahua",
      "fotos": [
        {
          "archivo": "pascualita.jpg",
          "pie": "El escaparate de La Popular",
          "credito": ""
        },
        {
          "archivo": "pascualita2.jpg",
          "pie": "Detalle de una mano del maniquí",
          "credito": ""
        }
      ]
    }
  ]
]
const rituales = [
  {
    "titulo": "La bendición de la vitrina de Annabelle",
    "texto": "En los relatos que rodean la muñeca, la vitrina marca un límite. Spera ha contado que se realizaban bendiciones en el museo como parte de las precauciones religiosas que seguían sus responsables. Esa práctica ayuda a entender cómo veían y cuidaban la colección quienes estaban a cargo.",
    "url": "https://www.ctinsider.com/news/nhregister/article/Annabelle-among-items-housed-at-Warren-s-14548801.php",
    "fuente": "Entrevista sobre la colección",
    "objeto": "annabelle",
    "relato": [
      "Tony Spera · relato del responsable de la colección",
      "Spera contó que se practicaban bendiciones como parte del cuidado del museo. Su relato describe las precauciones de sus responsables.",
      "https://www.ctinsider.com/news/nhregister/article/Annabelle-among-items-housed-at-Warren-s-14548801.php"
    ]
  },
  {
    "titulo": "Cubrir los espejos durante el duelo",
    "texto": "La leyenda de Myrtles Plantation cuenta que, tras las muertes en la familia Woodruff, se cubrieron los espejos de la casa y quedó uno descubierto. La tradición del lugar atribuye a ese olvido las huellas y formas que algunos visitantes decían distinguir en el reflejo.",
    "url": "https://www.iopar.org/reports/myrtles-plantation",
    "fuente": "Investigación sobre el espejo de Myrtles",
    "objeto": "espejo",
    "relato": [
      "Joe Nickell · examen del espejo",
      "Cuando examinó el espejo en 2001, Nickell interpretó las marcas de los bordes como huellas en el plateado, donde se habría manipulado la pieza.",
      "https://www.iopar.org/reports/myrtles-plantation"
    ]
  },
  {
    "titulo": "Pedir permiso y disculparse con Robert",
    "texto": "En torno a Robert surgió una costumbre entre visitantes: pedir permiso antes de tomarle una foto. Algunas personas que relacionaron un percance posterior con la visita enviaron cartas al museo para disculparse. El gesto se convirtió en parte de la historia del muñeco.",
    "url": "https://robertthedoll.org/",
    "fuente": "Historia de Robert y sus cartas",
    "objeto": "robert",
    "relato": [
      "Cartas de visitantes · colección del museo",
      "La colección reúne cartas de personas que atribuyeron contratiempos a su encuentro con Robert. Las cartas recogen cómo cada visitante interpretó lo ocurrido después.",
      "https://robertthedoll.org/"
    ]
  },
  {
    "titulo": "Los espejos de invocación",
    "texto": "En distintas tradiciones se miraba una superficie pulida en busca de visiones. Un ejemplo histórico es el espejo de obsidiana asociado a John Dee. Sus diarios describen sesiones en las que otra persona miraba la superficie y le contaba lo que decía ver.",
    "url": "https://www.cambridge.org/core/journals/antiquity/article/mirror-the-magus-and-more-reflections-on-john-dees-obsidian-mirror/38D4BFEA2CB9766973791029C2EE1289",
    "fuente": "Estudio del espejo asociado a John Dee",
    "objeto": "",
    "relato": [
      "John Dee y Edward Kelley · registro histórico",
      "Los diarios de Dee recogen sesiones en las que Kelley describía lo que decía percibir y Dee anotaba sus palabras. Los investigadores estudian cómo se relacionan estos registros con los objetos conservados.",
      "https://www.cambridge.org/core/journals/antiquity/article/mirror-the-magus-and-more-reflections-on-john-dees-obsidian-mirror/38D4BFEA2CB9766973791029C2EE1289"
    ]
  },
  {
    "titulo": "Bloody Mary",
    "texto": "En este juego, el espejo convierte un cuarto familiar en el escenario de una aparición. De una versión a otra cambian el nombre, las palabras y lo que se supone que aparece. El archivo de folclore de Indiana conserva un relato concreto, recogido en el condado de Lake, que le da a Mary su propia historia.",
    "url": "https://indstate.contentdm.oclc.org/digital/collection/folklore/id/2722/",
    "fuente": "Versión del archivo de folclore de Indiana",
    "objeto": "",
    "relato": [
      "Ferguson · variante oral recogida en Indiana",
      "El archivo conserva el relato de Ferguson sobre quién era Bloody Mary y qué se suponía que aparecía en el espejo. La ficha lo documenta como una versión del juego transmitida oralmente.",
      "https://indstate.contentdm.oclc.org/digital/collection/folklore/id/2722/"
    ]
  },
  {
    "titulo": "Las sesiones de espiritismo",
    "texto": "En el siglo XIX, algunas personas acudían a sesiones para intentar comunicarse con sus muertos. Un médium interpretaba golpes, voces o movimientos como respuestas. En el caso de las hermanas Fox, los golpes se convirtieron en un espectáculo público y una de las hermanas afirmó más tarde que podía producirlos ella misma.",
    "url": "https://www.si.edu/object/talking-dead-kate-and-maggie-fox-and-rise-spiritualism-barbara-weisberg%3Asiris_sil_804292",
    "fuente": "Smithsonian Libraries and Archives",
    "objeto": "",
    "relato": [
      "Maggie Fox · declaraciones públicas",
      "Tras años de sesiones, Maggie afirmó en público que podía producir los golpes ella misma. Su declaración ofrece una versión diferente de los primeros relatos difundidos por la familia.",
      "https://www.smithsonianmag.com/history/the-fox-sisters-and-the-rap-on-spiritualism-99663697/"
    ]
  },
  {
    "titulo": "La campana en las sesiones de Margery",
    "texto": "En 1924, el comité de Scientific American asistió a sesiones de Mina Crandon, conocida como Margery. Entre los fenómenos discutidos estaba el sonido de una campana. Houdini, miembro del comité y habituado a los trucos de escenario, investigó cómo podía hacerse sonar.",
    "url": "https://loc.gov/loc/lcib/970224/houdini.html",
    "fuente": "Archivo de Houdini · Library of Congress",
    "objeto": "",
    "relato": [
      "Harry Houdini · testimonio de un participante",
      "Houdini publicó su explicación de los trucos que creía haber observado en las sesiones. Su folleto recoge la versión de un participante que discrepaba de la interpretación espiritista.",
      "https://www.huntington.org/collections/lib-mssjl-aspace-74a8612d5ea46c348b10fef1b70160a4"
    ]
  },
  {
    "titulo": "Las sesiones de duelo de Oliver Lodge",
    "texto": "Tras la muerte de su hijo Raymond en la Primera Guerra Mundial, Oliver Lodge documentó las sesiones a las que acudió su familia buscando noticias del hijo fallecido. En su libro reunió actas, recuerdos e interpretaciones personales.",
    "url": "https://openlibrary.org/books/OL6593316M/Raymond_or_Life_and_death",
    "fuente": "Raymond, or Life and Death · Oliver Lodge",
    "objeto": "",
    "relato": [
      "Oliver Lodge · relato de primera mano",
      "Lodge cuenta cómo recibió los mensajes y por qué algunas referencias familiares le resultaron convincentes. El libro permite leer cómo interpretó lo ocurrido en pleno duelo.",
      "https://openlibrary.org/books/OL6593316M/Raymond_or_Life_and_death"
    ]
  }
]
const fotosWarren = ['warren.jpg', 'warren2.jpg', 'warren3.jpg', 'warren4.jpg']
const { indice: indiceWarren, avanzar: pasarWarren } = useCarrusel(fotosWarren.length)
const baseFotos = import.meta.env.BASE_URL + "maldiciones/"
const miru = import.meta.env.BASE_URL + 'Miru/miru-mirando-abajo.png'
const titulos = ['La vitrina de los Warren', 'Otros objetos malditos de alrededor del mundo']
const libros = reactive(objetos.map((piezas, id) => ({
  id,
  titulo: titulos[id],
  piezas,
  activo: 0,
  indiceFoto: 0,
  imagenFallida: false,
  get objeto() { return this.piezas[this.activo]! }
})))
type Libro = (typeof libros)[number]

function rutaFoto(archivo: string) {
  return archivo.startsWith('https://') ? archivo : baseFotos + encodeURIComponent(archivo)
}

function elegirFoto(libro: Libro, indice: number) {
  libro.indiceFoto = indice
  libro.imagenFallida = false
}

async function abrirObjeto(id: string) {
  const libro = libros.find(item => item.piezas.some(pieza => pieza.id === id))
  if (!libro) return
  const indice = libro.piezas.findIndex(pieza => pieza.id === id)
  if (libro.activo !== indice) elegirFoto(libro, 0)
  libro.activo = indice
  await nextTick()
  document.getElementById('titulo-ficha-' + libro.id)?.focus()
}

function pasarPagina(libro: Libro, paso: number) {
  const siguiente = libro.piezas[libro.activo + paso]
  if (siguiente) void abrirObjeto(siguiente.id)
}
</script>

<template>
  <main class="maldiciones">
    <div class="sala">
      <RouterLink class="volver" to="/">← Volver a la Madriguera</RouterLink>
      <header class="cabecera">
        <h1>Maldiciones</h1>
        <p>Una muñeca detrás de un cristal. Un instrumento que alguien dice haber oído en una sala vacía. Dos libros reúnen catorce fichas sobre piezas de museo y objetos de leyenda. Abre una ficha para ver de dónde vino el objeto y qué se decía que ocurría cerca de él.</p>
      </header>


      <h2 id="warren-titulo" class="titulo-seccion titulo-catalogo">La vitrina de los Warren</h2>
      <p class="introduccion-warren">Antes de abrir la vitrina, te cuento quiénes fueron los Warren y por qué su colección importa aquí. Sus investigaciones dieron fama a objetos como Annabelle. Muchos se volvieron conocidos por las historias que ellos contaban, y esas historias ayudan a entender por qué una vitrina puede dar tanto miedo como el objeto que guarda.</p>
      <section class="prologo" aria-labelledby="warren-titulo">
        <div class="prologo-texto">
          <h3 class="titulo-prologo">Ed y Lorraine Warren y Tony Spera</h3>
          <p>Ed y Lorraine Warren se hicieron conocidos por viajar para investigar supuestas apariciones y por reunir objetos vinculados a los casos que contaban en sus charlas. Su yerno Tony Spera trabajó con ellos y continuó al frente de la organización y de la colección. Sus historias hicieron de la vitrina un referente para quienes se interesan por los objetos malditos. Por eso este libro empieza con ellos.</p>
          <p>Ed Warren (1926–2006) y Lorraine Warren (1927–2019) crecieron en Connecticut y acabaron dedicando décadas a investigar supuestos fenómenos paranormales. Ed se presentaba como demonólogo y Lorraine decía tener facultades de médium y clarividencia. En 1952 fundaron la New England Society for Psychic Research. Visitaban casas, escuchaban a las familias y divulgaban sus interpretaciones en conferencias y entrevistas.</p>
          <h4 class="titulo-casos">Los casos que les dieron fama</h4>
          <p><strong>La familia Perron.</strong> En los años setenta visitaron la casa de los Perron en Harrisville, Rhode Island. La familia hablaba de presencias y otros sucesos extraños. La interpretación que dieron los Warren al caso inspiró, décadas más tarde, <em>Expediente Warren: The Conjuring</em>.</p>
          <p><strong>Amityville.</strong> En 1974, Ronald DeFeo Jr. asesinó a seis miembros de su familia en la casa. Los Lutz se mudaron allí más tarde y afirmaron haber vivido fenómenos extraños. Los Warren visitaron la vivienda después de que los Lutz se marcharan. El crimen está documentado. Los fenómenos atribuidos a la casa proceden de testimonios que se difundieron en libros, televisión y cine.</p>
          <p><strong>Annabelle.</strong> Según el relato de su organización, dos compañeras de piso acudieron a ellos tras notar que una muñeca de trapo cambiaba de sitio. Los Warren se hicieron cargo de ella y la colocaron en una vitrina en Monroe. Con el tiempo, se convirtió en la pieza más reconocible de su colección y dio nombre a una saga de películas.</p>
          <p>Sus apariciones en medios y sus charlas hicieron conocidos estos relatos antes de que las películas los llevaran a otro público. En el libro encontrarás piezas vinculadas a su colección y objetos de otros museos e historias locales.</p>
          <div class="enlaces">
            <a href="https://warrens.net/about/" target="_blank" rel="noopener noreferrer">Biografía y casos según NESPR ↗</a>
            <a href="https://spectrumnews1.com/ap-online/2019/04/19/paranormal-investigator-lorraine-warren-dies-at-92" target="_blank" rel="noopener noreferrer">Obituario de Lorraine · Associated Press ↗</a>
          </div>
        </div>
        <div class="retratos" aria-label="Fotografías de Ed y Lorraine Warren">
          <figure><img :src="baseFotos + fotosWarren[indiceWarren]" alt="Fotografía de Ed y Lorraine Warren" /></figure>
          <PaginacionCatalogo circular etiqueta="Fotografías de los Warren" :posicion="indiceWarren + 1" :total="fotosWarren.length" @cambiar="pasarWarren" />
        </div>
      </section>

      <section v-for="libro in libros" :key="libro.id" class="coleccion"  :aria-labelledby="libro.id === 0 ? 'warren-titulo' : 'objetos-titulo-mundo'">
        <h2 v-if="libro.id !== 0" id="objetos-titulo-mundo" class="titulo-seccion titulo-catalogo">{{ libro.titulo }}</h2>
        <p v-if="libro.id === 0" class="nota-coleccion">La selección reúne piezas de los Warren y otras leyendas de objetos. La procedencia de cada pieza figura en su ficha.</p>
        <div class="vitrina">
          

          <ul class="inventario" aria-label="Objetos de la colección">
            <li v-for="(pieza, indice) in libro.piezas" :key="pieza.id">
              <button type="button" :aria-current="indice === libro.activo ? 'true' : undefined"
                :aria-controls="'ficha-objeto-' + libro.id" @click="abrirObjeto(pieza.id)">
                <span class="numero">{{ String(indice + 1).padStart(2, '0') }}</span>
                <span>{{ pieza.titulo }}</span>
              </button>
            </li>
          </ul>

          <div class="libro">
            <article :id="'ficha-objeto-' + libro.id" :key="libro.objeto.id" class="ficha">
              <figure class="lamina">
                <div class="foto-principal">
                  <img v-if="!libro.imagenFallida" :key="libro.objeto.fotos[libro.indiceFoto]?.archivo"
                    :src="rutaFoto(libro.objeto.fotos[libro.indiceFoto]?.archivo ?? '')"
                    :alt="libro.objeto.titulo + ', fotografía ' + (libro.indiceFoto + 1)" @error="libro.imagenFallida = true" />
                  <p v-else role="status">No se ha podido cargar esta fotografía.</p>
                </div>
                <figcaption>{{ libro.objeto.fotos[libro.indiceFoto]?.pie }} <a v-if="libro.objeto.fotos[libro.indiceFoto]?.credito" :href="libro.objeto.fotos[libro.indiceFoto]?.credito" target="_blank" rel="noopener noreferrer">Fuente visual ↗</a></figcaption>
                <div v-if="libro.objeto.fotos.length > 1" class="miniaturas" aria-label="Fotografías del objeto">
                  <button v-for="(foto, indice) in libro.objeto.fotos" :key="foto.archivo" type="button"
                    :aria-pressed="indice === libro.indiceFoto" :aria-label="'Ver fotografía ' + (indice + 1)"
                    @click="elegirFoto(libro, indice)">
                    <img :src="rutaFoto(foto.archivo)" alt="" />
                    <span>{{ ['I', 'II', 'III', 'IV'][indice] }}</span>
                  </button>
                </div>
              </figure>
              <div class="texto-ficha">
                <p class="material">{{ libro.objeto.tipo }}</p>
                <h3 :id="'titulo-ficha-' + libro.id" tabindex="-1">{{ libro.objeto.titulo }}</h3>
                <h4>Dónde se conserva</h4>
                <p>{{ libro.objeto.ubicacion }}</p>
                <h4>De dónde salió</h4>
                <p>{{ libro.objeto.historia }}</p>
                <h4>Qué se le atribuye</h4>
                <p>{{ libro.objeto.atribucion }} {{ libro.objeto.contexto }}</p>
                <a :href="libro.objeto.url" target="_blank" rel="noopener noreferrer">{{ libro.objeto.fuente }} ↗</a>
              </div>
            </article>
            <PaginacionCatalogo :etiqueta="libro.titulo ?? 'Páginas del catálogo'" :posicion="libro.activo + 1" :total="libro.piezas.length" @cambiar="pasarPagina(libro, $event)" />
          </div>

        </div>
      </section>

      <aside class="miru">
        <p>«La etiqueta dice de dónde salió. Yo quería saber quién se atrevió a guardarlo».</p>
        <img :src="miru" alt="Miru mirando hacia abajo" />
      </aside>

      <section class="rituales" aria-labelledby="rituales-titulo">
        <h2 id="rituales-titulo" class="titulo-seccion">Rituales</h2>
        <details v-for="ritual in rituales" :key="ritual.titulo">
          <summary>{{ ritual.titulo }}</summary>
          <p>{{ ritual.texto }}</p>
          <div v-if="ritual.relato" class="relato-ritual">
            <strong>{{ ritual.relato[0] }}</strong>
            <p>{{ ritual.relato[1] }}</p>
            <a :href="ritual.relato[2]" target="_blank" rel="noopener noreferrer">Abrir el relato o su registro ↗</a>
          </div>
          <div class="enlaces">
            <a :href="ritual.url" target="_blank" rel="noopener noreferrer">{{ ritual.fuente }} ↗</a>
            <button v-if="ritual.objeto" type="button" @click="abrirObjeto(ritual.objeto)">Volver a la ficha del objeto ↑</button>
            <RouterLink v-if="ritual.titulo === 'Bloody Mary'" to="/leyendas-urbanas">Ir a Leyendas urbanas →</RouterLink>
          </div>
        </details>
      </section>
    </div>
  </main>
</template>

<style scoped>
@reference "tailwindcss";

.maldiciones {
  @apply [min-height:100vh];
  @apply [padding:clamp(1.25rem,_5vw,_4rem)];
  background: radial-gradient(ellipse at 50% 0, #401d2c 0, #1d1018 34%, #100a0e 70%);
  color: #f3d9e3;
  font-family: Georgia, serif;
}
.sala { @apply [max-width:76rem]; @apply mx-auto; }
a, .enlaces button { color: #f2b5cd; @apply [text-decoration:underline]; @apply [text-underline-offset:.25em]; }
.volver { @apply [font-size:.95rem]; }
.cabecera { @apply text-center; @apply [margin:2rem_auto]; @apply [padding:1.6rem_0_2rem]; border-block: 4px double #956079; }
.cabecera h1 { @apply [font-size:clamp(2.6rem,_10vw,_7.5rem)]; @apply [line-height:1]; @apply [letter-spacing:-.055em]; }
.cabecera p { @apply [max-width:63ch]; @apply [margin:1rem_auto_0]; @apply [line-height:1.65]; }
.titulo-seccion { @apply [margin:0_0_.85rem]; @apply [font-size:clamp(1.55rem,_4vw,_2.4rem)]; }
.vitrina { @apply grid; @apply [grid-template-columns:minmax(0,_1fr)_minmax(0,_1.1fr)]; @apply [gap:1.35rem]; @apply items-start; }
.inventario { @apply grid; @apply [grid-template-columns:repeat(2,_minmax(0,_1fr))]; @apply [gap:.55rem]; @apply [margin:0]; @apply [padding:.65rem]; border: 4px double #94637a; @apply [list-style:none]; background: #100a0e; }
.inventario button { @apply grid; @apply [place-content:center]; @apply [gap:.5rem]; @apply w-full; @apply [min-height:7rem]; @apply h-full; @apply [padding:.75rem]; border: 1px solid #6b4055; background: linear-gradient(145deg, #39202b, #1d1118); color: inherit; @apply text-center; @apply [font-size:clamp(.95rem,_2vw,_1.25rem)]; @apply cursor-pointer; }
.inventario button:hover, .inventario button[aria-current] { border-color: #efb3cb; background: linear-gradient(145deg, #6b354c, #351e2c); }
.numero, .material { color: #e8acc5; font: .85rem ui-monospace, monospace; }
.ficha { @apply [padding:clamp(1rem,_3vw,_2rem)]; background: #23141d; border: 1px solid #956079; box-shadow: inset 0 0 0 4px #160e14; }
.ficha h3 { @apply [margin:.35rem_0_.8rem]; @apply [font-size:clamp(1.8rem,_4.5vw,_3rem)]; @apply [line-height:1.1]; }
.ficha h4 { @apply [margin:1rem_0_.3rem]; @apply [font-size:1.15rem]; color: #f2b5cd; }
.ficha p:not(.material), .rituales p { @apply [margin:.4rem_0_.8rem]; @apply [line-height:1.65]; }
.miru { @apply flex; @apply items-center; @apply [justify-content:flex-end]; @apply [gap:.6rem]; @apply [margin:1rem_0]; }
.miru img { @apply [width:clamp(5rem,_15vw,_8rem)]; }
.miru p { @apply [max-width:28ch]; @apply [padding:.7rem_.85rem]; border: 1px solid #956079; border-radius: .75rem .75rem 0 .75rem; background: #382130; }
.rituales { @apply [padding-top:1rem]; border-top: 4px double #956079; }
.rituales details { @apply [padding:.7rem_.15rem]; border-bottom: 1px solid #543347; }
.rituales summary { color: #f1c3d6; @apply [font-weight:bold]; @apply cursor-pointer; }
.enlaces { @apply flex; @apply flex-wrap; @apply [gap:.55rem_1rem]; }
.enlaces button { @apply cursor-pointer; @apply text-left; }
:focus-visible { outline: 2px solid #ffc7df; outline-offset: 3px; }
@media (max-width: 700px) { .vitrina { @apply [grid-template-columns:minmax(0,_1fr)]; } }

.vitrina { @apply [grid-template-columns:minmax(12rem,_.7fr)_minmax(0,_2.4fr)]; @apply [gap:1.15rem]; }
.inventario { @apply [grid-template-columns:minmax(0,_1fr)]; @apply [gap:.3rem]; }
.inventario button { @apply [grid-template-columns:auto_1fr]; @apply [place-content:normal]; @apply items-center; @apply [min-height:3.25rem]; @apply text-left; }
.libro { @apply min-w-0; border: 4px double #a16a80; background: #28151f; box-shadow: .35rem .4rem #180c13, .52rem .6rem #70475c; }
.ficha { @apply grid; @apply [grid-template-columns:minmax(0,_.9fr)_minmax(0,_1.1fr)]; @apply [gap:clamp(.8rem,_3vw,_2rem)]; @apply [margin:.35rem]; @apply [padding:clamp(.85rem,_3vw,_1.7rem)]; background: linear-gradient(90deg, #25141e 49%, #1b1017 50%, #351f2b 51%); animation: abrir-ficha .24s ease-out; }
.lamina { @apply grid; @apply [align-content:center]; @apply [justify-items:center]; @apply [gap:.65rem]; @apply min-w-0; @apply [margin:0]; @apply [padding:.8rem]; border: 3px double #85576b; background: radial-gradient(ellipse at 40% 14%, #5f3549, #191018 68%); @apply text-center; }
.lamina img { @apply w-full; @apply [max-height:25rem]; @apply object-contain; }
.lamina figcaption { color: #e6bed0; @apply [font-size:.83rem]; }
.relato-ritual { @apply [margin:.7rem_0]; @apply [padding:.65rem_.85rem]; border-left: 2px solid #b27892; background: #291923; }
@keyframes abrir-ficha { from { opacity: .45; transform: translateX(.3rem); } to { opacity: 1; transform: none; } }
@media (max-width: 850px) { .vitrina, .ficha { @apply [grid-template-columns:minmax(0,_1fr)]; } .inventario { @apply [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_11rem),_1fr))]; } }
@media (prefers-reduced-motion: reduce) { .ficha { animation: none; } }

.libro { border: 1px solid #a47771; @apply [padding:.5rem]; border-radius: .45rem .7rem .7rem .45rem; background: repeating-linear-gradient(0deg,#2c1720 0 2px,#311a23 2px 3px); box-shadow: inset 0 0 0 3px #160e14, .4rem .42rem #9a695c, .58rem .62rem #291821, 0 1.25rem 3rem #0008; }
.ficha { border: 1px solid #896056; background: linear-gradient(90deg, transparent 47%, #2f182869 49%, #281622b5 50%, #faf0dc44 51%, transparent 54%), radial-gradient(ellipse at center,#a87b72,#5b3544); color: #28151e; box-shadow: inset 0 0 2.3rem #3217239c; }
.texto-ficha { @apply min-w-0; @apply [padding:.85rem]; background: radial-gradient(ellipse at top,#f1d8ca,#d4ad9e); border: 3px double #885a59; }
.texto-ficha h3 { font-family: 'Palatino Linotype', Georgia, serif; }
.ficha h4, .texto-ficha .material, .texto-ficha a { color: #62263d; }
.texto-ficha :focus-visible { outline-color: #62263d; }
.lamina { background: radial-gradient(ellipse at 40% 14%, #452334, #1d1118 76%); border-color: #c49385; color: #f3d9e3; }
.foto-principal { @apply grid; @apply [place-items:center]; @apply w-full; @apply [aspect-ratio:4_/_5]; }
.foto-principal img { @apply w-full; @apply h-full; @apply [min-height:0]; @apply object-contain; }
.miniaturas { @apply flex; @apply [gap:.55rem]; }
.miniaturas button { @apply grid; @apply [justify-items:center]; @apply [width:4.1rem]; @apply [padding:.25rem]; border: 1px solid #a36d7d; color: #f3d9e3; @apply cursor-pointer; }
.miniaturas button[aria-pressed="true"] { border-color: #f5c2ae; background: #663b50; }
.miniaturas img { @apply w-full; @apply [height:3rem]; @apply object-contain; }
@media (max-width: 850px) { .ficha { background: radial-gradient(ellipse at center,#a87b72,#5b3544); } }

.sala { @apply [max-width:90rem]; }
.prologo { @apply grid; @apply [grid-template-columns:minmax(0,_.9fr)_minmax(0,_1.1fr)]; @apply items-start; @apply [gap:clamp(1.15rem,_3vw,_2.5rem)]; @apply [margin-block:0_2.5rem]; @apply [padding:clamp(1rem,_3vw,_2rem)]; background: #26151e; border: 4px double #956079; }
.prologo-texto h2 { @apply [font-size:clamp(1.9rem,_4vw,_3rem)]; @apply [line-height:1.1]; }
.prologo-texto p { @apply [margin-block:.85rem]; @apply [max-width:62ch]; @apply [line-height:1.65]; }
.retratos { @apply grid; @apply [grid-template-columns:repeat(2,_minmax(0,_1fr))]; @apply [gap:.55rem]; }
.retratos figure { @apply [margin:0]; @apply [padding:.3rem]; background: #151016; border: 1px solid #956079; }
.retratos img { @apply block; @apply w-full; @apply [aspect-ratio:1.35]; @apply object-contain; }
.vitrina { @apply [grid-template-columns:minmax(0,_1fr)]; }
.inventario { @apply [grid-template-columns:repeat(auto-fit,_minmax(min(100%,_12rem),_1fr))]; }
.ficha { @apply [grid-template-columns:repeat(2,_minmax(0,_1fr))]; @apply [gap:0]; @apply items-stretch; @apply [padding:0]; background: #b49185; }
.lamina, .texto-ficha { @apply min-w-0; @apply [margin:0]; }
.lamina { @apply [padding:clamp(1rem,_3vw,_2.25rem)]; border: 0; border-right: 1px solid #512d40; background: linear-gradient(90deg, transparent 90%, #100910a0), radial-gradient(ellipse at 42% 25%, #49293b, #1d1118 80%); }
.texto-ficha { @apply [padding:clamp(1.25rem,_3.5vw,_3rem)]; border: 0; background: linear-gradient(90deg, #642f424d, transparent 9%), radial-gradient(ellipse at top, #f1d8ca, #d4ad9e); @apply [overflow-wrap:anywhere]; }
.texto-ficha h3 { @apply [font-size:clamp(1.9rem,_4vw,_3.4rem)]; }
.foto-principal { @apply [aspect-ratio:auto]; @apply [height:clamp(18rem,_36vw,_32rem)]; }
.foto-principal img { @apply [max-height:100%]; }
@media (max-width: 760px) {
  .prologo, .ficha { @apply [grid-template-columns:minmax(0,_1fr)]; }
  .lamina { border-right: 0; border-bottom: 1px solid #512d40; }
  .foto-principal { @apply [height:clamp(16rem,_65vw,_27rem)]; }
}

.prologo h3 { @apply [margin-top:1.15rem]; color: #f1bdce; @apply [font-size:1.3rem]; }
.retratos { @apply block; @apply min-w-0; }
.retratos img { @apply [aspect-ratio:1]; background: #100a0e; }
.libro .ficha { @apply relative; border: 0; border-radius: .55rem; background: #d6ad9e; box-shadow: 0 3px #8f6157, 0 5px #4c2937, 0 7px #ad8170; }
.libro .ficha::after { content: ''; @apply absolute; @apply [inset:0_auto_0_50%]; @apply [width:1px]; background: #3d2029; box-shadow: 0 0 .7rem .2rem #40263080; @apply pointer-events-none; }
.libro .lamina { border: 0; background: linear-gradient(90deg, transparent 86%, #391f2bb3), radial-gradient(ellipse at 38% 30%, #fae3cf, #ba8e80); color: #3b2029; }
.libro .lamina figcaption { color: #4a222e; }
.libro .foto-principal { background: #21131a; border: 3px double #956079; }
.libro .texto-ficha { @apply min-w-0; @apply [padding-inline-start:clamp(1.5rem,_4vw,_3.3rem)]; @apply [overflow-wrap:break-word]; }
.libro .miniaturas button { background: #2b1721; }
.libro .miniaturas button[aria-pressed="true"] { background: #663b50; }
.vitrina .inventario { @apply [margin-top:.55rem]; }
@media (max-width: 760px) { .libro .ficha::after { @apply hidden; } }
.coleccion + .coleccion { @apply [margin-block-start:2.8rem]; }
.libro .lamina figcaption a { color: #62263d; }
.nota-coleccion { @apply [margin-block:0_1rem]; color: #efd1dc; }
.miniaturas { @apply flex-wrap; @apply justify-center; }

.titulo-catalogo { @apply text-center; @apply [margin-block:0_1.15rem]; @apply [text-wrap:balance]; }
.prologo .titulo-prologo { @apply [margin-top:0]; color: #f3d9e3; @apply [font-size:clamp(1.45rem,_3vw,_2rem)]; }
.titulo-casos { @apply [margin-top:1.15rem]; color: #f1bdce; @apply [font-size:1.25rem]; }
.vitrina .inventario { @apply [margin:0_0_.45rem]; }
.nota-coleccion { @apply text-center; }

.introduccion-warren { @apply [max-width:70ch]; @apply [margin:-.25rem_auto_1.3rem]; @apply text-center; @apply [line-height:1.65]; }
.rituales details > p, .rituales .relato-ritual { @apply [max-width:74ch]; }
</style>
