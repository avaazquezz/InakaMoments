<template>
  <header
    class="sticky top-0 z-50 w-full border-b border-inaka-nude bg-inaka-cream"
    @keydown.esc="cerrarMenu"
  >
    <!-- Altura fija de 72px: las barras de filtros y pasos se anclan justo debajo (top-[72px]) -->
    <div class="mx-auto flex h-[71px] max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
      <NuxtLink
        to="/"
        aria-label="Inaka Moments, inicio"
        class="flex shrink-0 items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold"
      >
        <NuxtImg
          src="/logo-mark.png"
          alt=""
          class="h-12 w-12"
          width="48"
          height="48"
          densities="x1 x2"
          format="webp"
          loading="eager"
        />
        <span class="font-display text-lg font-bold leading-none text-inaka-terra lg:text-xl">Inaka Moments</span>
      </NuxtLink>

      <nav
        class="hidden items-center gap-6 lg:flex"
        aria-label="Principal"
      >
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          :aria-current="isActive(link.to) ? 'page' : undefined"
          class="rounded py-1 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inaka-gold"
          :class="isActive(link.to)
            ? 'text-inaka-terra underline decoration-inaka-gold decoration-2 underline-offset-8'
            : 'text-inaka-ink/80 hover:text-inaka-terra'"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <NuxtLink
          to="/configurador"
          class="hidden whitespace-nowrap rounded-md bg-inaka-terra px-4 py-2.5 text-sm font-semibold text-inaka-cream outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-inaka-gold focus-visible:ring-offset-2 focus-visible:ring-offset-inaka-cream sm:block"
        >
          Pedir presupuesto
        </NuxtLink>
        <button
          ref="botonMenu"
          type="button"
          class="flex h-11 w-11 items-center justify-center rounded-lg text-inaka-terra outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold lg:hidden"
          :aria-expanded="menuAbierto"
          aria-controls="menu-movil"
          :aria-label="menuAbierto ? 'Cerrar menú' : 'Abrir menú'"
          @click="menuAbierto = !menuAbierto"
        >
          <Icon
            :name="menuAbierto ? 'lucide:x' : 'lucide:menu'"
            class="h-6 w-6"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>

    <Transition name="menu-fade">
      <div
        v-if="menuAbierto"
        id="menu-movil"
        class="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col overflow-y-auto bg-inaka-cream lg:hidden"
      >
        <nav
          class="flex flex-col px-4 py-4"
          aria-label="Principal"
        >
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :aria-current="isActive(link.to) ? 'page' : undefined"
            class="border-b border-inaka-nude px-2 py-4 font-display text-xl font-bold text-inaka-terra outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-inaka-gold"
            :class="{ 'text-inaka-mauve-deep': isActive(link.to) }"
            @click="menuAbierto = false"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
        <div class="mt-auto flex flex-col gap-3 px-4 pb-8 pt-4">
          <BaseButtonLink
            to="/configurador"
            @click="menuAbierto = false"
          >
            Pedir presupuesto
          </BaseButtonLink>
          <a
            :href="catalogPdfUrl"
            target="_blank"
            rel="noopener"
            class="rounded-md px-4 py-3 text-center text-sm font-semibold text-inaka-terra underline decoration-inaka-gold decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold"
            @click="menuAbierto = false"
          >
            Descargar el catálogo en PDF
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { CATALOG_PDF_PATH } from '~~/shared/catalogPdf'

const menuAbierto = ref(false)
const botonMenu = ref<HTMLButtonElement | null>(null)
const catalogPdfUrl = storagePublicUrl('catalog', CATALOG_PDF_PATH)

const navLinks = [
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/packs', label: 'Packs' },
  { to: '/galeria', label: 'Galería' },
  { to: '/como-funciona', label: 'Cómo funciona' },
  { to: '/contacto', label: 'Contacto' },
]

const route = useRoute()
watch(() => route.path, () => {
  menuAbierto.value = false
})

// Con el menú abierto la página de detrás no debe desplazarse.
watch(menuAbierto, (abierto) => {
  document.documentElement.style.overflow = abierto ? 'hidden' : ''
})
onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})

function cerrarMenu() {
  if (!menuAbierto.value) return
  menuAbierto.value = false
  botonMenu.value?.focus()
}

function isActive(to: string): boolean {
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>

<style scoped>
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.2s ease;
}
.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}
</style>
