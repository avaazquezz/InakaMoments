<template>
  <section class="bg-white py-16 sm:py-24">
    <div class="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
      <h2 class="text-balance font-display text-4xl font-bold leading-tight text-inaka-terra sm:text-5xl">
        {{ about.titulo_principal }}
        <span class="text-inaka-mauve-deep">{{ about.titulo_secundario }}</span>
      </h2>
      <div class="flex flex-col gap-5">
        <p class="text-pretty text-xl font-medium leading-relaxed text-inaka-ink">
          {{ about.quote }}
        </p>
        <p class="leading-relaxed text-inaka-ink/80">
          Desde un baby shower íntimo hasta una celebración de empresa, cada proyecto lo abordamos con la misma dedicación: escucharte, entender tu idea y convertirla en algo que supere tus expectativas. No trabajamos con plantillas, sino con historias.
        </p>
        <NuxtLink
          to="/como-funciona"
          class="self-start rounded py-1 text-sm font-semibold text-inaka-terra underline decoration-inaka-gold decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold"
        >
          Conoce cómo trabajamos
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Textos de site_content.about; los defaults son el copy actual.
const { data: about } = useSiteSection('about', {
  titulo_principal: 'Cada momento,',
  titulo_secundario: 'una obra de arte.',
  quote: 'Nació de la pasión por transformar espacios en recuerdos. De la creencia de que los detalles lo son todo.',
})
</script>
