
<script setup lang="ts">
import { RouterLink } from 'vue-router'

const miruInquieta = import.meta.env.BASE_URL + 'Miru/miru-asustada.png'
</script>

<template>
  <details class="mt-5 border-t border-pink-300/30 pt-4">
    <summary
      class="cursor-pointer rounded-sm font-semibold text-pink-300 hover:text-pink-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-300"
    >
      Leer la entrada
    </summary>

    <div class="mt-4 leading-relaxed text-rose-100/90">
      <div class="relato space-y-4" lang="es">
        <p class="text-sm italic text-pink-300">Una nota de Miru</p>
        <p>
          Fui a ordenar la vitrina y descubrí que la etiqueta de la muñeca estaba boca abajo. Le di la vuelta y seguí limpiando. Cuando llegué al espejo, vi el cartel al revés otra vez. Desde ese lado, claro, todos los carteles se leen al revés.
        </p>
        <p>
          Eso me dije hasta que volví a mirar la vitrina. Desde entonces, cuando cierro por la noche, dejo las etiquetas como están.
        </p>
      </div>

      <div class="pie-relato">
        <aside class="aviso" aria-label="Aviso de Miru">
          <span>«Lee la etiqueta desde este lado del cristal».</span>

        </aside>
      </div>

      <div class="enlace-relato mt-4">
        <RouterLink
          to="/maldiciones"
          class="inline-block rounded border border-pink-300/50 px-4 py-2 text-center font-semibold text-pink-200 hover:bg-pink-300/10"
        >
          Abrir Maldiciones <span aria-hidden="true">→</span>
        </RouterLink>
        <img class="miru-junto-al-boton" :src="miruInquieta" alt="Miru asustada" />
      </div>
    </div>
  </details>
</template>

<style scoped>
@reference "tailwindcss";

.relato {
  @apply [text-align:justify];
  hyphens: auto;
}

.pie-relato {
  @apply flex;
  @apply [justify-content:flex-end];
  @apply [margin-top:1.55rem];
  @apply [padding:0_.3rem_.35rem];
  border-bottom: 1px solid #ad6e9466;
}

.aviso {
  @apply relative;
  @apply flex;
  @apply items-center;
  @apply [max-width:100%];
  @apply [gap:.3rem];
  animation: miru-asoma .35s ease-out both;
}

.aviso span {
  @apply [max-width:20ch];
  @apply [padding:.5rem_.65rem];
  border: 1px solid #bc7b9e;
  border-radius: .7rem .7rem .15rem .7rem;
  background: #48283f;
  color: #ffe3f0;
  @apply [font-size:.9rem];
  @apply [line-height:1.35];
}


.enlace-relato {
  @apply flex;
  @apply items-center;
  @apply justify-center;

  @apply [gap:.45rem];
}

.miru-junto-al-boton {
  @apply relative;
  @apply [z-index:2];
  @apply pointer-events-none;
  @apply [width:clamp(4rem,_11vw,_6rem)];
  @apply [flex:0_0_auto];
  @apply [transform:translate(-.3rem,_-3.15rem)_rotate(7deg)_scale(1.3)];
  @apply [transform-origin:left_center];
}

@media (min-width: 1024px) {
  .enlace-relato {
    @apply grid;
    container-type: inline-size;
    @apply [grid-template-columns:minmax(0,_1fr)_auto_minmax(0,_1fr)];
    @apply [min-height:4.4rem];
  }

  .enlace-relato a {
    @apply [grid-column:2];
    @apply [transform:translateX(calc((100%_-_100cqw)_/_2))];
  }

  .miru-junto-al-boton {
    @apply [grid-column:3];
    @apply [width:clamp(6.25rem,_9vw,_8.75rem)];
    @apply [max-width:none];
    @apply [margin-block:-1rem];
  }
}

@keyframes miru-asoma {
  from { transform: translateY(.65rem); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .aviso { animation: none; }
}

.aviso span {
  @apply relative;
}

.aviso span::after {
  @apply absolute;
  @apply [right:-.34rem];
  @apply [bottom:.55rem];
  @apply [width:.65rem];
  @apply [height:.65rem];
  border-right: 1px solid #bc7b9e;
  border-top: 1px solid #bc7b9e;
  background: #48283f;
  @apply [transform:rotate(45deg)];
  content: '';
}

@media (min-width: 1024px) {
  .pie-relato {
    @apply relative;
    @apply [z-index:1];
    @apply [padding-inline-end:clamp(3.5rem,_6.5vw,_5.75rem)];
  }

  .aviso span {
  @apply [transform:translate(-2.5rem,_1rem)];
  }
}

@media (min-width: 1024px) {
  .miru-junto-al-boton {
   @apply [transform:translate(-2rem,_-3rem)_rotate(7deg)_scale(1.36)];
  }
}

.relato p:not(:first-child) {
  font-family: "Segoe Print", "Bradley Hand", Georgia, serif;
  @apply [font-size:0.92em];
  @apply [font-weight:400];
  @apply [line-height:1.7];
  color: #ddcbd5;
  @apply text-left;
}

</style>
