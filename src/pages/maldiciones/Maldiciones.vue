<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { RouterLink } from 'vue-router'

const objetos = [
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
        "pie": "Fotografía 1 · selección del catálogo"
      },
      {
        "archivo": "anabelle2.jpg",
        "pie": "Fotografía 2 · selección del catálogo"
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
        "pie": "Fotografía 1 · selección del catálogo"
      },
      {
        "archivo": "muñecasombras2.jpg",
        "pie": "Fotografía 2 · selección del catálogo"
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
        "pie": "Espejo del vestíbulo"
      },
      {
        "archivo": "mirror2.jpg",
        "pie": "Reflejo señalado en la fotografía"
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
        "pie": "Fotografía 1 · selección del catálogo"
      },
      {
        "archivo": "idolobosque2.jpg",
        "pie": "Fotografía 2 · selección del catálogo"
      }
    ]
  },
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
        "pie": "Órgano de referencia · identificación sin confirmar"
      },
      {
        "archivo": "warrenorgano2.jpg",
        "pie": "Anuncio de Clough & Warren · imagen de contexto"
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
        "pie": "Vestido asociado a la leyenda"
      },
      {
        "archivo": "dress2.jpg",
        "pie": "Retrato nupcial de referencia · identidad sin confirmar"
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
        "pie": "Fotografía 1 · selección del catálogo"
      },
      {
        "archivo": "robert2.jpg",
        "pie": "Fotografía 2 · selección del catálogo"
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
        "pie": "Fotografía 1 · selección del catálogo"
      },
      {
        "archivo": "hope2.jpg",
        "pie": "Fotografía 2 · selección del catálogo"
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
        "pie": "Fotografía 1 · selección del catálogo"
      },
      {
        "archivo": "busby2.jpg",
        "pie": "Fotografía 2 · selección del catálogo"
      }
    ]
  }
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
    "titulo": "Los espejos de invocación",
    "texto": "En distintas tradiciones se miraba una superficie pulida en busca de visiones. Un ejemplo histórico es el espejo de obsidiana asociado a John Dee, estudiado por investigadores a partir de su procedencia y de los usos que se le atribuyeron. El espejo de Myrtles Plantation pertenece a otra tradición: su leyenda gira en torno a cubrir los espejos durante el duelo.",
    "url": "https://www.cambridge.org/core/journals/antiquity/article/mirror-the-magus-and-more-reflections-on-john-dees-obsidian-mirror/38D4BFEA2CB9766973791029C2EE1289",
    "fuente": "Estudio del espejo asociado a John Dee",
    "objeto": "espejo",
    "relato": [
      "John Dee y Edward Kelley · registro histórico",
      "Los diarios de Dee recogen sesiones en las que Kelley describía lo que decía percibir y Dee anotaba sus palabras. Los investigadores estudian cómo se relacionan estos registros con los objetos conservados.",
      "https://www.cambridge.org/core/journals/antiquity/article/mirror-the-magus-and-more-reflections-on-john-dees-obsidian-mirror/38D4BFEA2CB9766973791029C2EE1289"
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
const activo = ref(0)
const imagenFallida = ref(false)
const indiceFoto = ref(0)
const baseFotos = import.meta.env.BASE_URL + "maldiciones/"
const objeto = computed(() => objetos[activo.value]!)
const tituloFicha = ref<HTMLHeadingElement>()
const miru = import.meta.env.BASE_URL + 'Miru/miru-mirando-abajo.png'

async function abrirObjeto(id: string) {
  const indice = objetos.findIndex(pieza => pieza.id === id)
  if (indice === -1) return
  if (activo.value !== indice) elegirFoto(0)
  activo.value = indice
  await nextTick()
  tituloFicha.value?.focus()
}
function elegirFoto(indice: number) {
  indiceFoto.value = indice
  imagenFallida.value = false
}

function pasarPagina(paso: number) {
  const siguiente = objetos[activo.value + paso]
  if (siguiente) void abrirObjeto(siguiente.id)
}
</script>

<template>
  <main class="maldiciones">
    <div class="sala">
      <RouterLink class="volver" to="/">← Volver a la Madriguera</RouterLink>
      <header class="cabecera">
        <h1>Maldiciones</h1>
        <p>Una muñeca detrás de un cristal. Un instrumento que alguien dice haber oído en una sala vacía. Nueve piezas reunidas en un catálogo de vitrina. Abre una ficha para ver de dónde vino el objeto y qué se decía que ocurría cerca de él.</p>
      </header>

      <section aria-labelledby="objetos-titulo">
        <h2 id="objetos-titulo" class="titulo-seccion">Objetos malditos</h2>
        <div class="vitrina">
          <ul class="inventario" aria-label="Objetos de la colección">
            <li v-for="(pieza, indice) in objetos" :key="pieza.id">
              <button type="button" :aria-current="indice === activo ? 'true' : undefined"
                aria-controls="ficha-objeto" @click="abrirObjeto(pieza.id)">
                <span class="numero">{{ String(indice + 1).padStart(2, '0') }}</span>
                <span>{{ pieza.titulo }}</span>
              </button>
            </li>
          </ul>

          <div class="libro">
            <article id="ficha-objeto" :key="objeto.id" class="ficha">
              <figure class="lamina">
                <div class="foto-principal">
                  <img v-if="!imagenFallida" :key="objeto.fotos[indiceFoto]?.archivo"
                    :src="baseFotos + encodeURIComponent(objeto.fotos[indiceFoto]?.archivo ?? '')"
                    :alt="objeto.titulo + ', fotografía ' + (indiceFoto + 1)" @error="imagenFallida = true" />
                  <p v-else role="status">No se ha podido cargar esta fotografía.</p>
                </div>
                <figcaption>{{ objeto.fotos[indiceFoto]?.pie }}</figcaption>
                <div class="miniaturas" aria-label="Fotografías del objeto">
                  <button v-for="(foto, indice) in objeto.fotos" :key="foto.archivo" type="button"
                    :aria-pressed="indice === indiceFoto" :aria-label="'Ver fotografía ' + (indice + 1)"
                    @click="elegirFoto(indice)">
                    <img :src="baseFotos + encodeURIComponent(foto.archivo)" alt="" />
                    <span>{{ indice === 0 ? 'I' : 'II' }}</span>
                  </button>
                </div>
              </figure>
              <div class="texto-ficha">
                <p class="material">{{ objeto.tipo }}</p>
                <h3 ref="tituloFicha" tabindex="-1">{{ objeto.titulo }}</h3>
                <h4>Dónde se conserva</h4>
                <p>{{ objeto.ubicacion }}</p>
                <h4>De dónde salió</h4>
                <p>{{ objeto.historia }}</p>
                <h4>Qué se le atribuye</h4>
                <p>{{ objeto.atribucion }} {{ objeto.contexto }}</p>
                <a :href="objeto.url" target="_blank" rel="noopener noreferrer">{{ objeto.fuente }} ↗</a>
              </div>
            </article>
            <div class="paginas" aria-label="Páginas del catálogo">
              <button type="button" :disabled="activo === 0" @click="pasarPagina(-1)">← Anterior</button>
              <span>{{ activo + 1 }} / {{ objetos.length }}</span>
              <button type="button" :disabled="activo === objetos.length - 1" @click="pasarPagina(1)">Siguiente →</button>
            </div>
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
.maldiciones {
  min-height: 100vh;
  padding: clamp(1.25rem, 5vw, 4rem);
  background: radial-gradient(ellipse at 50% 0, #401d2c 0, #1d1018 34%, #100a0e 70%);
  color: #f3d9e3;
  font-family: Georgia, serif;
}
.sala { max-width: 76rem; margin-inline: auto; }
a, .enlaces button { color: #f2b5cd; text-decoration: underline; text-underline-offset: .25em; }
.volver { font-size: .95rem; }
.cabecera { text-align: center; margin: 2rem auto; padding: 1.6rem 0 2rem; border-block: 4px double #956079; }
.cabecera h1 { font-size: clamp(2.6rem, 10vw, 7.5rem); line-height: 1; letter-spacing: -.055em; }
.cabecera p { max-width: 63ch; margin: 1rem auto 0; line-height: 1.65; }
.titulo-seccion { margin: 0 0 .85rem; font-size: clamp(1.55rem, 4vw, 2.4rem); }
.vitrina { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 1.35rem; align-items: start; }
.inventario { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .55rem; margin: 0; padding: .65rem; border: 4px double #94637a; list-style: none; background: #100a0e; }
.inventario button { display: grid; place-content: center; gap: .5rem; width: 100%; min-height: 7rem; height: 100%; padding: .75rem; border: 1px solid #6b4055; background: linear-gradient(145deg, #39202b, #1d1118); color: inherit; text-align: center; font-size: clamp(.95rem, 2vw, 1.25rem); cursor: pointer; }
.inventario button:hover, .inventario button[aria-current] { border-color: #efb3cb; background: linear-gradient(145deg, #6b354c, #351e2c); }
.numero, .material { color: #e8acc5; font: .85rem ui-monospace, monospace; }
.ficha { padding: clamp(1rem, 3vw, 2rem); background: #23141d; border: 1px solid #956079; box-shadow: inset 0 0 0 4px #160e14; }
.ficha h3 { margin: .35rem 0 .8rem; font-size: clamp(1.8rem, 4.5vw, 3rem); line-height: 1.1; }
.ficha h4 { margin: 1rem 0 .3rem; font-size: 1.15rem; color: #f2b5cd; }
.ficha p:not(.material), .rituales p { margin: .4rem 0 .8rem; line-height: 1.65; }
.miru { display: flex; align-items: center; justify-content: flex-end; gap: .6rem; margin: 1rem 0; }
.miru img { width: clamp(5rem, 15vw, 8rem); }
.miru p { max-width: 28ch; padding: .7rem .85rem; border: 1px solid #956079; border-radius: .75rem .75rem 0 .75rem; background: #382130; }
.rituales { max-width: 55rem; padding-top: 1rem; border-top: 4px double #956079; }
.rituales details { padding: .7rem .15rem; border-bottom: 1px solid #543347; }
.rituales summary { color: #f1c3d6; font-weight: bold; cursor: pointer; }
.enlaces { display: flex; flex-wrap: wrap; gap: .55rem 1rem; }
.enlaces button { cursor: pointer; text-align: left; }
:focus-visible { outline: 2px solid #ffc7df; outline-offset: 3px; }
@media (max-width: 700px) { .vitrina { grid-template-columns: minmax(0, 1fr); } }

.vitrina { grid-template-columns: minmax(12rem, .7fr) minmax(0, 2.4fr); gap: 1.15rem; }
.inventario { grid-template-columns: minmax(0, 1fr); gap: .3rem; }
.inventario button { grid-template-columns: auto 1fr; place-content: normal; align-items: center; min-height: 3.25rem; text-align: left; }
.libro { min-width: 0; border: 4px double #a16a80; background: #28151f; box-shadow: .35rem .4rem #180c13, .52rem .6rem #70475c; }
.ficha { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(.8rem, 3vw, 2rem); margin: .35rem; padding: clamp(.85rem, 3vw, 1.7rem); background: linear-gradient(90deg, #25141e 49%, #1b1017 50%, #351f2b 51%); animation: abrir-ficha .24s ease-out; }
.lamina { display: grid; align-content: center; justify-items: center; gap: .65rem; min-width: 0; margin: 0; padding: .8rem; border: 3px double #85576b; background: radial-gradient(ellipse at 40% 14%, #5f3549, #191018 68%); text-align: center; }
.lamina img { width: 100%; max-height: 25rem; object-fit: contain; }
.lamina figcaption { color: #e6bed0; font-size: .83rem; }
.paginas { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .55rem; padding: .7rem; }
.paginas button { padding: .4rem .65rem; border: 1px solid #98627b; cursor: pointer; }
.paginas button:disabled { opacity: .48; cursor: default; }
.relato-ritual { margin: .7rem 0; padding: .65rem .85rem; border-left: 2px solid #b27892; background: #291923; }
@keyframes abrir-ficha { from { opacity: .45; transform: translateX(.3rem); } to { opacity: 1; transform: none; } }
@media (max-width: 850px) { .vitrina, .ficha { grid-template-columns: minmax(0, 1fr); } .inventario { grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr)); } }
@media (prefers-reduced-motion: reduce) { .ficha { animation: none; } }

.libro { border: 1px solid #a47771; padding: .5rem; border-radius: .45rem .7rem .7rem .45rem; background: repeating-linear-gradient(0deg,#2c1720 0 2px,#311a23 2px 3px); box-shadow: inset 0 0 0 3px #160e14, .4rem .42rem #9a695c, .58rem .62rem #291821, 0 1.25rem 3rem #0008; }
.ficha { border: 1px solid #896056; background: linear-gradient(90deg, transparent 47%, #2f182869 49%, #281622b5 50%, #faf0dc44 51%, transparent 54%), radial-gradient(ellipse at center,#a87b72,#5b3544); color: #28151e; box-shadow: inset 0 0 2.3rem #3217239c; }
.texto-ficha { min-width: 0; padding: .85rem; background: radial-gradient(ellipse at top,#f1d8ca,#d4ad9e); border: 3px double #885a59; }
.texto-ficha h3 { font-family: 'Palatino Linotype', Georgia, serif; }
.ficha h4, .texto-ficha .material, .texto-ficha a { color: #62263d; }
.texto-ficha :focus-visible { outline-color: #62263d; }
.lamina { background: radial-gradient(ellipse at 40% 14%, #452334, #1d1118 76%); border-color: #c49385; color: #f3d9e3; }
.foto-principal { display: grid; place-items: center; width: 100%; aspect-ratio: 4 / 5; }
.foto-principal img { width: 100%; height: 100%; min-height: 0; object-fit: contain; }
.miniaturas { display: flex; gap: .55rem; }
.miniaturas button { display: grid; justify-items: center; width: 4.1rem; padding: .25rem; border: 1px solid #a36d7d; color: #f3d9e3; cursor: pointer; }
.miniaturas button[aria-pressed="true"] { border-color: #f5c2ae; background: #663b50; }
.miniaturas img { width: 100%; height: 3rem; object-fit: contain; }
@media (max-width: 850px) { .ficha { background: radial-gradient(ellipse at center,#a87b72,#5b3544); } }
</style>
