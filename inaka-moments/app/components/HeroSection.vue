<template>
  <section class="overflow-hidden bg-inaka-cream">
    <div class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-9 sm:px-6 sm:pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:pb-20 lg:pt-14">
      <!-- Textos editables: site_content.hero -->
      <div class="hero-enter flex flex-col gap-5">
        <h1 class="text-balance font-display text-[2.75rem] font-bold leading-[1.05] text-inaka-terra sm:text-6xl lg:text-7xl">
          {{ hero.titulo }}
          <span class="text-inaka-mauve-deep">{{ hero.titulo_span }}</span>
        </h1>

        <p class="max-w-prose text-pretty text-base leading-relaxed text-inaka-ink/90 sm:text-lg">
          {{ hero.subtitulo }}
        </p>

        <div class="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center">
          <BaseButtonLink to="/configurador">
            {{ hero.cta_principal }}
          </BaseButtonLink>
          <BaseButtonLink
            to="/catalogo"
            variant="ghost"
            :icon="undefined"
          >
            Ver catálogo y precios
          </BaseButtonLink>
        </div>

        <ul class="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-inaka-ink">
          <li
            v-for="dato in datos"
            :key="dato"
            class="flex items-center gap-2"
          >
            <Icon
              name="lucide:check"
              class="h-4 w-4 text-inaka-terra"
              aria-hidden="true"
            />
            {{ dato }}
          </li>
        </ul>
      </div>

      <!-- La forma de arco es la del producto estrella: el arco de globos -->
      <div class="hero-enter hero-enter--image relative mx-auto mb-5 mt-2 w-full max-w-[17rem] sm:max-w-sm lg:mb-0 lg:mt-0 lg:max-w-md">
        <div
          class="absolute -inset-3 rounded-b-[2.25rem] rounded-t-full border border-inaka-gold sm:-inset-4"
          aria-hidden="true"
        />
        <div class="relative aspect-[5/6] overflow-hidden rounded-b-3xl rounded-t-full bg-inaka-nude shadow-lift">
          <NuxtImg
            src="/media/catalogo/pack-baby-dulce-espera.webp"
            alt="Arco de globos rosa, crema y dorado con letrero de neón «Oh Baby», cajas BABY y osito de peluche"
            width="682"
            height="615"
            sizes="100vw lg:682px"
            loading="eager"
            fetchpriority="high"
            class="h-full w-full object-cover object-[14%_50%]"
          />
        </div>
        <NuxtLink
          v-if="pack"
          :to="`/packs/${pack.slug}`"
          class="absolute -bottom-5 left-1/2 flex w-max max-w-[85vw] -translate-x-1/2 items-center gap-3 rounded-full bg-white py-2.5 pl-5 pr-4 text-sm font-semibold text-inaka-ink shadow-lift outline-none transition-colors hover:text-inaka-terra focus-visible:ring-2 focus-visible:ring-inaka-gold"
        >
          <span class="truncate">{{ pack.name }}</span>
          <span
            v-if="pack.price != null"
            class="shrink-0 font-bold tabular-nums text-inaka-terra"
          >{{ formatEUR(pack.price) }}</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: hero } = useSiteSection('hero', {
  titulo: 'Momentos que ',
  titulo_span: 'perduran',
  subtitulo: 'Diseñamos experiencias únicas para cumpleaños, baby showers, comuniones y toda celebración que merezca ser recordada. Cada detalle cuidado con mimo para que tu historia sea inolvidable.',
  cta_principal: 'Diseñar mi evento',
})

const { data: packs } = usePacks()
const pack = computed(() => packs.value.find(p => p.slug === 'pack-baby-dulce-espera'))

const { settings } = useBusinessRules()
const datos = computed(() => [
  'Montaje incluido',
  'Precio al instante',
  `${settings.value.km_incluidos} km de desplazamiento incluidos`,
])
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .hero-enter {
    animation: hero-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .hero-enter--image {
    animation-delay: 0.08s;
  }
}

@keyframes hero-up {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}
</style>
