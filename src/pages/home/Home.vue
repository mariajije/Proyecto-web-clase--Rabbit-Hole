<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import BackroomsDetalle from './BackroomsDetalle.vue'
import LugaresMalditosDetalle from './LugaresMalditosDetalle.vue'
import LeyendasUrbanasDetalle from './LeyendasUrbanasDetalle.vue'
import SenalesPerdidasDetalle from './SenalesPerdidasDetalle.vue'
import MaldicionesDetalle from './MaldicionesDetalle.vue'
const miruSaludando = `${import.meta.env.BASE_URL}Miru/miru-saludando.png`

const miruEstrella = import.meta.env.BASE_URL + 'Miru/miru-estrella.png'

const entradas = [
  {
    "titulo": "Los Backrooms",
    "categoria": "Leyendas de internet",
    "descripcion": "Los Backrooms son una leyenda de terror nacida en internet. Imagina que atraviesas una pared por accidente y acabas en un laberinto de habitaciones vacías. La versión más conocida empieza entre paredes amarillas y luces fluorescentes que no dejan de zumbar. Con el tiempo, la comunidad fue inventando otros lugares dentro del laberinto y los llamó niveles."
  },
  {
    "titulo": "Lugares malditos",
    "categoria": "Lugares y leyendas",
    "descripcion": "Hay lugares reales que se hicieron famosos por lo que alguien dijo haber oído o visto allí. Un piano en una mansión vacía, lamentos en un sanatorio o sombras que cruzan una celda. Miru ha reunido seis sitios para seguir el rastro de sus leyendas y descubrir qué había allí antes de que se volvieran virales."
  },
  {
    "titulo": "Leyendas urbanas",
    "categoria": "Apariciones y folclore",
    "descripcion": "Una niña pide que la lleves en coche. Un caballo espera junto al río. Dos relatos de distintos lugares empiezan con el llanto de una mujer. Miru ha reunido doce historias, desde apariciones de carretera hasta Slender Man, y ha buscado quién contó cada versión."
  },
  {
    "titulo": "Señales perdidas",
    "categoria": "Misterios de internet",
    "descripcion": "Una voz llama de madrugada y la emisión se corta. Una cámara capta una piedra que cae del cielo. En la onda corta, un zumbido deja paso a mensajes que muy poca gente puede interpretar. Miru ha reunido estas grabaciones para seguir el rastro de lo que alguien escuchó o encontró."
  },
  {
    "titulo": "Maldiciones",
    "categoria": "Objetos y rituales",
    "descripcion": "Una muñeca de trapo que, según sus dueñas, cambiaba de sitio. Un espejo al que alguien se asomó buscando una respuesta. Miru ha reunido piezas de la colección de los Warren y siete objetos malditos de otros lugares para seguir el rastro de las historias que las hicieron famosas. Al fondo quedan los rituales, las sesiones de espiritismo y el juego de Bloody Mary."
  }
]
const claveEntrada = 'rabbit-hole:entrada-abierta'
const haEntrado = ref(sessionStorage.getItem(claveEntrada) === '1')
const tituloMadriguera = ref<HTMLHeadingElement | null>(null)

async function entrar() {
  haEntrado.value = true
  sessionStorage.setItem(claveEntrada, '1')
  await nextTick()
  tituloMadriguera.value?.focus()
}

const botonEntrada = ref<HTMLButtonElement | null>(null)
const indiceActivo = ref(0)

async function volverAEntrada() {
  haEntrado.value = false
  indiceActivo.value = 0
  sessionStorage.removeItem(claveEntrada)
  await nextTick()
  botonEntrada.value?.focus()
}
const entradaActiva = computed(() => entradas[indiceActivo.value] ?? entradas[0]!)
</script>

<template>
  <main class="escritorio">
    <div class="ventana">
      <header class="barra">
        <span aria-hidden="true" class="marca">❦</span>
        <h1>Rabbit Hole</h1>
        <span aria-hidden="true" class="marca">❦</span>
      </header>

      <div class="encaje" aria-hidden="true"></div>

      <section v-if="!haEntrado" class="umbral" aria-labelledby="umbral-titulo">
        <h2 id="umbral-titulo">¿Te atreves a bajar?</h2>
        <p>Miru ha encontrado cosas raras en internet. Te espera al otro lado.</p>

        <button ref="botonEntrada" type="button" class="boton-entrada" @click="entrar">
          <span class="portal">
            <img :src="miruSaludando" alt="" />
          </span>
          <span class="etiqueta-entrada">Entrar en la madriguera <span aria-hidden="true">↓</span></span>
        </button>
      </section>

      <section v-else class="interior" aria-label="La madriguera de Miru">
        <aside class="perfil">
          <button type="button" class="boton-volver" @click="volverAEntrada">
            <span class="camafeo">
              <img :src="miruEstrella" alt="" />
            </span>
            <span class="etiqueta-volver">Volver a la entrada</span>
          </button>
          <h2>Miru</h2>
          <p>¡Sabía que te atreverías! ¿Por dónde quieres empezar?</p>
        </aside>

        <div class="archivo">
          <h2 ref="tituloMadriguera" tabindex="-1">La <em>madriguera</em></h2>

          <div class="pestanas" role="group" aria-label="Elegir una entrada">
            <button
              v-for="(entrada, indice) in entradas"
              :key="entrada.titulo"
              type="button"
              :aria-pressed="indice === indiceActivo"
              aria-controls="entrada-activa"
              @click="indiceActivo = indice"
            >
              {{ entrada.titulo }}
            </button>
          </div>

          <article id="entrada-activa" :key="entradaActiva.titulo" class="ficha">
            <div class="ficha-contenido" :class="{ 'con-relato': ['Los Backrooms', 'Lugares malditos', 'Leyendas urbanas', 'Señales perdidas', 'Maldiciones'].includes(entradaActiva.titulo) }">
              <div class="ficha-texto">
                <p class="categoria">{{ entradaActiva.categoria }}</p>
                <h3 aria-live="polite">{{ entradaActiva.titulo }}</h3>
                <p class="descripcion" lang="es">{{ entradaActiva.descripcion }}</p>
              </div>

              <BackroomsDetalle
                v-if="entradaActiva.titulo === 'Los Backrooms'"
                class="detalle"
              />
              <LugaresMalditosDetalle v-else-if="entradaActiva.titulo === 'Lugares malditos'" class="detalle" />
              <LeyendasUrbanasDetalle v-else-if="entradaActiva.titulo === 'Leyendas urbanas'" class="detalle" />
              <SenalesPerdidasDetalle v-else-if="entradaActiva.titulo === 'Señales perdidas'" class="detalle" />
              <MaldicionesDetalle v-else-if="entradaActiva.titulo === 'Maldiciones'" class="detalle" />
            </div>
          </article>
        </div>
      </section>

      <div class="encaje final" aria-hidden="true"></div>
      <div class="remate" aria-hidden="true">❦</div>
    </div>
  </main>
</template>

<style scoped>
@reference "tailwindcss";

.escritorio {
  @apply [min-height:100dvh];
  @apply [padding:clamp(.75rem,_2.2vw,_2rem)];
  color: #ffe7f2;
  background:
    radial-gradient(ellipse at 50% 0%, #4a20389c, transparent 58%),
    repeating-linear-gradient(90deg, #100a13 0 15px, #180f1b 15px 30px);
}

.ventana {
  @apply flex;
  @apply flex-col;
  @apply w-full;
  @apply [max-width:108rem];
  @apply mx-auto;
  @apply overflow-hidden;
  border: 2px solid #f1b0cb;
  border-radius: 1rem;
  background: #1c111c;
  box-shadow: 0 0 0 5px #170d18, 0 0 0 6px #945274, 0 1.25rem 3rem #120912af;
}

.barra {
  @apply flex;
  @apply items-center;
  @apply justify-between;
  @apply [gap:.75rem];
  @apply [padding:.7rem_clamp(.9rem,_4vw,_2rem)];
  border-bottom: 1px solid #592d47;
  color: #ffe0ed;
  background: linear-gradient(#69405a, #3f2236 52%, #251321);
}

.barra h1 {
  font: bold clamp(2rem, 6vw, 4rem)/1 Georgia, serif;
  @apply [letter-spacing:-.05em];
  @apply text-center;
  text-shadow: 0 2px #140914;
}

.marca { @apply [font-size:clamp(1.15rem,_4vw,_2rem)]; }
.marca:last-child { @apply [transform:scaleX(-1)]; }

.encaje {
  @apply [height:1.1rem];
  background:
    radial-gradient(circle at 50% 60%, #efadca 0 1px, transparent 2px) 0 0 / 14px 11px,
    radial-gradient(ellipse at 50% 0%, transparent 0 30%, #d69ab7 32% 40%, #21111e 42% 64%, transparent 66%) 0 0 / 14px 100%,
    #170d17;
}

.encaje.final { @apply [transform:scaleY(-1)]; }

.interior {
  @apply grid;
  @apply [flex:1];
  @apply [gap:clamp(.75rem,_1.4vw,_1.5rem)];
  @apply [padding:clamp(.75rem,_2vw,_2rem)];
  background: radial-gradient(circle, #c184a22e 1px, transparent 1.5px) 0 0 / 12px 12px, #1a101c;
}

.perfil {
  @apply flex;
  @apply flex-col;
  @apply items-center;
  @apply justify-center;
  border: 4px double #aa6285;
  @apply [padding:clamp(1rem,_2.75vw,_2.5rem)];
  @apply text-center;
  color: #f3cbdf;
  background: radial-gradient(ellipse at center, #4a243e, transparent 72%), repeating-linear-gradient(90deg, #211421 0 12px, #2b192a 12px 24px);
}

.camafeo {
  @apply grid;
  @apply [place-items:center];
  @apply [width:min(100%,_clamp(10rem,_18vw,_17rem))];
  @apply [aspect-ratio:1];
  @apply [margin:0_auto];
  border: 4px double #9a506f;
  border-radius: 50%;
  background: radial-gradient(#8c4c6a, #3d2037);
}

.camafeo img { @apply [width:76%]; }
.perfil h2 { @apply [margin-top:.7rem]; font: italic bold 2rem Georgia, serif; }
.perfil p { @apply [max-width:25ch]; @apply [margin-top:.7rem]; @apply [font-size:1rem]; @apply [line-height:1.5]; }

.archivo { @apply flex; @apply flex-col; @apply min-w-0; border: 1px solid #a46786; background: #120c16; }
.archivo > h2 {
  @apply [padding:.65rem_1rem];
  border-bottom: 1px solid #a46786;
  color: #ffd6e8;
  background: linear-gradient(#532d45, #2a1729);
  font: bold 1.45rem Georgia, serif;
}

.pestanas {
  @apply grid;
  @apply [grid-template-columns:repeat(2,_minmax(0,_1fr))];
  @apply [gap:.25rem];
  @apply [padding:.5rem];
  background: #130b15;
}

.pestanas button {
  border: 1px solid #a76a88;
  border-radius: .4rem .4rem .1rem .1rem;
  @apply [padding:.55rem_.3rem];
  color: #ffdfed;
  background: linear-gradient(#533047, #2c1929);
  font: bold .86rem/1.15 Georgia, serif;
  @apply [overflow-wrap:anywhere];
}

.pestanas button:hover { background: #663753; }
.pestanas button[aria-pressed='true'] { color: #39192b; background: linear-gradient(#fbd8e8, #e5a1bf); }
.pestanas button:focus-visible { outline: 2px solid #fff0f7; outline-offset: 1px; }

.ficha {
  @apply [flex:1];
  @apply [min-height:14rem];
  @apply [margin:clamp(.65rem,_1.3vw,_1.3rem)];
  @apply [padding:clamp(1rem,_3vw,_2.8rem)];
  border: 4px double #9e5e80;
  background: radial-gradient(ellipse at 100% 0%, #422238, transparent 62%), #1d1120;
}

.categoria { color: #f4aacb; @apply [font-size:.8rem]; @apply [font-weight:700]; }
.ficha h3 { @apply [margin-top:.35rem]; color: #ffd8e9; font: bold clamp(1.5rem, 4vw, 2.5rem)/1.1 Georgia, serif; }
.descripcion { @apply [margin-top:.7rem]; @apply [max-width:45ch]; @apply [line-height:1.6]; }

.remate { @apply text-center; color: #f8b8d4; background: linear-gradient(#4e2941, #271525); @apply [font-size:1.25rem]; }

@media (min-width: 720px) {
  .ventana { @apply [min-height:calc(100dvh_-_2_*_clamp(.75rem,_2.2vw,_2rem))]; }
  .interior { @apply [grid-template-columns:minmax(12rem,_27%)_minmax(0,_1fr)]; }
  .pestanas button { @apply [min-height:4rem]; }
  .pestanas { @apply [grid-template-columns:repeat(5,_minmax(0,_1fr))]; }
}

.barra h1,
.ficha h3 {
  @apply [text-wrap:balance];
}

.archivo > h2 em {
  color: #ffc5df;
  @apply [font-weight:inherit];
}

.archivo > h2 {
  @apply [padding:.85rem_clamp(1rem,_3vw,_2rem)];
  @apply [font-size:clamp(1.6rem,_3vw,_2.5rem)];
  @apply [letter-spacing:-.025em];
}

.pestanas {
  @apply [gap:.45rem];
  @apply [padding:.65rem];
}

.pestanas button {
  @apply [padding:.65rem_.4rem];
  @apply [font-size:.95rem];
  @apply [text-wrap:balance];
}

.pestanas button[aria-pressed='true'] {
  box-shadow: inset 0 -3px #a64d78;
}

.ficha::before {
  @apply block;
  @apply [width:min(100%,_8rem)];
  @apply [height:.4rem];
  @apply [margin-bottom:.9rem];
  border-block: 1px solid #cd87aa;
  background: linear-gradient(90deg, transparent, #ae5b8588, transparent);
  content: '';
}

.categoria {
  color: #f8b7d4;
  @apply [font-size:.83rem];
  @apply [letter-spacing:.13em];
  @apply [text-transform:uppercase];
}

.ficha h3 {
  @apply [margin-top:.55rem];
  @apply [font-size:clamp(2rem,_4vw,_3.6rem)];
  @apply [letter-spacing:-.045em];
  @apply [line-height:1];
}

.descripcion {
  @apply [max-width:56ch];
  @apply [margin-top:1rem];
  color: #f5dce9;
  @apply [font-size:clamp(1.05rem,_1.7vw,_1.28rem)];
  @apply [line-height:1.65];
}

.detalle {
  @apply [font-size:clamp(1.05rem,_1.4vw,_1.2rem)];
}

.detalle :deep(summary) {
  @apply [width:fit-content];
  @apply [padding:.35rem_.2rem];
  color: #ffd0e5;
  font-family: Georgia, serif;
  @apply [font-size:1.25rem];
}

.detalle :deep(p),
.detalle :deep(figcaption) {
  @apply [font-size:1em];
  @apply [line-height:1.65];
}

.detalle :deep(a) {
  @apply [font-size:1em];
}

.ficha-contenido {
  @apply grid;
  @apply [gap:clamp(1rem,_2.5vw,_2rem)];
}

.ficha-texto {
  @apply min-w-0;
}

.ficha .detalle {
  @apply min-w-0;
  @apply [margin-top:0];
  @apply [padding:.75rem_1rem];
  border: 1px solid #9e5e80;
  background: #1b111e;
}

.detalle :deep(p) {
  @apply [max-width:65ch];
}

@media (min-width: 1024px) {
  .con-relato {
    @apply [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)];
    @apply items-start;
  }
}

.umbral {
  @apply grid;
  @apply [flex:1];
  @apply [align-content:center];
  @apply [justify-items:center];
  @apply [gap:.85rem];
  @apply [padding:clamp(1.5rem,_4vw,_3rem)_1rem];
  @apply text-center;
  background:
    radial-gradient(ellipse at 50% 60%, #492239, transparent 58%),
    repeating-linear-gradient(90deg, #180f1a 0 14px, #201223 14px 28px);
}

.umbral h2 {
  color: #ffd0e5;
  font: bold clamp(2rem, 5vw, 4.5rem)/1 Georgia, serif;
  @apply [text-wrap:balance];
}

.umbral p { @apply [max-width:36ch]; color: #f1cada; }

.boton-entrada {
  @apply grid;
  @apply [justify-items:center];
  @apply [gap:.85rem];
  @apply [margin-top:.35rem];
  border-radius: .5rem;
  @apply [padding:.35rem];
  color: #ffe3ef;
  @apply cursor-pointer;
}

.portal {
  @apply grid;
  @apply [place-items:center];
  @apply [width:clamp(9rem,_25vh,_15rem)];
  @apply [aspect-ratio:5_/_6];
  border: 5px double #d98bb2;
  border-radius: 50% 50% 12% 12%;
  background: radial-gradient(ellipse at 50% 60%, #71425c, #250f23 75%);
  box-shadow: 0 0 0 4px #2a1428, 0 0 0 5px #9e6085;
}

.portal img { @apply [width:74%]; }

.etiqueta-entrada {
  border: 1px solid #d88bb1;
  border-radius: .3rem;
  @apply [padding:.65rem_1rem];
  color: #301426;
  background: linear-gradient(#fad4e5, #d890b2);
  @apply [font-weight:700];
}

.boton-entrada:hover .portal { border-color: #ffcee5; }
.boton-entrada:hover .etiqueta-entrada { background: #ffe0ef; }
.boton-entrada:focus-visible { outline: 2px solid #ffe0ef; outline-offset: 4px; }

.boton-volver {
  @apply grid;
  @apply [width:min(100%,_17rem)];
  @apply [justify-items:center];
  @apply [gap:.65rem];
  border-radius: .4rem;
  @apply [padding:.2rem];
  color: #f6bed9;
  @apply cursor-pointer;
}

.boton-volver:hover .camafeo { border-color: #ffc4e0; }
.boton-volver:hover .etiqueta-volver { @apply [text-decoration:underline]; }
.boton-volver:focus-visible { outline: 2px solid #ffe0ef; outline-offset: 4px; }
.etiqueta-volver { @apply [font-size:.9rem]; @apply [text-underline-offset:.2em]; }

.con-relato .descripcion {
  @apply [text-align:justify];
  hyphens: auto;
}
</style>
