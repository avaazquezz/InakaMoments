<template>
  <NuxtLink
    :to="`/catalogo/${product.slug}`"
    class="group flex h-full flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold focus-visible:ring-offset-4 focus-visible:ring-offset-inaka-cream"
  >
    <div class="relative aspect-square overflow-hidden rounded-2xl bg-[#F3E9E3]">
      <NuxtImg
        v-if="image"
        :src="image"
        :alt="product.name"
        loading="lazy"
        width="400"
        height="400"
        sizes="50vw lg:400px"
        class="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
        :class="{ 'mix-blend-multiply': isCatalogRender(product) }"
      />
      <ProductImagePlaceholder
        v-else
        :category="product.category"
      />
      <span
        v-if="product.is_rental"
        class="absolute left-2.5 top-2.5 rounded-full bg-inaka-cream/95 px-2.5 py-1 text-xs font-semibold text-inaka-terra"
      >
        Alquiler
      </span>
    </div>
    <component
      :is="headingLevel"
      class="mt-3 text-pretty text-sm font-semibold leading-snug text-inaka-ink decoration-inaka-gold decoration-2 underline-offset-4 group-hover:underline sm:text-base"
    >
      {{ product.name }}
    </component>
    <p class="mt-1 text-sm font-bold tabular-nums text-inaka-terra">
      {{ productPriceLabel(product) }}
    </p>
  </NuxtLink>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  product: Product
  headingLevel?: 'h2' | 'h3'
}>(), { headingLevel: 'h3' })

const image = computed(() => catalogImageUrl(props.product))
</script>
