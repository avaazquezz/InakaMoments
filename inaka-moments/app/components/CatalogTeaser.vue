<template>
  <section
    v-if="destacados.length"
    class="bg-inaka-cream py-16 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Tú eliges, nosotros creamos"
        subtitle="Cada elemento tiene su precio y todo se puede combinar. Adaptamos los colores y la temática a tu evento."
        link-to="/catalogo"
        :link-label="`Ver los ${productos.length} productos`"
      />
      <ul class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
        <li
          v-for="p in destacados"
          :key="p.id"
        >
          <ProductCard :product="p" />
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const { data: productos } = useProducts()
const destacados = computed(() => productos.value.slice(0, 8))
</script>
