<template>
  <main>
    <PageHero
      title="Catálogo de productos"
      subtitle="Cada elemento tiene su precio y todos se combinan entre sí. Montaje incluido."
    >
      <a
        :href="catalogPdfUrl"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center gap-2 rounded text-sm font-semibold text-inaka-terra underline decoration-inaka-gold decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold"
      >
        <Icon
          name="lucide:download"
          class="h-4 w-4"
          aria-hidden="true"
        />
        Descargar en PDF
      </a>
    </PageHero>

    <!-- Filtros por categoría -->
    <section class="sticky top-[72px] z-30 bg-inaka-cream/95 backdrop-blur-sm border-b border-inaka-nude py-3">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="filtros -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          <button
            v-for="cat in categorias"
            :key="cat.value"
            type="button"
            :aria-pressed="categoriaActiva === cat.value"
            class="shrink-0 rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inaka-gold"
            :class="categoriaActiva === cat.value
              ? 'bg-inaka-terra text-inaka-cream'
              : 'bg-inaka-nude/60 text-inaka-ink/80 hover:bg-inaka-nude'"
            @click="categoriaActiva = cat.value"
          >
            {{ cat.label }}
          </button>
        </div>
        <p
          class="sr-only"
          role="status"
          aria-live="polite"
        >
          {{ productosFiltrados.length }} producto{{ productosFiltrados.length === 1 ? '' : 's' }} encontrado{{ productosFiltrados.length === 1 ? '' : 's' }}
        </p>
      </div>
    </section>

    <!-- Grid de productos -->
    <section class="bg-inaka-cream py-10 sm:py-14">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          v-if="pending"
          class="py-20 text-center text-inaka-ink/80"
        >
          Cargando catálogo…
        </div>

        <ul
          v-else-if="productosFiltrados.length"
          class="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4"
        >
          <li
            v-for="p in productosFiltrados"
            :key="p.id"
          >
            <ProductCard
              :product="p"
              heading-level="h2"
            />
          </li>
        </ul>

        <!-- Fallo al cargar: nunca mostrar «no hay productos» si lo que falla es la red -->
        <div
          v-else-if="error"
          class="mx-auto max-w-md py-16 text-center"
        >
          <p class="text-lg text-inaka-ink">
            No hemos podido cargar el catálogo. Comprueba tu conexión e inténtalo de nuevo.
          </p>
          <button
            type="button"
            class="mt-5 rounded-md bg-inaka-terra px-6 py-3 text-sm font-semibold text-inaka-cream outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-inaka-gold focus-visible:ring-offset-2"
            @click="refresh()"
          >
            Reintentar
          </button>
        </div>

        <div
          v-else
          class="flex flex-col items-center justify-center py-20 text-center"
        >
          <Icon
            name="lucide:package-search"
            class="mb-4 h-12 w-12 text-inaka-terra/30"
            aria-hidden="true"
          />
          <p class="text-inaka-ink/80 text-lg">
            No hay productos en esta categoría todavía.
          </p>
          <button
            type="button"
            class="mt-4 rounded-lg bg-inaka-terra px-6 py-3 text-sm font-semibold text-inaka-cream outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-inaka-gold focus-visible:ring-offset-2"
            @click="categoriaActiva = 'todos'"
          >
            Ver todo el catálogo
          </button>
        </div>
      </div>
    </section>

    <CtaBand
      title="Montaje incluido en todos los precios"
      :subtitle="`Y si tu pedido supera los ${formatEUR(settings.umbral_detallito)}, te llevas un detallito de Inaka Moments acorde a tu evento. Cuéntanos qué tienes en mente y te preparamos una propuesta a medida.`"
    >
      <BaseButtonLink
        to="/configurador"
        variant="accent"
      >
        Configurar mi presupuesto
      </BaseButtonLink>
      <BaseButtonLink
        to="/como-funciona"
        variant="outline"
        :icon="undefined"
      >
        Cómo funciona
      </BaseButtonLink>
    </CtaBand>
  </main>
</template>

<script setup lang="ts">
import { buildItemListSchema } from '~~/shared/schema'
import { CATALOG_PDF_PATH } from '~~/shared/catalogPdf'

useHead({
  title: 'Catálogo de productos — Inaka Moments',
  meta: [
    { name: 'description', content: 'Catálogo de decoración con globos: arcos, columnas, aros 360º, wall balloons, letreros LED, candy bar y más. Precios claros y todo combinable. Abrera y Barcelona.' },
    { property: 'og:title', content: 'Catálogo — Inaka Moments' },
    { property: 'og:description', content: 'Tú eliges, nosotros creamos. Descubre todos nuestros productos de decoración de eventos.' },
    { property: 'og:image', content: DEFAULT_OG_IMAGE },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ],
})

const { data: productos, pending, error, refresh } = useProducts()
const { settings } = useBusinessRules()
const catalogPdfUrl = storagePublicUrl('catalog', CATALOG_PDF_PATH)

useJsonLd('catalog-list', () => buildItemListSchema(
  productos.value.map(p => ({ name: p.name, url: `https://inakamoments.com/catalogo/${p.slug}` })),
))

const categoriaActiva = ref('todos')

const categorias = computed(() => {
  const present = [...new Set(productos.value.map(p => p.category))]
  return [
    { value: 'todos', label: 'Todos' },
    ...present.map(c => ({ value: c, label: CATEGORY_LABELS[c] ?? c })),
  ]
})

const productosFiltrados = computed(() =>
  categoriaActiva.value === 'todos'
    ? productos.value
    : productos.value.filter(p => p.category === categoriaActiva.value),
)
</script>

<style scoped>
.filtros {
  scrollbar-width: none;
}
.filtros::-webkit-scrollbar {
  display: none;
}
</style>
