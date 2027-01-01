<template>
  <Transition name="cookie-slide">
    <div
      v-if="visible"
      class="fixed bottom-0 left-0 z-[60] w-full p-3 sm:max-w-md sm:p-4"
      role="region"
      aria-label="Aviso de cookies"
    >
      <div class="flex items-center gap-4 rounded-xl bg-inaka-terra p-4 text-inaka-cream shadow-lift">
        <p class="flex-1 text-sm leading-snug text-inaka-cream/90">
          Solo usamos cookies esenciales, sin publicidad ni rastreo. Más en la
          <NuxtLink
            to="/politica-privacidad"
            class="rounded font-semibold text-inaka-cream underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-inaka-gold"
          >política de privacidad</NuxtLink>.
        </p>
        <button
          type="button"
          class="shrink-0 rounded-md bg-inaka-gold px-4 py-2.5 text-sm font-semibold text-inaka-terra outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-inaka-cream focus-visible:ring-offset-2 focus-visible:ring-offset-inaka-terra"
          @click="accept"
        >
          Entendido
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
/**
 * Banner informativo de cookies (solo esenciales por ahora).
 * Cuando se añada analítica (Fase 8), evolucionará a gestor de consentimiento
 * opt-in por categorías.
 */
const STORAGE_KEY = 'inaka-cookies-ack'
const visible = ref(false)

onMounted(() => {
  visible.value = localStorage.getItem(STORAGE_KEY) !== '1'
})

function accept() {
  localStorage.setItem(STORAGE_KEY, '1')
  visible.value = false
}
</script>

<style scoped>
.cookie-slide-enter-active,
.cookie-slide-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.cookie-slide-enter-from,
.cookie-slide-leave-to {
  transform: translateY(1rem);
  opacity: 0;
}
</style>
