<template>
  <main v-if="producto">
    <!-- Migas + detalle -->
    <section class="bg-inaka-cream py-8 sm:py-14">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav
          class="mb-8 text-sm text-inaka-ink/80"
          aria-label="Migas de pan"
        >
          <NuxtLink
            to="/catalogo"
            class="rounded outline-none transition-colors hover:text-inaka-terra focus-visible:ring-2 focus-visible:ring-inaka-gold"
          >Catálogo</NuxtLink>
          <span class="mx-2">/</span>
          <span class="text-inaka-ink/90">{{ producto.name }}</span>
        </nav>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14">
          <!-- Imagen -->
          <div>
            <div class="relative aspect-square overflow-hidden rounded-3xl bg-[#F3E9E3]">
              <NuxtImg
                v-if="imagen"
                :src="imagen"
                :alt="producto.name"
                sizes="sm:100vw lg:600px"
                class="h-full w-full object-cover"
                :class="{ 'mix-blend-multiply': esRender }"
              />
              <ProductImagePlaceholder
                v-else
                :category="producto.category"
              />
              <span
                v-if="producto.is_rental"
                class="absolute top-4 right-4 rounded-full bg-inaka-terra/90 px-4 py-1.5 text-xs font-semibold text-inaka-cream"
              >
                Opción alquiler de estructura
              </span>
            </div>
            <p
              v-if="esRender"
              class="mt-3 text-xs text-inaka-ink/80"
            >
              Imagen orientativa. Adaptamos colores y temática a tu evento.
            </p>
          </div>

          <!-- Info -->
          <div class="flex flex-col gap-5">
            <p class="text-xs font-semibold uppercase tracking-widest text-inaka-gold-deep">
              {{ CATEGORY_LABELS[producto.category] ?? producto.category }}
            </p>
            <h1 class="font-display text-3xl font-bold text-inaka-terra sm:text-4xl">
              {{ producto.name }}
            </h1>
            <p class="text-2xl font-bold text-inaka-terra">
              {{ productPriceLabel(producto) }}
            </p>
            <p class="text-inaka-ink/80 leading-relaxed">
              {{ producto.description }}
            </p>

            <!-- Tramos de precio -->
            <div
              v-if="tiers.length"
              class="rounded-2xl bg-white p-5 ring-1 ring-inaka-nude"
            >
              <p class="mb-3 text-sm font-semibold text-inaka-terra">
                Precios
              </p>
              <ul class="flex flex-col gap-2">
                <li
                  v-for="t in tiers"
                  :key="t.label"
                  class="flex items-center justify-between text-sm"
                >
                  <span class="text-inaka-ink/80">{{ t.label }}</span>
                  <span class="font-bold text-inaka-terra">{{ formatEUR(t.price) }}</span>
                </li>
              </ul>
            </div>

            <!-- Tamaños y opciones -->
            <div
              v-if="sizes.length || options.length"
              class="flex flex-col gap-3"
            >
              <div
                v-if="sizes.length"
                class="flex flex-wrap items-center gap-2"
              >
                <span class="text-sm font-semibold text-inaka-terra">Tamaños:</span>
                <span
                  v-for="s in sizes"
                  :key="s"
                  class="rounded-full bg-inaka-nude/60 px-3 py-1 text-xs font-medium text-inaka-ink/90"
                >{{ s }}</span>
              </div>
              <div
                v-if="options.length"
                class="flex flex-wrap items-center gap-2"
              >
                <span class="text-sm font-semibold text-inaka-terra">Opciones:</span>
                <span
                  v-for="o in options"
                  :key="o"
                  class="rounded-full bg-inaka-gold/15 px-3 py-1 text-xs font-medium text-inaka-ink/90"
                >{{ o }}</span>
              </div>
            </div>

            <!-- Alquiler / fianza -->
            <div
              v-if="producto.is_rental"
              class="flex gap-3 rounded-xl bg-inaka-gold/10 border border-inaka-gold/25 px-4 py-3"
            >
              <Icon
                name="lucide:info"
                class="mt-0.5 h-4 w-4 shrink-0 text-inaka-gold"
                aria-hidden="true"
              />
              <p class="text-xs text-inaka-ink/80 leading-relaxed">
                La estructura puede alquilarse abonando una <strong>fianza reembolsable</strong>,
                que se devuelve al finalizar el evento tras comprobar el estado del material. Consúltanos.
              </p>
            </div>

            <!-- CTA -->
            <div class="mt-2 flex flex-col gap-3 sm:flex-row">
              <BaseButtonLink
                :to="`/configurador?add=${producto.slug}`"
                :icon="undefined"
              >
                Añadir a mi presupuesto
              </BaseButtonLink>
              <NuxtLink
                to="/catalogo"
                class="rounded-md border border-inaka-terra px-8 py-3.5 text-center text-sm font-semibold text-inaka-terra outline-none transition-colors hover:bg-inaka-nude focus-visible:ring-2 focus-visible:ring-inaka-gold"
              >
                Seguir explorando
              </NuxtLink>
            </div>

            <p class="text-xs text-inaka-ink/80">
              Montaje incluido. Desmontaje opcional por +{{ formatEUR(settings.desmontaje_precio) }}. A partir de {{ formatEUR(settings.umbral_detallito) }} te regalamos un detallito.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Relacionados -->
    <section
      v-if="relacionados.length"
      class="py-16 bg-white"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 class="mb-8 font-display text-2xl font-bold text-inaka-terra">
          También te puede gustar
        </h2>
        <ul class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          <li
            v-for="p in relacionados"
            :key="p.id"
          >
            <ProductCard :product="p" />
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { buildProductSchema, buildBreadcrumbSchema } from '~~/shared/schema'

const route = useRoute()
const slug = route.params.slug as string

const { data: producto } = await useProduct(slug)

if (!producto.value) {
  throw createError({ statusCode: 404, statusMessage: 'Producto no encontrado', fatal: true })
}

const { data: todos } = useProducts()

const imagen = computed(() => catalogImageUrl(producto.value!))
const ogImage = computed(() => imagen.value ? absoluteUrl(imagen.value) : DEFAULT_OG_IMAGE)
const esRender = computed(() => isCatalogRender(producto.value!))
const { settings } = useBusinessRules()
const tiers = computed(() => productTiers(producto.value!))
const sizes = computed(() => productSizes(producto.value!))
const options = computed(() => productOptions(producto.value!))

// Primero los de la misma categoría; si no llegan a cuatro, se completa con el resto.
const relacionados = computed(() => {
  const otros = todos.value.filter(p => p.slug !== slug)
  const misma = otros.filter(p => p.category === producto.value!.category)
  return [...misma, ...otros.filter(p => !misma.includes(p))].slice(0, 4)
})

const pageUrl = computed(() => `https://inakamoments.com/catalogo/${slug}`)

useHead(() => ({
  title: `${producto.value?.name} — Catálogo Inaka Moments`,
  meta: [
    { name: 'description', content: `${producto.value?.description ?? ''} ${productPriceLabel(producto.value!)}. Decoración de eventos en Abrera y Barcelona.` },
    { property: 'og:title', content: `${producto.value?.name} — Inaka Moments` },
    { property: 'og:description', content: `${producto.value?.description ?? ''} ${productPriceLabel(producto.value!)}. Decoración de eventos en Abrera y Barcelona.` },
    { property: 'og:image', content: ogImage.value },
    { name: 'twitter:image', content: ogImage.value },
  ],
}))

useJsonLd('product', () => {
  if (!producto.value) return null
  return [
    buildProductSchema(producto.value, { url: pageUrl.value, imageUrl: imagen.value && absoluteUrl(imagen.value) }),
    buildBreadcrumbSchema([
      { name: 'Catálogo', url: 'https://inakamoments.com/catalogo' },
      { name: producto.value.name, url: pageUrl.value },
    ]),
  ]
})
</script>
